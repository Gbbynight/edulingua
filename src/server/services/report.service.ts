import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { classMembers, classes, examAttempts, examQuestions, examSets, users } from "../db/schema";
import { ApiError } from "../http";
import { getTeacherClass } from "./class.service";
import { isTakeable, questionsOfAttempt } from "./exam.service";
import { composeScore, toTenScale } from "@/lib/grading";
import { audit } from "./audit";
import { summarizeClassResults, type StudentAttemptRow } from "@/lib/class-report";

/** Các đề làm được (để giáo viên chọn xem kết quả). */
export async function listReportableExams(db: DB) {
  const [sets, counts] = await Promise.all([
    db.select().from(examSets).orderBy(asc(examSets.code)),
    db.select({ setId: examQuestions.examSetId, n: sql<number>`count(*)::int` }).from(examQuestions).groupBy(examQuestions.examSetId),
  ]);
  const bySet = new Map(counts.map((c) => [c.setId, c.n]));
  return sets
    .map((s) => ({ ...s, questionCount: bySet.get(s.id) ?? 0 }))
    .filter((s) => isTakeable(s.status, s.questionCount));
}

/**
 * Báo cáo kết quả 1 đề của 1 lớp. Kiểm tra phạm vi: chỉ giáo viên phụ trách lớp.
 * Chỉ tính các lượt đã NỘP của học sinh đang là thành viên lớp.
 */
export async function getClassExamReport(db: DB, teacherId: string, classId: string, examCode: string) {
  // Một lượt đi–về: lớp (kiểm tra quyền), bộ đề, câu hỏi, bài làm của thành viên lớp – chạy song song.
  // Quyền vẫn được kiểm tra trước khi trả dữ liệu (getTeacherClass ném 404 → Promise.all dừng, không trả gì).
  const setIdByCode = db.select({ id: examSets.id }).from(examSets).where(eq(examSets.code, examCode));
  const [{ cls, members }, [set], questions, attempts] = await Promise.all([
    getTeacherClass(db, teacherId, classId),
    db.select().from(examSets).where(eq(examSets.code, examCode)).limit(1),
    db.select().from(examQuestions).where(inArray(examQuestions.examSetId, setIdByCode)).orderBy(asc(examQuestions.position)),
    db
        .select({
          id: examAttempts.id,
          userId: examAttempts.userId,
          score: examAttempts.score,
          maxScore: examAttempts.maxScore,
          submittedAt: examAttempts.submittedAt,
          startedAt: examAttempts.startedAt,
          autoSubmitted: examAttempts.autoSubmitted,
          results: examAttempts.results,
          gradingStatus: examAttempts.gradingStatus,
        })
        .from(examAttempts)
        .where(
          and(
            inArray(examAttempts.examSetId, setIdByCode),
            eq(examAttempts.status, "SUBMITTED"),
            inArray(examAttempts.userId, db.select({ id: classMembers.studentId }).from(classMembers).where(eq(classMembers.classId, classId))),
          ),
        )
        .orderBy(desc(examAttempts.submittedAt)),
  ]);
  if (!set) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề.");

  // So theo tỉ lệ: các lượt có thể khác điểm tối đa nếu bộ đề được thêm phần Nghe
  const ratio = (a: { score: number | null; maxScore: number | null }) => (a.score ?? 0) / (a.maxScore || 1);
  const rows: StudentAttemptRow[] = members.map((m) => {
    const mine = attempts.filter((a) => a.userId === m.id);
    const latest = mine[0];
    const best = mine.reduce<(typeof mine)[number] | undefined>((b, a) => (!b || ratio(a) > ratio(b) ? a : b), undefined);
    return {
      studentId: m.id,
      fullName: m.fullName,
      email: m.email,
      attempts: mine.length,
      bestScore: best?.score ?? null,
      bestMaxScore: best?.maxScore ?? questions.length,
      latestScore: latest?.score ?? null,
      maxScore: latest?.maxScore ?? questions.length,
      latestAttemptId: latest?.id ?? null,
      latestSubmittedAt: latest?.submittedAt ?? null,
      latestMinutes: latest?.submittedAt ? Math.max(1, Math.round((latest.submittedAt.getTime() - latest.startedAt.getTime()) / 60000)) : null,
      latestAuto: latest?.autoSubmitted ?? false,
      latestResults: latest?.results ?? null,
      latestPending: latest?.gradingStatus === "PENDING_MANUAL",
    };
  });

  const summary = summarizeClassResults(
    rows,
    questions.map((q) => q.id),
  );

  return {
    cls: { id: cls.id, name: cls.name, grade: cls.grade, schoolYear: cls.schoolYear },
    exam: { code: set.code, title: set.title, grade: set.grade, status: set.status, durationMinutes: set.durationMinutes, questionCount: questions.length },
    questions: questions.map((q) => ({ id: q.id, position: q.position, section: q.section, skill: q.skill, prompt: q.prompt, options: q.options })),
    rows: rows.map((r) => ({ ...r, bestTen: r.bestScore === null ? null : toTenScale(r.bestScore, r.bestMaxScore ?? r.maxScore), latestTen: r.latestScore === null ? null : toTenScale(r.latestScore, r.maxScore) })),
    summary,
  };
}

export type ClassExamReport = Awaited<ReturnType<typeof getClassExamReport>>;

/**
 * Giáo viên xem bài làm chi tiết của 1 học sinh – chỉ khi học sinh thuộc lớp
 * do giáo viên phụ trách. Ngoài phạm vi → 404.
 */
export async function getStudentAttemptForTeacher(db: DB, teacherId: string, classId: string, attemptId: string) {
  if (!/^[0-9a-f-]{36}$/i.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  await getTeacherClass(db, teacherId, classId);
  const [row] = await db
    .select({ attempt: examAttempts, studentName: users.fullName })
    .from(examAttempts)
    .innerJoin(users, eq(users.id, examAttempts.userId))
    .innerJoin(classMembers, and(eq(classMembers.studentId, examAttempts.userId), eq(classMembers.classId, classId)))
    .innerJoin(classes, and(eq(classes.id, classMembers.classId), eq(classes.teacherId, teacherId)))
    .where(and(eq(examAttempts.id, attemptId), eq(examAttempts.status, "SUBMITTED")))
    .limit(1);
  if (!row) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  const [set] = await db.select().from(examSets).where(eq(examSets.id, row.attempt.examSetId)).limit(1);
  const questions = await db.select().from(examQuestions).where(eq(examQuestions.examSetId, set.id)).orderBy(asc(examQuestions.position));
  return { studentName: row.studentName, attempt: row.attempt, set, questions: questionsOfAttempt(questions, row.attempt.results) };
}

/** Tiến độ nộp bài cho các bài tập giao đề HSG (assignment.module = HSG, resourceRef = mã đề). */
export async function hsgAssignmentProgress(db: DB, assignmentsList: { id: string; module: string; resourceRef: string | null; createdAt: Date }[], memberIds: string[]) {
  const out: Record<string, { done: number; total: number }> = {};
  const hsg = assignmentsList.filter((a) => a.module === "HSG" && a.resourceRef);
  if (!hsg.length) return out;
  const codes = [...new Set(hsg.map((a) => a.resourceRef as string))];
  // 1 lượt đi–về: bộ đề & bài làm (lọc bộ đề bằng truy vấn con) chạy song song
  const [sets, attempts] = await Promise.all([
    db.select({ id: examSets.id, code: examSets.code }).from(examSets).where(inArray(examSets.code, codes)),
    memberIds.length
      ? db
          .select({ userId: examAttempts.userId, setId: examAttempts.examSetId, submittedAt: examAttempts.submittedAt })
          .from(examAttempts)
          .where(and(eq(examAttempts.status, "SUBMITTED"), inArray(examAttempts.userId, memberIds), inArray(examAttempts.examSetId, db.select({ id: examSets.id }).from(examSets).where(inArray(examSets.code, codes)))))
      : Promise.resolve([] as { userId: string; setId: string; submittedAt: Date | null }[]),
  ]);
  for (const a of hsg) {
    const setId = sets.find((s) => s.code === a.resourceRef)?.id;
    const doneUsers = new Set(attempts.filter((t) => t.setId === setId && t.submittedAt && t.submittedAt >= a.createdAt).map((t) => t.userId));
    out[a.id] = { done: doneUsers.size, total: memberIds.length };
  }
  return out;
}

/**
 * Giáo viên chấm câu tự luận (Viết) của học sinh trong lớp mình. Điểm AI (nếu có
 * ở giai đoạn sau) chỉ là gợi ý – điểm giáo viên nhập là điểm chính thức.
 */
export async function gradeEssay(
  db: DB,
  teacher: { id: string; fullName: string },
  classId: string,
  attemptId: string,
  input: { questionId: string; score: number; comment?: string },
) {
  const { attempt, questions } = await getStudentAttemptForTeacher(db, teacher.id, classId, attemptId);
  const q = questions.find((x) => x.id === input.questionId);
  if (!q || q.type !== "ESSAY") throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu tự luận.");
  if (input.score > q.points) throw new ApiError(422, "VALIDATION", `Điểm tối đa của câu này là ${q.points}.`, { score: `Tối đa ${q.points} điểm` });
  const result = attempt.results?.find((r) => r.questionId === q.id);
  if (!result?.pending) throw new ApiError(409, "NOTHING_TO_GRADE", "Học sinh bỏ trống câu này nên không cần chấm.");

  const manual = {
    ...(attempt.manualScores ?? {}),
    [q.id]: { score: input.score, comment: input.comment || null, gradedBy: teacher.fullName, gradedAt: new Date().toISOString() },
  };
  const composed = composeScore(attempt.results ?? [], manual);
  await db
    .update(examAttempts)
    .set({ manualScores: manual, score: composed.score, gradingStatus: composed.pending > 0 ? "PENDING_MANUAL" : "GRADED" })
    .where(eq(examAttempts.id, attemptId));
  await audit(db, { actorId: teacher.id, action: "grading.essay", subject: attemptId, meta: { questionId: q.id, score: input.score } });
  return { score: composed.score, pending: composed.pending };
}
