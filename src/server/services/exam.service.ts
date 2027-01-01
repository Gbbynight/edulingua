import { clipKey } from "@/lib/listening";
import { classifyExamSet, PHONETIC_SECTION_PATTERN, type PartCounts } from "@/lib/exam-category";
import { cache } from "react";
import { and, asc, desc, eq, lt, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { examAttempts, examQuestionGroups, examQuestions, examSets, mistakeEntries, type AnswerMap, type ExplanationDetail } from "../db/schema";
import { ApiError } from "../http";
import { gradeAttempt, SUBMIT_GRACE_MS } from "@/lib/grading";
import { parseCurriculumRef } from "@/lib/curriculum";
import { recordActivity } from "./activity.service";
import { mistakeReactivation, newMistakeSchedule } from "./mistake-schedule";

const TAKEABLE = new Set(["IN_REVIEW", "PUBLISHED"]);
const UUID = /^[0-9a-f-]{36}$/i;

export function isTakeable(status: string, questionCount: number) {
  return TAKEABLE.has(status) && questionCount > 0;
}

/**
 * v0.12: bộ đề đang chờ duyệt (bản nháp đã có câu hỏi, vd đề vừa nhập) hoặc đã lưu trữ thì học sinh KHÔNG thấy.
 * Bản nháp chưa có câu nào vẫn hiện như "sắp có" (giữ nguyên hành vi cũ).
 */
export function hiddenFromStudents(status: string, questionCount: number) {
  return status === "ARCHIVED" || (status === "DRAFT" && questionCount > 0);
}

/**
 * v0.13.1: chỉ bộ đề biên soạn cho luyện từng câu (mọi câu có bản dịch) mới mở chế độ xem đáp án ngay.
 * Các đề khác – kể cả đề dùng cho kiểm tra đầu vào – vẫn chỉ hiện đáp án sau khi nộp bài.
 */
export function isPracticable(questions: { type: string; explanationDetail: ExplanationDetail | null }[]) {
  // v0.13.9: đề có phần Nghe vẫn mở; riêng bài nghe không hiện ở màn hình luyện (xem getPracticeView)
  return questions.some((q) => q.type !== "ESSAY") && questions.every((q) => q.type === "ESSAY" || Boolean(q.explanationDetail?.translationVi));
}

/** Danh sách đề kèm tiến độ của học sinh (số lượt, điểm cao nhất, lượt đang làm). */
/**
 * Danh sách bộ đề cho học sinh. v0.12.1: dùng cache của React – trang chủ gọi qua getStudentDashboard và getStudentPath
 * trong cùng một lượt tải, chỉ truy vấn một lần (ngoài Server Component, cache không lưu gì).
 */
export const listExamSetsForStudent = cache(async (db: DB, userId: string) => {
  const sets = await db
    .select({
      id: examSets.id,
      code: examSets.code,
      title: examSets.title,
      grade: examSets.grade,
      skills: examSets.skills,
      difficulty: examSets.difficulty,
      durationMinutes: examSets.durationMinutes,
      plannedQuestions: examSets.plannedQuestions,
      status: examSets.status,
      questionCount: sql<number>`(select count(*)::int from ${examQuestions} q where q.exam_set_id = "exam_sets"."id")`,
      attemptCount: sql<number>`(select count(*)::int from ${examAttempts} a where a.exam_set_id = "exam_sets"."id" and a.user_id = ${userId} and a.status = 'SUBMITTED')`,
      // Tỉ lệ điểm cao nhất, tính theo điểm tối đa của chính lượt đó (bộ đề có thể được thêm phần Nghe sau khi đã làm)
      bestRatio: sql<number | null>`(select max(a.score / nullif(a.max_score, 0))::float from ${examAttempts} a where a.exam_set_id = "exam_sets"."id" and a.user_id = ${userId} and a.status = 'SUBMITTED')`,
      inProgressId: sql<string | null>`(select a.id from ${examAttempts} a where a.exam_set_id = "exam_sets"."id" and a.user_id = ${userId} and a.status = 'IN_PROGRESS' order by a.started_at desc limit 1)`,
      inProgressExpired: sql<boolean>`coalesce((select a.deadline_at < now() - make_interval(secs => ${SUBMIT_GRACE_MS / 1000}) from ${examAttempts} a where a.exam_set_id = "exam_sets"."id" and a.user_id = ${userId} and a.status = 'IN_PROGRESS' order by a.started_at desc limit 1), false)`,
      partCounts: sql<PartCounts>`(select json_build_object(
          'listening', count(*) filter (where g.part = 'LISTENING'),
          'language', count(*) filter (where g.part = 'LANGUAGE' or g.part is null),
          'reading', count(*) filter (where g.part = 'READING'),
          'writing', count(*) filter (where g.part = 'WRITING'),
          'phonetics', count(*) filter (where (g.part = 'LANGUAGE' or g.part is null) and lower(q.section) ~ ${PHONETIC_SECTION_PATTERN}))
        from ${examQuestions} q left join ${examQuestionGroups} g on g.id = q.group_id where q.exam_set_id = "exam_sets"."id")`,
    })
    .from(examSets)
    .orderBy(asc(examSets.code));
  return sets
    .filter((s) => !hiddenFromStudents(s.status, s.questionCount))
    .map(({ partCounts, ...s }) => ({ ...s, category: classifyExamSet(partCounts, s.title), takeable: isTakeable(s.status, s.questionCount) }));
});

async function getSetByCode(db: DB, code: string) {
  const [set] = await db.select().from(examSets).where(eq(examSets.code, code)).limit(1);
  if (!set) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề.");
  return set;
}

async function loadQuestions(db: DB, examSetId: string) {
  return db.select().from(examQuestions).where(eq(examQuestions.examSetId, examSetId)).orderBy(asc(examQuestions.position));
}

export async function loadGroups(db: DB, examSetId: string) {
  return db.select().from(examQuestionGroups).where(eq(examQuestionGroups.examSetId, examSetId)).orderBy(asc(examQuestionGroups.position));
}

export async function getExamIntro(db: DB, code: string) {
  const set = await getSetByCode(db, code);
  const [questions, groups] = await Promise.all([loadQuestions(db, set.id), loadGroups(db, set.id)]);
  const sections = [...new Set(questions.map((q) => q.section))];
  const parts = [...new Set(groups.map((g) => g.part))];
  if (hiddenFromStudents(set.status, questions.length)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề.");
  const maxScore = questions.reduce((n, q) => n + q.points, 0);
  return { set, questionCount: questions.length, sections, parts, maxScore, hasEssay: questions.some((q) => q.type === "ESSAY"), takeable: isTakeable(set.status, questions.length), practicable: isPracticable(questions) };
}

/** Bắt đầu (hoặc tiếp tục) lượt làm bài. Hạn nộp do server đặt, không tin đồng hồ máy học sinh. */
export async function startAttempt(db: DB, userId: string, code: string) {
  const set = await getSetByCode(db, code);
  const [questions, [open]] = await Promise.all([
    loadQuestions(db, set.id),
    db
      .select()
      .from(examAttempts)
      .where(and(eq(examAttempts.userId, userId), eq(examAttempts.examSetId, set.id), eq(examAttempts.status, "IN_PROGRESS")))
      .orderBy(desc(examAttempts.startedAt))
      .limit(1),
  ]);
  if (!isTakeable(set.status, questions.length)) throw new ApiError(409, "NOT_AVAILABLE", "Bộ đề chưa mở làm bài.");
  if (open) {
    if (open.deadlineAt.getTime() + SUBMIT_GRACE_MS > Date.now()) return { attemptId: open.id, resumed: true };
    await finalizeAttempt(db, open.id, userId, true);
  }
  const row = await db.transaction(async (tx) => {
    // Đọc lại thời gian làm bài sau khi có khóa: đề có thể vừa được thêm phần Nghe (đổi thời gian)
    const [now] = await tx.select({ minutes: examSets.durationMinutes }).from(examSets).where(eq(examSets.id, set.id)).for("key share");
    if (!now) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề.");
    const [r] = await tx.insert(examAttempts).values({ userId, examSetId: set.id, deadlineAt: new Date(Date.now() + now.minutes * 60_000) }).returning({ id: examAttempts.id });
    return r;
  });
  return { attemptId: row.id, resumed: false };
}

async function getOwnAttempt(db: DB, userId: string, attemptId: string) {
  if (!UUID.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  const [a] = await db.select().from(examAttempts).where(and(eq(examAttempts.id, attemptId), eq(examAttempts.userId, userId))).limit(1);
  // Bài của người khác cũng trả 404 để không lộ thông tin
  if (!a) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  return a;
}

function sanitizeAnswers(questions: Awaited<ReturnType<typeof loadQuestions>>, input: AnswerMap): AnswerMap {
  const out: AnswerMap = {};
  const byId = new Map(questions.map((q) => [q.id, q]));
  for (const [id, v] of Object.entries(input)) {
    const q = byId.get(id);
    if (!q || v === null || v === undefined || v === "") continue;
    if (q.type === "MCQ") {
      const n = Number(v);
      if (Number.isInteger(n) && n >= 0 && n < (q.options?.length ?? 0)) out[id] = n;
    } else {
      out[id] = String(v).slice(0, q.type === "ESSAY" ? 4000 : 200);
    }
  }
  return out;
}

/** Các câu của một lượt đã nộp. Câu thêm vào bộ đề sau khi nộp (phần Nghe, v0.13.9) không tính là câu bỏ trống. */
export function questionsOfAttempt<Q extends { id: string }>(questions: Q[], results: { questionId: string }[] | null): Q[] {
  if (!results?.length) return questions;
  const ids = new Set(results.map((r) => r.questionId));
  return questions.filter((q) => ids.has(q.id));
}

/** Đề cho học sinh: KHÔNG kèm đáp án khi bài chưa nộp. */
export async function getAttemptView(db: DB, userId: string, attemptId: string) {
  let attempt = await getOwnAttempt(db, userId, attemptId);
  if (attempt.status === "IN_PROGRESS" && attempt.deadlineAt.getTime() + SUBMIT_GRACE_MS < Date.now()) {
    await finalizeAttempt(db, attempt.id, userId, true);
    attempt = await getOwnAttempt(db, userId, attemptId);
  }
  // Chạy song song để giảm số lượt đi–về CSDL (quan trọng khi CSDL ở xa máy chủ web)
  const [[set], allQuestions, groups] = await Promise.all([
    db.select().from(examSets).where(eq(examSets.id, attempt.examSetId)).limit(1),
    loadQuestions(db, attempt.examSetId),
    loadGroups(db, attempt.examSetId),
  ]);
  const submitted = attempt.status === "SUBMITTED";
  const questions = submitted ? questionsOfAttempt(allQuestions, attempt.results) : allQuestions;
  const shownGroups = questions.length === allQuestions.length ? groups : groups.filter((g) => questions.some((q) => q.groupId === g.id));
  return {
    groups: shownGroups.map((g) => ({
      id: g.id,
      position: g.position,
      part: g.part,
      title: g.title,
      instructions: g.instructions,
      passage: g.passage,
      // Đường dẫn file nghe chỉ gửi khi bấm nghe (registerListen), để tính lượt
      hasAudioFile: Boolean(g.audioUrl),
      hasTranscript: Boolean(g.transcript),
      maxPlays: g.maxPlays,
      playsUsed: attempt.listenCounts?.[g.id] ?? 0,
      // Lời thoại bài nghe chỉ hiển thị sau khi nộp
      ...(submitted ? { transcript: g.transcript, listeningId: clipKey(g.audioUrl) } : {}),
    })),
    attempt: {
      id: attempt.id,
      status: attempt.status,
      answers: attempt.answers,
      startedAt: attempt.startedAt,
      deadlineAt: attempt.deadlineAt,
      submittedAt: attempt.submittedAt,
      score: attempt.score,
      maxScore: attempt.maxScore,
      autoSubmitted: attempt.autoSubmitted,
      results: attempt.results,
      gradingStatus: attempt.gradingStatus,
      manualScores: attempt.manualScores,
    },
    set: { code: set.code, title: set.title, grade: set.grade, durationMinutes: set.durationMinutes, status: set.status, sourceNote: set.sourceNote },
    questions: questions.map((q) => ({
      id: q.id,
      position: q.position,
      section: q.section,
      skill: q.skill,
      type: q.type,
      prompt: q.prompt,
      options: q.options,
      points: q.points,
      groupId: q.groupId,
      curriculum: parseCurriculumRef(q.curriculumRef)?.label ?? null,
      ...(submitted ? { answer: q.answer, explanationVi: q.explanationVi, explanationDetail: q.explanationDetail ?? null } : {}),
    })),
  };
}

export async function saveAnswers(db: DB, userId: string, attemptId: string, answers: AnswerMap) {
  const attempt = await getOwnAttempt(db, userId, attemptId);
  if (attempt.status !== "IN_PROGRESS") throw new ApiError(409, "ALREADY_SUBMITTED", "Bài đã nộp, không thể sửa.");
  if (attempt.deadlineAt.getTime() + SUBMIT_GRACE_MS < Date.now()) {
    await finalizeAttempt(db, attemptId, userId, true);
    throw new ApiError(409, "TIME_UP", "Đã hết giờ làm bài. Bài đã được nộp tự động.");
  }
  const questions = await loadQuestions(db, attempt.examSetId);
  const merged = { ...attempt.answers, ...sanitizeAnswers(questions, answers) };
  // Cho phép xóa câu trả lời (gửi null)
  for (const [id, v] of Object.entries(answers)) if (v === null || v === "") delete merged[id];
  const savedAt = new Date();
  await db.update(examAttempts).set({ answers: merged, lastSavedAt: savedAt }).where(and(eq(examAttempts.id, attemptId), eq(examAttempts.status, "IN_PROGRESS")));
  return { savedAt, answered: Object.keys(merged).length };
}

/** Chấm và khóa bài. An toàn khi gọi 2 lần (lần sau trả kết quả cũ). */
async function finalizeAttempt(db: DB, attemptId: string, userId: string, auto: boolean, finalAnswers?: AnswerMap) {
  const attempt = await getOwnAttempt(db, userId, attemptId);
  if (attempt.status === "SUBMITTED") return attempt;
  const questions = await loadQuestions(db, attempt.examSetId);
  const inTime = attempt.deadlineAt.getTime() + SUBMIT_GRACE_MS >= Date.now();
  const answers = finalAnswers && inTime ? { ...attempt.answers, ...sanitizeAnswers(questions, finalAnswers) } : attempt.answers;
  const graded = gradeAttempt(
    questions.map((q) => ({ id: q.id, type: q.type, points: q.points, answer: q.answer })),
    answers,
  );
  const submittedAt = new Date(Math.min(Date.now(), attempt.deadlineAt.getTime() + SUBMIT_GRACE_MS));
  const [updated] = await db
    .update(examAttempts)
    .set({
      status: "SUBMITTED",
      answers,
      results: graded.results,
      score: graded.score,
      maxScore: graded.maxScore,
      submittedAt,
      autoSubmitted: auto,
      gradingStatus: graded.pendingCount > 0 ? "PENDING_MANUAL" : "AUTO",
    })
    .where(and(eq(examAttempts.id, attemptId), eq(examAttempts.status, "IN_PROGRESS")))
    .returning();
  if (!updated) return getOwnAttempt(db, userId, attemptId); // đã được nộp bởi yêu cầu khác

  // Kho câu sai: thêm câu sai, đánh dấu "đã khắc phục" câu làm đúng ở lần sau
  const essayIds = new Set(questions.filter((q) => q.type === "ESSAY").map((q) => q.id));
  for (const r of graded.results) {
    if (essayIds.has(r.questionId)) continue; // bài viết tự luận không vào kho câu sai
    if (!r.correct) {
      await db
        .insert(mistakeEntries)
        .values({ userId, questionId: r.questionId, lastAttemptId: attemptId, lastGiven: r.given === null ? null : String(r.given), ...newMistakeSchedule(new Date()) })
        .onConflictDoUpdate({
          target: [mistakeEntries.userId, mistakeEntries.questionId],
          // v0.13: sai lại → lịch Smart Review về mốc 0, ôn được ngay; câu đã ghi nhớ được mở lại lịch ôn (lịch sử lượt ôn giữ nguyên)
          set: { ...mistakeReactivation(new Date()), lastAttemptId: attemptId, lastGiven: r.given === null ? null : String(r.given) },
        });
    } else {
      await db
        .update(mistakeEntries)
        .set({ resolved: true, updatedAt: new Date() })
        .where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.questionId, r.questionId)));
    }
  }
  const [set] = await db.select({ code: examSets.code }).from(examSets).where(eq(examSets.id, attempt.examSetId)).limit(1);
  await recordActivity(db, userId, "HSG", "exam.submit", {
    resourceRef: set?.code,
    durationSeconds: Math.min((submittedAt.getTime() - attempt.startedAt.getTime()) / 1000, 4 * 3600),
    at: submittedAt, // quá giờ mới nộp hộ: tính vào ngày làm bài, không phải hôm nay
  });
  return updated;
}

/** Nộp mọi lượt đã quá giờ của một bộ đề (học sinh chưa quay lại nên hệ thống chưa nộp). */
export async function finalizeExpiredAttempts(db: DB, examSetId: string) {
  const rows = await db
    .select({ id: examAttempts.id, userId: examAttempts.userId })
    .from(examAttempts)
    .where(and(eq(examAttempts.examSetId, examSetId), eq(examAttempts.status, "IN_PROGRESS"), lt(examAttempts.deadlineAt, new Date(Date.now() - SUBMIT_GRACE_MS))));
  for (const a of rows) await finalizeAttempt(db, a.id, a.userId, true);
}

export async function submitAttempt(db: DB, userId: string, attemptId: string, answers?: AnswerMap) {
  const a = await finalizeAttempt(db, attemptId, userId, false, answers);
  return { attemptId: a.id, score: a.score, maxScore: a.maxScore, gradingStatus: a.gradingStatus };
}

/**
 * Ghi nhận 1 lần nghe. Server đếm số lần (mặc định tối đa 2 như đề thi thật).
 * Bài nghe có file audio → trả đường dẫn; chưa có audio → trả lời thoại để trình
 * duyệt đọc bằng giọng máy (tạm thời, ghi rõ trên giao diện).
 */
export async function registerListen(db: DB, userId: string, attemptId: string, groupId: string) {
  const attempt = await getOwnAttempt(db, userId, attemptId);
  if (attempt.status !== "IN_PROGRESS") throw new ApiError(409, "ALREADY_SUBMITTED", "Bài đã nộp.");
  if (attempt.deadlineAt.getTime() + SUBMIT_GRACE_MS < Date.now()) throw new ApiError(409, "TIME_UP", "Đã hết giờ làm bài.");
  if (!UUID.test(groupId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nghe.");
  const [g] = await db
    .select()
    .from(examQuestionGroups)
    .where(and(eq(examQuestionGroups.id, groupId), eq(examQuestionGroups.examSetId, attempt.examSetId), eq(examQuestionGroups.part, "LISTENING")))
    .limit(1);
  if (!g) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nghe.");
  const used = attempt.listenCounts?.[groupId] ?? 0;
  if (used >= g.maxPlays) throw new ApiError(409, "NO_PLAYS_LEFT", `Em đã nghe đủ ${g.maxPlays} lần cho bài này.`);
  const counts = { ...(attempt.listenCounts ?? {}), [groupId]: used + 1 };
  // Cập nhật có điều kiện để hai lần bấm cùng lúc không vượt số lượt
  const done = await db
    .update(examAttempts)
    .set({ listenCounts: counts })
    .where(and(eq(examAttempts.id, attemptId), sql`coalesce((${examAttempts.listenCounts}->>${groupId})::int, 0) = ${used}`))
    .returning({ id: examAttempts.id });
  if (!done.length) throw new ApiError(409, "RETRY", "Đang xử lý lượt nghe trước, em thử lại nhé.");
  return {
    playsUsed: used + 1,
    maxPlays: g.maxPlays,
    audioUrl: g.audioUrl,
    // chỉ gửi lời thoại khi không có file audio (để trình duyệt đọc)
    ttsText: g.audioUrl ? null : g.transcript,
  };
}

export async function listMistakes(db: DB, userId: string) {
  return db
    .select({
      questionId: examQuestions.id,
      prompt: examQuestions.prompt,
      type: examQuestions.type,
      options: examQuestions.options,
      answer: examQuestions.answer,
      explanationVi: examQuestions.explanationVi,
      explanationDetail: examQuestions.explanationDetail,
      section: examQuestions.section,
      skill: examQuestions.skill,
      setCode: examSets.code,
      setTitle: examSets.title,
      wrongCount: mistakeEntries.wrongCount,
      lastGiven: mistakeEntries.lastGiven,
      updatedAt: mistakeEntries.updatedAt,
    })
    .from(mistakeEntries)
    .innerJoin(examQuestions, eq(examQuestions.id, mistakeEntries.questionId))
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.resolved, false)))
    .orderBy(desc(mistakeEntries.wrongCount), desc(mistakeEntries.updatedAt));
}

export async function listRecentAttempts(db: DB, userId: string, limit = 10) {
  return db
    .select({
      id: examAttempts.id,
      code: examSets.code,
      title: examSets.title,
      grade: examSets.grade,
      score: examAttempts.score,
      maxScore: examAttempts.maxScore,
      submittedAt: examAttempts.submittedAt,
      autoSubmitted: examAttempts.autoSubmitted,
    })
    .from(examAttempts)
    .innerJoin(examSets, eq(examSets.id, examAttempts.examSetId))
    .where(and(eq(examAttempts.userId, userId), eq(examAttempts.status, "SUBMITTED")))
    .orderBy(desc(examAttempts.submittedAt))
    .limit(limit);
}
