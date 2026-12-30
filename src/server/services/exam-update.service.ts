import { asc, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { examQuestionGroups, examQuestions, examSets } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { describeIssues, importExamSchema, type ImportExam } from "@/lib/exam-import";
import { hasChanges, planExamUpdate, type CurrentExam } from "@/lib/exam-update";

async function loadCurrent(db: Pick<DB, "select">, set: typeof examSets.$inferSelect): Promise<CurrentExam> {
  const groups = await db.select().from(examQuestionGroups).where(eq(examQuestionGroups.examSetId, set.id)).orderBy(asc(examQuestionGroups.position));
  const questions = await db.select().from(examQuestions).where(eq(examQuestions.examSetId, set.id)).orderBy(asc(examQuestions.position));
  return { title: set.title, sourceNote: set.sourceNote, grade: set.grade, difficulty: set.difficulty, durationMinutes: set.durationMinutes, groups, questions };
}

/** Xem trước việc cập nhật lời giải (không ghi gì). `null` = chưa có bộ đề mang mã này. */
export async function previewExamUpdate(db: DB, exam: ImportExam) {
  const [set] = await db.select().from(examSets).where(eq(examSets.code, exam.code)).limit(1);
  if (!set) return null;
  const plan = planExamUpdate(await loadCurrent(db, set), exam);
  return { errors: plan.errors.slice(0, 20), changed: hasChanges(plan), questions: plan.questions.length };
}

/**
 * Cập nhật lời giải của bộ đề đang có, kể cả bộ đã phát hành và đã có học sinh làm. Không xóa, không tạo câu hỏi mới:
 * kết quả, Kho câu sai, lịch sử ôn tập và nhãn kiến thức giữ nguyên. Điểm các lượt đã nộp không tính lại.
 */
export async function updateExamExplanations(db: DB, raw: unknown, actorId: string, ip?: string | null) {
  const parsed = importExamSchema.safeParse(raw);
  if (!parsed.success) throw new ApiError(422, "INVALID_IMPORT", describeIssues(parsed.error).join("\n"));
  const exam = parsed.data;
  return db.transaction(async (tx) => {
    // Khóa bộ đề: hai người cùng cập nhật thì người sau so với bản người trước vừa ghi. Khóa nhẹ, không chặn học sinh bắt đầu làm bài
    const [set] = await tx.select().from(examSets).where(eq(examSets.code, exam.code)).for("no key update");
    if (!set) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề.");
    const plan = planExamUpdate(await loadCurrent(tx, set), exam);
    if (plan.errors.length > 0) throw new ApiError(409, "NOT_UPDATABLE", `Không cập nhật được ${exam.code}: ${plan.errors.slice(0, 5).join(" ")}`);
    if (!hasChanges(plan)) throw new ApiError(409, "NO_CHANGES", `File giống hệt bộ đề ${exam.code} đang có.`);
    for (const { id, ...values } of plan.groups) await tx.update(examQuestionGroups).set(values).where(eq(examQuestionGroups.id, id));
    for (const { id, ...values } of plan.questions) await tx.update(examQuestions).set(values).where(eq(examQuestions.id, id));
    await tx.update(examSets).set({ ...plan.set, updatedAt: new Date() }).where(eq(examSets.id, set.id));
    await audit(tx as unknown as DB, { actorId, action: "exam.update_explanations", subject: exam.code, meta: { questions: plan.questions.length, groups: plan.groups.length, title: plan.set !== null, status: set.status }, ip });
    return { code: exam.code, updated: plan.questions.length };
  });
}
