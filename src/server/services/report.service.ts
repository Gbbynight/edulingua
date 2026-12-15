import { and, asc, desc, eq, inArray } from "drizzle-orm";
import type { DB } from "../db/client";
import { classMembers, classes, examAttempts, examQuestions, examSets, users } from "../db/schema";
import { ApiError } from "../http";
import { getTeacherClass } from "./class.service";
import { isTakeable } from "./exam.service";
import { toTenScale } from "@/lib/grading";
import { summarizeClassResults, type StudentAttemptRow } from "@/lib/class-report";

/** Các đề làm được (để giáo viên chọn xem kết quả). */
export async function listReportableExams(db: DB) {
  const sets = await db.select().from(examSets).orderBy(asc(examSets.code));
  const counts = await db.select({ setId: examQuestions.examSetId, id: examQuestions.id }).from(examQuestions);
  return sets
    .map((s) => ({ ...s, questionCount: counts.filter((c) => c.setId === s.id).length }))
    .filter((s) => isTakeable(s.status, s.questionCount));
}

/**
 * Báo cáo kết quả 1 đề của 1 lớp. Kiểm tra phạm vi: chỉ giáo viên phụ trách lớp.
 * Chỉ tính các lượt đã NỘP của học sinh đang là thành viên lớp.
 */
export async function getClassExamReport(db: DB, teacherId: string, classId: string, examCode: string) {
  const { cls, members } = await getTeacherClass(db, teacherId, classId);
  const [set] = await db.select().from(examSets).where(eq(examSets.code, examCode)).limit(1);
  if (!set) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề.");
  const questions = await db.select().from(examQuestions).where(eq(examQuestions.examSetId, set.id)).orderBy(asc(examQuestions.position));

  const memberIds = members.map((m) => m.id);
  const attempts = memberIds.length
    ? await db
        .select({
          id: examAttempts.id,
          userId: examAttempts.userId,
          score: examAttempts.score,
          maxScore: examAttempts.maxScore,
          submittedAt: examAttempts.submittedAt,
          startedAt: examAttempts.startedAt,
          autoSubmitted: examAttempts.autoSubmitted,
          results: examAttempts.results,
        })
        .from(examAttempts)
        .where(and(eq(examAttempts.examSetId, set.id), eq(examAttempts.status, "SUBMITTED"), inArray(examAttempts.userId, memberIds)))
        .orderBy(desc(examAttempts.submittedAt))
    : [];

  const rows: StudentAttemptRow[] = members.map((m) => {
    const mine = attempts.filter((a) => a.userId === m.id);
    const latest = mine[0];
    const best = mine.reduce<(typeof mine)[number] | undefined>((b, a) => (!b || (a.score ?? 0) > (b.score ?? 0) ? a : b), undefined);
    return {
      studentId: m.id,
      fullName: m.fullName,
      email: m.email,
      attempts: mine.length,
      bestScore: best?.score ?? null,
      latestScore: latest?.score ?? null,
      maxScore: latest?.maxScore ?? questions.length,
      latestAttemptId: latest?.id ?? null,
      latestSubmittedAt: latest?.submittedAt ?? null,
      latestMinutes: latest?.submittedAt ? Math.max(1, Math.round((latest.submittedAt.getTime() - latest.startedAt.getTime()) / 60000)) : null,
      latestAuto: latest?.autoSubmitted ?? false,
      latestResults: latest?.results ?? null,
    };
  });

  const summary = summarizeClassResults(
    rows,
    questions.map((q) => q.id),
  );

  return {
    cls: { id: cls.id, name: cls.name, grade: cls.grade, schoolYear: cls.schoolYear },
    exam: { code: set.code, title: set.title, grade: set.grade, durationMinutes: set.durationMinutes, questionCount: questions.length },
    questions: questions.map((q) => ({ id: q.id, position: q.position, section: q.section, skill: q.skill, prompt: q.prompt, options: q.options })),
    rows: rows.map((r) => ({ ...r, bestTen: r.bestScore === null ? null : toTenScale(r.bestScore, r.maxScore), latestTen: r.latestScore === null ? null : toTenScale(r.latestScore, r.maxScore) })),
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
  return { studentName: row.studentName, attempt: row.attempt, set, questions };
}

/** Tiến độ nộp bài cho các bài tập giao đề HSG (assignment.module = HSG, resourceRef = mã đề). */
export async function hsgAssignmentProgress(db: DB, assignmentsList: { id: string; module: string; resourceRef: string | null; createdAt: Date }[], memberIds: string[]) {
  const out: Record<string, { done: number; total: number }> = {};
  const hsg = assignmentsList.filter((a) => a.module === "HSG" && a.resourceRef);
  if (!hsg.length) return out;
  const codes = [...new Set(hsg.map((a) => a.resourceRef as string))];
  const sets = await db.select({ id: examSets.id, code: examSets.code }).from(examSets).where(inArray(examSets.code, codes));
  const attempts = memberIds.length
    ? await db
        .select({ userId: examAttempts.userId, setId: examAttempts.examSetId, submittedAt: examAttempts.submittedAt })
        .from(examAttempts)
        .where(and(eq(examAttempts.status, "SUBMITTED"), inArray(examAttempts.userId, memberIds), inArray(examAttempts.examSetId, sets.map((s) => s.id).length ? sets.map((s) => s.id) : ["00000000-0000-0000-0000-000000000000"])))
    : [];
  for (const a of hsg) {
    const setId = sets.find((s) => s.code === a.resourceRef)?.id;
    const doneUsers = new Set(attempts.filter((t) => t.setId === setId && t.submittedAt && t.submittedAt >= a.createdAt).map((t) => t.userId));
    out[a.id] = { done: doneUsers.size, total: memberIds.length };
  }
  return out;
}
