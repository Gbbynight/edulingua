import { asc, count, eq, inArray } from "drizzle-orm";
import type { DB } from "../db/client";
import { examAttempts, examQuestionGroups, examQuestions, examSets } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { describeIssues, findDuplicates, importExamSchema, questionHash, type ImportExam } from "@/lib/exam-import";

const PART_SKILL: Record<string, string> = { LISTENING: "Listening", LANGUAGE: "Language", READING: "Reading", WRITING: "Writing" };

/** Map dấu vân tay → "MÃ-ĐỀ câu N" của mọi câu đã có trong CSDL (kể cả câu cũ chưa lưu hash). */
async function existingHashes(db: DB) {
  const rows = await db
    .select({ prompt: examQuestions.prompt, options: examQuestions.options, hash: examQuestions.contentHash, position: examQuestions.position, code: examSets.code })
    .from(examQuestions)
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId));
  const map = new Map<string, string>();
  for (const r of rows) map.set(r.hash ?? questionHash({ prompt: r.prompt, options: r.options }), `${r.code} câu ${r.position}`);
  return map;
}

export type ImportPreview =
  | { ok: false; errors: string[] }
  | {
      ok: true;
      exam: ImportExam;
      codeExists: boolean;
      total: number;
      kept: number;
      duplicates: ReturnType<typeof findDuplicates>["duplicates"];
      plan: ReturnType<typeof findDuplicates>["keep"];
    };

/** Kiểm tra file nhập (không ghi gì): khuôn dữ liệu, mã đề đã có chưa, câu trùng trong file và với CSDL. */
export async function previewImport(db: DB, raw: unknown): Promise<ImportPreview> {
  const parsed = importExamSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, errors: describeIssues(parsed.error) };
  const exam = parsed.data;
  const [[exists], hashes] = await Promise.all([db.select({ id: examSets.id }).from(examSets).where(eq(examSets.code, exam.code)).limit(1), existingHashes(db)]);
  const { keep, duplicates } = findDuplicates(exam, hashes);
  const total = exam.groups.reduce((n, g) => n + g.questions.length, 0);
  return { ok: true, exam, codeExists: Boolean(exists), total, kept: keep.length, duplicates, plan: keep };
}

/**
 * Nhập 1 bộ đề. Luôn tạo ở trạng thái DRAFT (học sinh không thấy) – giáo viên/quản trị duyệt rồi mới phát hành.
 * Không ghi đè bộ đề đã có (tránh làm sai kết quả các lượt làm bài cũ).
 */
export async function importExam(db: DB, raw: unknown, actorId: string, ip?: string | null) {
  const p = await previewImport(db, raw);
  if (!p.ok) throw new ApiError(422, "INVALID_IMPORT", p.errors.join("\n"));
  if (p.codeExists) throw new ApiError(409, "CODE_EXISTS", `Mã đề ${p.exam.code} đã có. Hãy đặt mã mới – không ghi đè đề cũ.`);
  if (p.kept === 0) throw new ApiError(422, "ALL_DUPLICATES", "Mọi câu trong file đều trùng với câu đã có.");
  const { exam } = p;
  const usedGroups = [...new Set(p.plan.map((k) => k.groupIndex))];
  const setId = await db.transaction(async (tx) => {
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
        .values({ examSetId: set.id, position: i + 1, part: g.part, title: g.title, instructions: g.instructions, passage: g.passage ?? null, transcript: g.transcript ?? null, maxPlays: g.maxPlays ?? 2 })
        .returning({ id: examQuestionGroups.id });
      groupIds.set(gi, row.id);
    }
    // Giải thích chung của cả bài đi kèm câu đầu tiên được nhập của bài đó
    const notesPlaced = new Set<number>();
    const groupNotes = (gi: number) => {
      const { summaryVi, passageVi } = exam.groups[gi];
      if (notesPlaced.has(gi) || (!summaryVi && !passageVi)) return {};
      notesPlaced.add(gi);
      return { groupNotes: { summaryVi, passageVi } };
    };
    await tx.insert(examQuestions).values(
      p.plan.map(({ groupIndex, question: q, hash }, i) => ({
        examSetId: set.id,
        position: i + 1,
        groupId: groupIds.get(groupIndex)!,
        curriculumRef: q.curriculumRef ?? null,
        rubric: q.rubric ?? null,
        section: q.section,
        skill: q.skill,
        type: q.type,
        prompt: q.prompt,
        options: q.options ?? null,
        answer: q.type === "MCQ" ? { correctIndex: q.correctIndex } : q.type === "TEXT" ? { accepted: q.accepted } : {},
        explanationVi: q.explanationVi,
        explanationDetail: { whyCorrect: q.whyCorrect, wrongOptions: q.wrongOptions, grammar: q.grammar, vocabulary: q.vocabulary, translationVi: q.translationVi, speakEn: q.speakEn, ...groupNotes(groupIndex) },
        contentHash: hash,
        points: q.points,
      })),
    );
    return set.id;
  });
  await audit(db, { actorId, action: "exam.import", subject: exam.code, meta: { total: p.total, imported: p.kept, duplicates: p.duplicates.length }, ip });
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
  await db.update(examSets).set({ status, updatedAt: new Date() }).where(eq(examSets.id, set.id));
  await audit(db, { actorId, action: "exam.status", subject: code, meta: { from: set.status, to: status }, ip });
  return { code, status };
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
    groups: groups.map((g) => ({ id: g.id, part: g.part, title: g.title, instructions: g.instructions, passage: g.passage })),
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
