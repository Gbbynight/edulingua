import { and, asc, eq, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { examAttempts, examQuestionGroups, examQuestions, examSets } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { finalizeExpiredAttempts } from "./exam.service";
import { existingHashes, groupRow, PART_SKILL, questionRow } from "./exam-import.service";
import { describeIssues, findDuplicates, importExamSchema, type ImportExam } from "@/lib/exam-import";
import { hasChanges, planExamUpdate, type CurrentExam } from "@/lib/exam-update";

async function loadCurrent(db: Pick<DB, "select">, set: typeof examSets.$inferSelect): Promise<CurrentExam> {
  const groups = await db.select().from(examQuestionGroups).where(eq(examQuestionGroups.examSetId, set.id)).orderBy(asc(examQuestionGroups.position));
  const questions = await db.select().from(examQuestions).where(eq(examQuestions.examSetId, set.id)).orderBy(asc(examQuestions.position));
  return { title: set.title, sourceNote: set.sourceNote, grade: set.grade, difficulty: set.difficulty, durationMinutes: set.durationMinutes, groups, questions };
}

/** So file với bộ đề; bài nghe thêm mới không được trùng câu với các bộ đề khác. */
async function planFor(db: DB, set: typeof examSets.$inferSelect, exam: ImportExam) {
  const plan = planExamUpdate(await loadCurrent(db, set), exam);
  if (plan.errors.length > 0 || plan.added.length === 0) return plan;
  const addedOnly = { ...exam, groups: plan.added.map((i) => exam.groups[i]) };
  const { duplicates } = findDuplicates(addedOnly, await existingHashes(db, addedOnly));
  plan.errors.push(...duplicates.map((d) => `Bài nghe thêm mới có câu trùng ${d.otherRef}: “${d.prompt}”.`));
  return plan;
}

const countAdded = (exam: ImportExam, added: number[]) => added.reduce((n, i) => n + exam.groups[i].questions.length, 0);

/** Xem trước việc cập nhật lời giải (không ghi gì). `null` = chưa có bộ đề mang mã này. */
export async function previewExamUpdate(db: DB, exam: ImportExam) {
  const [set] = await db.select().from(examSets).where(eq(examSets.code, exam.code)).limit(1);
  if (!set) return null;
  const plan = await planFor(db, set, exam);
  return { errors: plan.errors.slice(0, 20), changed: hasChanges(plan), questions: plan.questions.length, added: countAdded(exam, plan.added), listeningOnly: plan.listeningOnly, addedMinutes: plan.durationMinutes ? plan.durationMinutes - set.durationMinutes : 0 };
}

/**
 * Thêm phần Nghe vào bộ đề đang có. Câu cũ giữ nguyên mã, chỉ dời vị trí. Lượt đã nộp không đổi điểm và không có câu mới
 * (xem questionsOfAttempt). Lượt quá giờ chưa nộp được nộp theo đề cũ; còn học sinh đang trong giờ làm thì từ chối.
 */
async function addListening(tx: DB, set: typeof examSets.$inferSelect, exam: ImportExam, added: number[]) {
  // Khóa hẳn dòng bộ đề: không ai bắt đầu lượt mới (khóa ngoại) cho tới khi thêm xong
  await tx.select({ id: examSets.id }).from(examSets).where(eq(examSets.id, set.id)).for("update");
  await finalizeExpiredAttempts(tx, set.id);
  const open = await tx.select({ deadlineAt: examAttempts.deadlineAt }).from(examAttempts).where(and(eq(examAttempts.examSetId, set.id), eq(examAttempts.status, "IN_PROGRESS")));
  if (open.length > 0) {
    const minutes = Math.max(1, Math.ceil((Math.max(...open.map((a) => a.deadlineAt.getTime())) - Date.now()) / 60_000));
    throw new ApiError(409, "EXAM_IN_PROGRESS", `Đang có ${open.length} lượt làm dở bộ đề ${exam.code}. Hãy thêm phần Nghe sau khoảng ${minutes} phút nữa, khi các em đã nộp bài.`);
  }
  const oldGroups = await tx.select({ id: examQuestionGroups.id }).from(examQuestionGroups).where(eq(examQuestionGroups.examSetId, set.id)).orderBy(asc(examQuestionGroups.position));
  const oldQuestions = await tx.select({ id: examQuestions.id, groupId: examQuestions.groupId }).from(examQuestions).where(eq(examQuestions.examSetId, set.id)).orderBy(asc(examQuestions.position));
  // Dời hết sang vùng số lớn trước rồi mới đặt số mới, để không vướng ràng buộc mỗi vị trí một câu
  await tx.update(examQuestionGroups).set({ position: sql`${examQuestionGroups.position} + 10000` }).where(eq(examQuestionGroups.examSetId, set.id));
  await tx.update(examQuestions).set({ position: sql`${examQuestions.position} + 10000` }).where(eq(examQuestions.examSetId, set.id));
  let position = 0;
  for (const [gi, g] of exam.groups.entries()) {
    if (added.includes(gi)) {
      const [row] = await tx.insert(examQuestionGroups).values({ examSetId: set.id, position: gi + 1, ...groupRow(g) }).returning({ id: examQuestionGroups.id });
      await tx.insert(examQuestions).values(g.questions.map((q, i) => ({ examSetId: set.id, position: ++position, groupId: row.id, ...questionRow(q, i === 0 ? g : undefined) })));
      continue;
    }
    const { id } = oldGroups.shift()!;
    await tx.update(examQuestionGroups).set({ position: gi + 1 }).where(eq(examQuestionGroups.id, id));
    for (const q of oldQuestions.filter((x) => x.groupId === id)) await tx.update(examQuestions).set({ position: ++position }).where(eq(examQuestions.id, q.id));
  }
  await tx.update(examSets).set({ skills: [...new Set(exam.groups.map((g) => PART_SKILL[g.part]))], plannedQuestions: position }).where(eq(examSets.id, set.id));
}

/**
 * Cập nhật lời giải của bộ đề đang có, kể cả bộ đã phát hành và đã có học sinh làm; thêm phần Nghe nếu bộ đề chưa có.
 * Không xóa câu nào: kết quả, Kho câu sai, lịch sử ôn tập và nhãn kiến thức giữ nguyên. Điểm các lượt đã nộp không tính lại.
 */
export async function updateExamExplanations(db: DB, raw: unknown, actorId: string, ip?: string | null, opts: { /** Nhập hàng loạt: chỉ được thêm phần Nghe, mọi thứ khác phải y nguyên tại thời điểm ghi. */ listeningOnly?: boolean } = {}) {
  const parsed = importExamSchema.safeParse(raw);
  if (!parsed.success) throw new ApiError(422, "INVALID_IMPORT", describeIssues(parsed.error).join("\n"));
  const exam = parsed.data;
  return db.transaction(async (t) => {
    const tx = t as unknown as DB;
    // Khóa bộ đề: hai người cùng cập nhật thì người sau so với bản người trước vừa ghi. Khóa nhẹ, không chặn học sinh bắt đầu làm bài
    const [set] = await tx.select().from(examSets).where(eq(examSets.code, exam.code)).for("no key update");
    if (!set) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề.");
    const plan = await planFor(tx, set, exam);
    if (plan.errors.length > 0) throw new ApiError(409, "NOT_UPDATABLE", `Không cập nhật được ${exam.code}: ${plan.errors.slice(0, 5).join(" ")}`);
    if (!hasChanges(plan)) throw new ApiError(409, "NO_CHANGES", `File giống hệt bộ đề ${exam.code} đang có.`);
    if (opts.listeningOnly && !plan.listeningOnly) throw new ApiError(409, "NOT_LISTENING_ONLY", `Bộ đề ${exam.code} vừa được sửa: file không còn chỉ thêm phần Nghe. Hãy chọn riêng file này để xem trước.`);
    for (const { id, ...values } of plan.groups) await tx.update(examQuestionGroups).set(values).where(eq(examQuestionGroups.id, id));
    for (const { id, ...values } of plan.questions) await tx.update(examQuestions).set(values).where(eq(examQuestions.id, id));
    if (plan.added.length > 0) await addListening(tx, set, exam, plan.added);
    await tx.update(examSets).set({ ...plan.set, ...(plan.durationMinutes ? { durationMinutes: plan.durationMinutes } : {}), updatedAt: new Date() }).where(eq(examSets.id, set.id));
    const added = countAdded(exam, plan.added);
    await audit(tx, { actorId, action: "exam.update_explanations", subject: exam.code, meta: { questions: plan.questions.length, groups: plan.groups.length, title: plan.set !== null, status: set.status, ...(added > 0 && { addedListening: added }) }, ip });
    return { code: exam.code, updated: plan.questions.length, added };
  });
}
