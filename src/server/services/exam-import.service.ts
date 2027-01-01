import { and, asc, count, eq, inArray, isNull, ne, or } from "drizzle-orm";
import type { DB } from "../db/client";
import { auditLogs, examAttempts, examQuestionGroups, examQuestions, examSets, mistakeEntries, reviewEvents } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { isPublishable } from "@/lib/exam-bulk";
import { describeIssues, findDuplicates, importExamSchema, questionHash, type ImportExam, type ImportQuestion } from "@/lib/exam-import";

export const PART_SKILL: Record<string, string> = { LISTENING: "Listening", LANGUAGE: "Language", READING: "Reading", WRITING: "Writing" };

/**
 * Map dấu vân tay → "MÃ-ĐỀ câu N" của các câu đã có trong CSDL mà trùng với câu của `exam` (kèm mọi câu cũ chưa lưu hash).
 * Chỉ tải các câu cần so, không tải cả kho: nhập 50 đề liền một lượt gọi hàm này 100 lần.
 */
export async function existingHashes(db: DB, exam: ImportExam, exceptSetId?: string) {
  const wanted = [...new Set(exam.groups.flatMap((g) => g.questions.map((q) => questionHash(q))))];
  const rows = await db
    .select({ prompt: examQuestions.prompt, options: examQuestions.options, hash: examQuestions.contentHash, position: examQuestions.position, code: examSets.code })
    .from(examQuestions)
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .where(and(or(inArray(examQuestions.contentHash, wanted), isNull(examQuestions.contentHash)), exceptSetId ? ne(examSets.id, exceptSetId) : undefined));
  const map = new Map<string, string>();
  for (const r of rows) map.set(r.hash ?? questionHash({ prompt: r.prompt, options: r.options }), `${r.code} câu ${r.position}`);
  return map;
}

/** Dòng dữ liệu của một bài khi ghi vào CSDL. */
export const groupRow = (g: ImportExam["groups"][number]) => ({ part: g.part, title: g.title, instructions: g.instructions, passage: g.passage ?? null, transcript: g.transcript ?? null, audioUrl: g.audioUrl ?? null, maxPlays: g.maxPlays ?? 2 });

/** Dòng dữ liệu của một câu. `notes`: giải thích chung của cả bài, chỉ truyền cho câu đầu tiên được nhập của bài đó. */
export const questionRow = (q: ImportQuestion, notes?: { summaryVi?: string; passageVi?: string }) => ({
  curriculumRef: q.curriculumRef ?? null,
  rubric: q.rubric ?? null,
  section: q.section,
  skill: q.skill,
  type: q.type,
  prompt: q.prompt,
  options: q.options ?? null,
  answer: q.type === "MCQ" ? { correctIndex: q.correctIndex } : q.type === "TEXT" ? { accepted: q.accepted } : {},
  explanationVi: q.explanationVi,
  explanationDetail: { whyCorrect: q.whyCorrect, wrongOptions: q.wrongOptions, grammar: q.grammar, vocabulary: q.vocabulary, translationVi: q.translationVi, speakEn: q.speakEn, ...(notes?.summaryVi || notes?.passageVi ? { groupNotes: { summaryVi: notes.summaryVi, passageVi: notes.passageVi } } : {}) },
  contentHash: questionHash(q),
  points: q.points,
});

export type ImportPreview =
  | { ok: false; errors: string[] }
  | {
      ok: true;
      exam: ImportExam;
      codeExists: boolean;
      existingId: string | null;
      /** Mã đã có nhưng là bản nháp chưa có dữ liệu của học sinh → thay được bằng file mới. */
      replaceable: boolean;
      total: number;
      kept: number;
      duplicates: ReturnType<typeof findDuplicates>["duplicates"];
      plan: ReturnType<typeof findDuplicates>["keep"];
    };

/**
 * Bộ đề đã có dữ liệu của học sinh chưa: lượt làm bài, Kho câu sai hoặc lịch sử ôn tập. Bài kiểm tra đầu vào lấy câu từ
 * bộ đề mà không tạo lượt làm bài, nên chỉ đếm exam_attempts là chưa đủ (xóa câu hỏi sẽ xóa theo hai bảng kia).
 */
async function hasStudentData(db: Pick<DB, "select">, setId: string) {
  const inSet = db.select({ id: examQuestions.id }).from(examQuestions).where(eq(examQuestions.examSetId, setId));
  const [a] = await db.select({ id: examAttempts.id }).from(examAttempts).where(eq(examAttempts.examSetId, setId)).limit(1);
  if (a) return true;
  const [m] = await db.select({ id: mistakeEntries.questionId }).from(mistakeEntries).where(inArray(mistakeEntries.questionId, inSet)).limit(1);
  if (m) return true;
  const [r] = await db.select({ id: reviewEvents.id }).from(reviewEvents).where(or(inArray(reviewEvents.questionId, inSet), inArray(reviewEvents.sourceQuestionId, inSet))).limit(1);
  return Boolean(r);
}

const notReplaceable = (code: string) => `Chỉ thay được bản nháp chưa có dữ liệu làm bài, ôn tập của học sinh. ${code} không thay được.`;

/** Kiểm tra file nhập (không ghi gì): khuôn dữ liệu, mã đề đã có chưa, câu trùng trong file và với CSDL. */
export async function previewImport(db: DB, raw: unknown): Promise<ImportPreview> {
  const parsed = importExamSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, errors: describeIssues(parsed.error) };
  const exam = parsed.data;
  const [exists] = await db.select({ id: examSets.id, status: examSets.status }).from(examSets).where(eq(examSets.code, exam.code)).limit(1);
  const replaceable = Boolean(exists && exists.status === "DRAFT" && !(await hasStudentData(db, exists.id)));
  // Thay bản nháp: câu của chính bản nháp đó không tính là trùng
  const hashes = await existingHashes(db, exam, replaceable ? exists.id : undefined);
  const { keep, duplicates } = findDuplicates(exam, hashes);
  const total = exam.groups.reduce((n, g) => n + g.questions.length, 0);
  return { ok: true, exam, codeExists: Boolean(exists), existingId: exists?.id ?? null, replaceable, total, kept: keep.length, duplicates, plan: keep };
}

/**
 * Nhập 1 bộ đề. Luôn tạo ở trạng thái DRAFT (học sinh không thấy) – giáo viên/quản trị duyệt rồi mới phát hành.
 * Không ghi đè bộ đề đã có (tránh làm sai kết quả các lượt làm bài cũ). Ngoại lệ (v0.13.4): `replaceDraft` thay một
 * bản nháp CHƯA có dữ liệu nào của học sinh; bản nháp cũ bị xóa trong cùng giao dịch, lỗi giữa chừng thì giữ nguyên bản cũ.
 */
export async function importExam(db: DB, raw: unknown, actorId: string, ip?: string | null, opts: { replaceDraft?: boolean; expectedKept?: number } = {}) {
  const p = await previewImport(db, raw);
  if (!p.ok) throw new ApiError(422, "INVALID_IMPORT", p.errors.join("\n"));
  const replacing = p.codeExists && Boolean(opts.replaceDraft);
  if (replacing && !p.replaceable) throw new ApiError(409, "NOT_REPLACEABLE", notReplaceable(p.exam.code));
  if (p.codeExists && !replacing) throw new ApiError(409, "CODE_EXISTS", `Mã đề ${p.exam.code} đã có. Hãy đặt mã mới – không ghi đè đề cũ.`);
  // Nhập nhiều file: đề nhập trước trong cùng lượt có thể chứa câu của đề này → không lặng lẽ nhập đề thiếu câu
  if (opts.expectedKept !== undefined && p.kept !== opts.expectedKept) throw new ApiError(409, "KEPT_CHANGED", `Chỉ còn nhập được ${p.kept} câu thay vì ${opts.expectedKept} câu, vì trùng với đề vừa nhập. Hãy kiểm tra lại file này.`);
  if (p.kept === 0) throw new ApiError(422, "ALL_DUPLICATES", "Mọi câu trong file đều trùng với câu đã có.");
  const { exam } = p;
  const usedGroups = [...new Set(p.plan.map((k) => k.groupIndex))];
  let replaced: { setId: string; questions: number } | undefined;
  const setId = await db.transaction(async (tx) => {
    if (replacing) {
      // Khóa dòng rồi kiểm tra lại: từ lúc xem trước tới giờ bộ đề có thể đã phát hành hoặc có người làm
      const [old] = await tx.select({ id: examSets.id, status: examSets.status }).from(examSets).where(eq(examSets.code, exam.code)).for("update");
      // Danh sách câu trùng tính theo bản nháp lúc xem trước → bản nháp đã bị thay thì phải kiểm tra lại từ đầu
      if (!old || old.id !== p.existingId) throw new ApiError(409, "DRAFT_CHANGED", "Bản nháp vừa được thay đổi. Hãy chọn lại file.");
      // Khóa cả câu hỏi: chặn ghi mới vào Kho câu sai và lịch sử ôn tập trong lúc kiểm tra
      const oldQuestions = await tx.select({ id: examQuestions.id }).from(examQuestions).where(eq(examQuestions.examSetId, old.id)).for("update");
      if (old.status !== "DRAFT" || (await hasStudentData(tx, old.id))) throw new ApiError(409, "NOT_REPLACEABLE", notReplaceable(exam.code));
      replaced = { setId: old.id, questions: oldQuestions.length };
      await tx.delete(examSets).where(eq(examSets.id, old.id));
    }
    const [set] = await tx
      .insert(examSets)
      .values({
        code: exam.code,
        title: exam.title,
        grade: exam.grade,
        skills: [...new Set(usedGroups.map((gi) => PART_SKILL[exam.groups[gi].part]))],
        difficulty: exam.difficulty,
        durationMinutes: exam.durationMinutes,
        plannedQuestions: p.kept,
        sourceNote: exam.sourceNote,
        status: "DRAFT",
      })
      .returning({ id: examSets.id });
    const groupIds = new Map<number, string>();
    for (const [i, gi] of usedGroups.entries()) {
      const g = exam.groups[gi];
      const [row] = await tx
        .insert(examQuestionGroups)
        .values({ examSetId: set.id, position: i + 1, ...groupRow(g) })
        .returning({ id: examQuestionGroups.id });
      groupIds.set(gi, row.id);
    }
    // Giải thích chung của cả bài đi kèm câu đầu tiên được nhập của bài đó
    const notesPlaced = new Set<number>();
    const groupNotes = (gi: number) => {
      if (notesPlaced.has(gi)) return undefined;
      notesPlaced.add(gi);
      return exam.groups[gi];
    };
    await tx.insert(examQuestions).values(
      p.plan.map(({ groupIndex, question }, i) => ({ examSetId: set.id, position: i + 1, groupId: groupIds.get(groupIndex)!, ...questionRow(question, groupNotes(groupIndex)) })),
    );
    // Nhật ký nằm trong cùng giao dịch: đã thay bản nháp thì chắc chắn có dấu vết
    await audit(tx as unknown as DB, { actorId, action: replacing ? "exam.replace_draft" : "exam.import", subject: exam.code, meta: { total: p.total, imported: p.kept, duplicates: p.duplicates.length, ...(replaced && { replaced }) }, ip });
    return set.id;
  });
  return { id: setId, code: exam.code, imported: p.kept, duplicates: p.duplicates };
}

/** Danh sách bộ đề cho giáo viên/quản trị: trạng thái, số câu, số lượt làm. */
export async function listExamSetsForStaff(db: DB) {
  const [sets, qCounts, aCounts] = await Promise.all([
    db.select().from(examSets).orderBy(asc(examSets.grade), asc(examSets.code)),
    db.select({ id: examQuestions.examSetId, n: count() }).from(examQuestions).groupBy(examQuestions.examSetId),
    db.select({ id: examAttempts.examSetId, n: count() }).from(examAttempts).groupBy(examAttempts.examSetId),
  ]);
  const q = new Map(qCounts.map((r) => [r.id, Number(r.n)]));
  const a = new Map(aCounts.map((r) => [r.id, Number(r.n)]));
  return sets.map((s) => ({ code: s.code, title: s.title, grade: s.grade, status: s.status, sourceNote: s.sourceNote, questions: q.get(s.id) ?? 0, attempts: a.get(s.id) ?? 0 }));
}

export const EXAM_STATUSES = ["DRAFT", "IN_REVIEW", "PUBLISHED", "ARCHIVED"] as const;

/** Quản trị duyệt/phát hành/lưu trữ bộ đề. Phát hành cần ít nhất 1 câu. */
export async function setExamStatus(db: DB, code: string, status: (typeof EXAM_STATUSES)[number], actorId: string, ip?: string | null) {
  const [set] = await db.select().from(examSets).where(eq(examSets.code, code)).limit(1);
  if (!set) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề");
  if (status === "PUBLISHED") {
    const [{ n }] = await db.select({ n: count() }).from(examQuestions).where(eq(examQuestions.examSetId, set.id));
    if (Number(n) === 0) throw new ApiError(422, "EMPTY", "Bộ đề chưa có câu hỏi");
  }
  const done = await db.update(examSets).set({ status, updatedAt: new Date() }).where(eq(examSets.id, set.id)).returning({ id: examSets.id });
  if (done.length === 0) throw new ApiError(409, "DRAFT_CHANGED", "Bộ đề vừa được thay bằng bản khác. Hãy tải lại trang.");
  await audit(db, { actorId, action: "exam.status", subject: code, meta: { from: set.status, to: status }, ip });
  return { code, status };
}

/**
 * Phát hành nhiều bộ đề trong một giao dịch. Chỉ nhận Bản nháp và Thử nghiệm có câu hỏi; đề khác được bỏ qua kèm lý do.
 * Khóa dòng bộ đề rồi mới kiểm tra, để không phát hành nhầm đề vừa bị lưu trữ.
 */
export async function publishExamSets(db: DB, codes: string[], actorId: string, ip?: string | null) {
  const wanted = [...new Set(codes)];
  return db.transaction(async (tx) => {
    const sets = await tx.select({ id: examSets.id, code: examSets.code, status: examSets.status }).from(examSets).where(inArray(examSets.code, wanted)).orderBy(asc(examSets.id)).for("update");
    const counts = sets.length
      ? await tx.select({ id: examQuestions.examSetId, n: count() }).from(examQuestions).where(inArray(examQuestions.examSetId, sets.map((s) => s.id))).groupBy(examQuestions.examSetId)
      : [];
    const questions = new Map(counts.map((c) => [c.id, Number(c.n)]));
    const byCode = new Map(sets.map((s) => [s.code, { ...s, questions: questions.get(s.id) ?? 0 }]));
    const skipped: { code: string; reason: string }[] = [];
    const ready: { id: string; code: string; status: string }[] = [];
    for (const code of wanted) {
      const s = byCode.get(code);
      if (!s) skipped.push({ code, reason: "Không tìm thấy bộ đề." });
      else if (isPublishable(s)) ready.push(s);
      else skipped.push({ code, reason: s.status === "PUBLISHED" ? "Đã phát hành từ trước." : s.status === "ARCHIVED" ? "Đang lưu trữ, cần khôi phục trước." : "Bộ đề chưa có câu hỏi." });
    }
    if (ready.length > 0) {
      await tx.update(examSets).set({ status: "PUBLISHED", updatedAt: new Date() }).where(inArray(examSets.id, ready.map((s) => s.id)));
      await tx.insert(auditLogs).values(ready.map((s) => ({ actorId, action: "exam.status", subject: s.code, meta: { from: s.status, to: "PUBLISHED", bulk: ready.length }, ip: ip?.slice(0, 64) ?? null })));
    }
    return { published: ready.map((s) => s.code), skipped };
  });
}

/** Trình chiếu (giáo viên): đề KHÔNG kèm đáp án/giải thích. Đáp án tải riêng từng câu khi bấm "Hiện". */
export async function getPresentation(db: DB, code: string) {
  const [set] = await db.select().from(examSets).where(eq(examSets.code, code)).limit(1);
  if (!set || set.status === "ARCHIVED") throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề");
  const [groups, questions] = await Promise.all([
    db.select().from(examQuestionGroups).where(eq(examQuestionGroups.examSetId, set.id)).orderBy(asc(examQuestionGroups.position)),
    db
      .select({ id: examQuestions.id, position: examQuestions.position, groupId: examQuestions.groupId, section: examQuestions.section, type: examQuestions.type, prompt: examQuestions.prompt, options: examQuestions.options, points: examQuestions.points })
      .from(examQuestions)
      .where(eq(examQuestions.examSetId, set.id))
      .orderBy(asc(examQuestions.position)),
  ]);
  return {
    set: { code: set.code, title: set.title, grade: set.grade, status: set.status, sourceNote: set.sourceNote },
    groups: groups.map((g) => ({ id: g.id, part: g.part, title: g.title, instructions: g.instructions, passage: g.passage, audioUrl: g.audioUrl, hasTranscript: Boolean(g.transcript) })),
    questions,
  };
}

/** Đáp án + giải thích của 1 câu (chỉ giáo viên/quản trị gọi được – kiểm tra quyền ở route). */
export async function revealQuestion(db: DB, code: string, questionId: string) {
  if (!/^[0-9a-f-]{36}$/i.test(questionId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi");
  const [row] = await db
    .select({ q: examQuestions, code: examSets.code, status: examSets.status })
    .from(examQuestions)
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .where(eq(examQuestions.id, questionId))
    .limit(1);
  if (!row || row.code !== code || row.status === "ARCHIVED") throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi");
  const [group] = row.q.groupId
    ? await db.select({ transcript: examQuestionGroups.transcript }).from(examQuestionGroups).where(inArray(examQuestionGroups.id, [row.q.groupId])).limit(1)
    : [];
  return { id: row.q.id, answer: row.q.answer, explanationVi: row.q.explanationVi, detail: row.q.explanationDetail, rubric: row.q.rubric, transcript: group?.transcript ?? null };
}
