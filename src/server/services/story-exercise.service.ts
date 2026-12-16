import { and, asc, count, desc, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { classMembers, stories, storyExerciseAttempts, storyProgress, storyRecordings, users } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { recordActivity } from "./activity.service";
import { classes } from "../db/schema";
import { readEncrypted, saveEncrypted, deleteStoredFile } from "../storage";
import { validateWav } from "./pronunciation-core";
import { countWords, gradeStoryExercises, publicExercises, rubricTotal, sectionScores, type RetellRubric, type StoryExercises } from "@/lib/story-exercises";
import { openStory } from "./story.service";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function readableStory(db: DB, slug: string) {
  const [s] = await db.select().from(stories).where(eq(stories.slug, slug)).limit(1);
  if (!s || s.status !== "PUBLISHED" || !s.body) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện.");
  return s;
}

function attemptDto(a: typeof storyExerciseAttempts.$inferSelect, reviewer?: string | null) {
  return {
    id: a.id, answers: a.answers, results: a.results, score: a.score, maxScore: a.maxScore, retellText: a.retellText,
    hasRetellAudio: Boolean(a.retellAudioPath), retellAudioMs: a.retellAudioMs, teacherRating: a.teacherRating,
    teacherComment: a.teacherComment, teacherRubric: a.teacherRubric, rubricTotal: rubricTotal(a.teacherRubric),
    reviewedAt: a.reviewedAt, reviewerName: reviewer ?? null, createdAt: a.createdAt, sections: sectionScores(a.results),
  };
}

/** Đáp án, lời giải và dẫn chứng – chỉ trả về SAU khi học sinh đã nộp. */
export function reviewMap(ex: StoryExercises) {
  return Object.fromEntries(
    [...ex.comprehension, ...ex.vocabulary].map((i) => [
      i.id,
      { explanation: i.explanationVi, evidence: i.evidence ?? null, ...(i.kind === "MCQ" ? { answer: i.answer } : { accepted: i.accepted }) },
    ]),
  );
}

/** Bài tập (không kèm đáp án) + các lượt đã làm của học sinh. */
export async function getStoryExercises(db: DB, userId: string, slug: string) {
  const s = await readableStory(db, slug);
  if (!s.exercises) return { exercises: null, attempts: [] };
  const rows = await db
    .select({ a: storyExerciseAttempts, reviewer: users.fullName })
    .from(storyExerciseAttempts)
    .leftJoin(users, eq(users.id, storyExerciseAttempts.reviewedBy))
    .where(and(eq(storyExerciseAttempts.userId, userId), eq(storyExerciseAttempts.storyId, s.id)))
    .orderBy(desc(storyExerciseAttempts.createdAt))
    .limit(20);
  const attempts = rows.map((r) => attemptDto(r.a, r.reviewer));
  // Đã nộp ít nhất 1 lần → được xem lại đáp án & dẫn chứng của lần gần nhất
  return { exercises: publicExercises(s.exercises), attempts, review: attempts.length ? reviewMap(s.exercises) : null };
}

/**
 * Nộp bài tập truyện: chấm tự động đọc hiểu & từ vựng; phần kể lại (viết và/hoặc ghi âm) lưu để giáo viên nhận xét.
 * Không tạo điểm cho phần kể lại.
 */
export async function submitStoryExercises(
  db: DB,
  userId: string,
  slug: string,
  input: { answers: Record<string, string | number>; retellText?: string | null; retellWav?: Buffer | null },
) {
  const s = await readableStory(db, slug);
  if (!s.exercises) throw new ApiError(409, "NO_EXERCISES", "Truyện này chưa có bài tập.");
  const retellText = (input.retellText ?? "").trim().slice(0, 4000) || null;
  if (!retellText && !input.retellWav) throw new ApiError(422, "VALIDATION", "Em hãy viết hoặc ghi âm phần kể lại câu chuyện.", { retell: "Viết hoặc ghi âm phần kể lại." });
  if (retellText && !input.retellWav && countWords(retellText) < Math.min(15, s.exercises.retell.minWords)) {
    throw new ApiError(422, "VALIDATION", "Bài kể lại quá ngắn.", { retell: `Bài kể lại cần ít nhất khoảng ${s.exercises.retell.minWords} từ.` });
  }
  let retellAudioPath: string | null = null;
  let retellAudioMs: number | null = null;
  if (input.retellWav) {
    const info = validateWav(input.retellWav, 1000);
    retellAudioPath = await saveEncrypted("recordings", input.retellWav);
    retellAudioMs = info.durationMs;
  }
  await openStory(db, userId, slug);
  const graded = gradeStoryExercises(s.exercises, input.answers);
  const [row] = await db
    .insert(storyExerciseAttempts)
    .values({ userId, storyId: s.id, answers: input.answers, results: graded.results, score: graded.score, maxScore: graded.maxScore, retellText, retellAudioPath, retellAudioMs })
    .returning();
  await recordActivity(db, userId, "STORIES", "story.exercise", { resourceRef: s.slug });
  // Trả kèm đáp án, lời giải, dẫn chứng SAU khi nộp
  const review = reviewMap(s.exercises);
  return { attempt: attemptDto(row), review, explanations: Object.fromEntries(Object.entries(review).map(([k, v]) => [k, v.explanation])) };
}

export async function ownRetellAudio(db: DB, userId: string, attemptId: string) {
  if (!UUID_RE.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  const [a] = await db.select().from(storyExerciseAttempts).where(and(eq(storyExerciseAttempts.id, attemptId), eq(storyExerciseAttempts.userId, userId))).limit(1);
  if (!a?.retellAudioPath) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  return readEncrypted(a.retellAudioPath);
}

/** Học sinh xóa bản ghi âm kể lại của mình (giữ phần chấm & bài viết). */
export async function deleteOwnRetellAudio(db: DB, userId: string, attemptId: string) {
  if (!UUID_RE.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  const [a] = await db.select().from(storyExerciseAttempts).where(and(eq(storyExerciseAttempts.id, attemptId), eq(storyExerciseAttempts.userId, userId))).limit(1);
  if (!a?.retellAudioPath) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  await deleteStoredFile(a.retellAudioPath);
  await db.update(storyExerciseAttempts).set({ retellAudioPath: null, retellAudioMs: null }).where(eq(storyExerciseAttempts.id, a.id));
  return { deleted: 1 };
}

// ---------------- Giáo viên ----------------

type Teacher = { id: string; fullName: string };

/** Lớp phải do chính giáo viên phụ trách (không phải → 404, không lộ thông tin). */
async function getTeacherClass(db: DB, teacherId: string, classId: string) {
  if (!UUID_RE.test(classId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy lớp.");
  const [cls] = await db.select({ id: classes.id, name: classes.name, grade: classes.grade }).from(classes).where(and(eq(classes.id, classId), eq(classes.teacherId, teacherId))).limit(1);
  if (!cls) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy lớp.");
  return cls;
}

async function classStudentIds(db: DB, classId: string) {
  const rows = await db.select({ id: classMembers.studentId }).from(classMembers).where(eq(classMembers.classId, classId));
  return rows.map((r) => r.id);
}

async function assertStudentInClass(db: DB, teacherId: string, classId: string, studentId: string) {
  if (!UUID_RE.test(studentId) || !UUID_RE.test(classId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy học sinh trong lớp.");
  // Song song: quyền với lớp + học sinh thuộc lớp (lớp được kiểm tra trước khi dùng kết quả)
  const [cls, [m]] = await Promise.all([
    getTeacherClass(db, teacherId, classId),
    db.select({ id: classMembers.studentId }).from(classMembers).where(and(eq(classMembers.classId, classId), eq(classMembers.studentId, studentId))).limit(1),
  ]);
  if (!m) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy học sinh trong lớp.");
  return cls;
}

export type ReadingStatus = "NOT_STARTED" | "OPENED" | "READING" | "FINISHED";
export const READING_STATUS_VI: Record<ReadingStatus, string> = { NOT_STARTED: "Chưa bắt đầu", OPENED: "Đã mở truyện", READING: "Đang đọc", FINISHED: "Đã đọc hết" };

type ProgressRow = typeof storyProgress.$inferSelect;
type AttemptLite = { id: string; userId: string; storyId: string; score: number; maxScore: number; results: typeof storyExerciseAttempts.$inferSelect["results"]; reviewedAt: Date | null; createdAt: Date; hasRetell: boolean; rubric: RetellRubric | null };

/**
 * Tổng hợp số liệu THẬT của 1 học sinh × 1 truyện. Không có dữ liệu → trả null/0, không suy đoán.
 * Trạng thái đọc lấy từ cả tiến độ đọc, bản ghi âm và bài tập (nộp bài tập = đã mở truyện).
 */
export function summarize(p: ProgressRow | undefined, atts: AttemptLite[], rec: { n: number; assessed: number; pronAvg: number | null } | undefined) {
  const sorted = [...atts].sort((x, y) => x.createdAt.getTime() - y.createdAt.getTime());
  const first = sorted[0];
  const latest = sorted[sorted.length - 1];
  const read = p?.sentencesRead.length ?? 0;
  const total = p?.totalSentences ?? 0;
  const status: ReadingStatus = p?.completedAt ? "FINISHED" : read > 0 ? "READING" : p || atts.length || rec?.n ? "OPENED" : "NOT_STARTED";
  const pct = (x: { score: number; maxScore: number }) => (x.maxScore ? Math.round((x.score / x.maxScore) * 100) : 0);
  const best = sorted.length ? sorted.reduce((m, x) => (pct(x) > pct(m) ? x : m)) : null;
  const latestSec = latest ? sectionScores(latest.results) : null;
  return {
    status,
    statusVi: READING_STATUS_VI[status],
    read,
    total,
    readPct: total ? Math.round((read / total) * 100) : 0,
    secondsSpent: p?.secondsSpent ?? 0,
    openedAt: p?.openedAt ?? (first ? first.createdAt : null),
    completed: Boolean(p?.completedAt) && atts.length > 0,
    attempts: atts.length,
    latest: latest
      ? { id: latest.id, score: latest.score, maxScore: latest.maxScore, pct: pct(latest), comprehension: latestSec!.comprehension, vocabulary: latestSec!.vocabulary, hasRetell: latest.hasRetell, reviewed: Boolean(latest.reviewedAt), rubricTotal: rubricTotal(latest.rubric), at: latest.createdAt }
      : null,
    best: best ? { score: best.score, maxScore: best.maxScore, pct: pct(best) } : null,
    /** Tiến bộ: % lần gần nhất − % lần đầu (chỉ khi có ≥ 2 lần làm). */
    improvement: sorted.length >= 2 ? pct(latest) - pct(first) : null,
    recordings: rec?.n ?? 0,
    pronunciation: rec && rec.assessed ? { avg: rec.pronAvg, assessed: rec.assessed } : null,
  };
}

/** Bảng kết quả đọc truyện của cả lớp – số liệu thực tế từ CSDL. */
export async function classStoryReport(db: DB, teacherId: string, classId: string) {
  const [cls, ids, storyList] = await Promise.all([
    getTeacherClass(db, teacherId, classId),
    UUID_RE.test(classId) ? classStudentIds(db, classId) : Promise.resolve([] as string[]),
    db
      .select({ id: stories.id, slug: stories.slug, title: stories.title, readingLevel: stories.readingLevel, imageKey: stories.imageKey, hasExercises: sql<boolean>`${stories.exercises} is not null` })
      .from(stories)
      .where(eq(stories.status, "PUBLISHED"))
      .orderBy(asc(stories.readingLevel), asc(stories.title)),
  ]);
  if (!ids.length) return { cls, stories: storyList.map((s) => ({ ...s, completionRate: 0, avgLatestPct: null as number | null })), students: [] };
  const [studentRows, prog, recs, atts] = await Promise.all([
    db.select({ id: users.id, fullName: users.fullName }).from(users).where(inArray(users.id, ids)).orderBy(asc(users.fullName)),
    db.select().from(storyProgress).where(inArray(storyProgress.userId, ids)),
    db
      .select({
        userId: storyRecordings.userId,
        storyId: storyRecordings.storyId,
        n: count(),
        assessed: sql<number>`count(*) filter (where ${storyRecordings.status} = 'ASSESSED')`.mapWith(Number),
        pronAvg: sql<number | null>`round(avg((${storyRecordings.assessment}->'overall'->>'pron')::numeric) filter (where ${storyRecordings.status} = 'ASSESSED'))`.mapWith((v) => (v === null ? null : Number(v))),
      })
      .from(storyRecordings)
      .where(inArray(storyRecordings.userId, ids))
      .groupBy(storyRecordings.userId, storyRecordings.storyId),
    db
      .select({
        id: storyExerciseAttempts.id, userId: storyExerciseAttempts.userId, storyId: storyExerciseAttempts.storyId, score: storyExerciseAttempts.score,
        maxScore: storyExerciseAttempts.maxScore, results: storyExerciseAttempts.results, reviewedAt: storyExerciseAttempts.reviewedAt, createdAt: storyExerciseAttempts.createdAt,
        rubric: storyExerciseAttempts.teacherRubric,
        hasRetell: sql<boolean>`(${storyExerciseAttempts.retellText} is not null or ${storyExerciseAttempts.retellAudioPath} is not null)`,
      })
      .from(storyExerciseAttempts)
      .where(inArray(storyExerciseAttempts.userId, ids)),
  ]);
  const students = studentRows.map((st) => ({
    ...st,
    stories: Object.fromEntries(
      storyList.map((s) => [
        s.id,
        summarize(
          prog.find((x) => x.userId === st.id && x.storyId === s.id),
          atts.filter((x) => x.userId === st.id && x.storyId === s.id),
          recs.find((x) => x.userId === st.id && x.storyId === s.id),
        ),
      ]),
    ),
  }));
  const storiesOut = storyList.map((s) => {
    const cells = students.map((st) => st.stories[s.id]);
    const withLatest = cells.filter((c) => c.latest);
    return {
      ...s,
      completionRate: Math.round((cells.filter((c) => c.completed).length / students.length) * 100),
      avgLatestPct: withLatest.length ? Math.round(withLatest.reduce((n, c) => n + c.latest!.pct, 0) / withLatest.length) : null,
    };
  });
  return { cls, stories: storiesOut, students };
}

/** Chi tiết một học sinh với một truyện: bản ghi đọc, các lượt bài tập (kể cả đáp án đúng/sai), nhận xét. */
export async function studentStoryDetail(db: DB, teacherId: string, classId: string, studentId: string, slug: string) {
  const [cls, [s]] = await Promise.all([assertStudentInClass(db, teacherId, classId, studentId), db.select().from(stories).where(eq(stories.slug, slug)).limit(1)]);
  if (!s) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện.");
  const [[student], recs, atts, [prog]] = await Promise.all([
    db.select({ id: users.id, fullName: users.fullName }).from(users).where(eq(users.id, studentId)).limit(1),
    db.select().from(storyRecordings).where(and(eq(storyRecordings.userId, studentId), eq(storyRecordings.storyId, s.id))).orderBy(asc(storyRecordings.sentenceIndex), desc(storyRecordings.createdAt)),
    db
      .select({ a: storyExerciseAttempts, reviewer: users.fullName })
      .from(storyExerciseAttempts)
      .leftJoin(users, eq(users.id, storyExerciseAttempts.reviewedBy))
      .where(and(eq(storyExerciseAttempts.userId, studentId), eq(storyExerciseAttempts.storyId, s.id)))
      .orderBy(desc(storyExerciseAttempts.createdAt)),
    db.select().from(storyProgress).where(and(eq(storyProgress.userId, studentId), eq(storyProgress.storyId, s.id))),
  ]);
  const assessed = recs.filter((r) => r.status === "ASSESSED" && r.assessment);
  const summary = summarize(
    prog,
    atts.map((r) => ({ id: r.a.id, userId: r.a.userId, storyId: r.a.storyId, score: r.a.score, maxScore: r.a.maxScore, results: r.a.results, reviewedAt: r.a.reviewedAt, createdAt: r.a.createdAt, rubric: r.a.teacherRubric, hasRetell: Boolean(r.a.retellText || r.a.retellAudioPath) })),
    { n: recs.length, assessed: assessed.length, pronAvg: assessed.length ? Math.round(assessed.reduce((n, r) => n + r.assessment!.overall.pron, 0) / assessed.length) : null },
  );
  return {
    cls: { id: cls.id, name: cls.name },
    student,
    story: { id: s.id, slug: s.slug, title: s.title, imageKey: s.imageKey, exercises: s.exercises },
    summary,
    progress: prog ? { read: prog.sentencesRead.length, total: prog.totalSentences, completed: Boolean(prog.completedAt) } : null,
    recordings: recs.map((r) => ({ id: r.id, sentenceIndex: r.sentenceIndex, wordIndex: r.wordIndex, targetText: r.targetText, accent: r.accent, durationMs: r.durationMs, status: r.status, assessment: r.assessment, createdAt: r.createdAt })),
    attempts: atts.map((r) => attemptDto(r.a, r.reviewer)),
  };
}

/** Giáo viên nghe bản ghi đọc truyện / kể lại của học sinh trong lớp mình (có ghi nhật ký). */
export async function teacherRecordingAudio(db: DB, teacher: Teacher, classId: string, kind: "reading" | "retell", id: string, ip?: string | null) {
  if (!UUID_RE.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  let owner: string | undefined;
  let path: string | null | undefined;
  if (kind === "reading") {
    const [r] = await db.select({ userId: storyRecordings.userId, filePath: storyRecordings.filePath }).from(storyRecordings).where(eq(storyRecordings.id, id)).limit(1);
    owner = r?.userId;
    path = r?.filePath;
  } else {
    const [a] = await db.select({ userId: storyExerciseAttempts.userId, filePath: storyExerciseAttempts.retellAudioPath }).from(storyExerciseAttempts).where(eq(storyExerciseAttempts.id, id)).limit(1);
    owner = a?.userId;
    path = a?.filePath;
  }
  if (!owner || !path) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  await assertStudentInClass(db, teacher.id, classId, owner);
  await audit(db, { actorId: teacher.id, action: "recording.teacher_listen", subject: `${kind}:${id}`, meta: { studentId: owner, classId }, ip });
  return readEncrypted(path);
}

/** Giáo viên nhận xét & đánh giá (1–5 sao) lượt bài tập truyện của học sinh trong lớp mình. */
export async function reviewStoryAttempt(db: DB, teacher: Teacher, classId: string, attemptId: string, input: { rubric: RetellRubric; comment?: string | null }) {
  if (!UUID_RE.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  const [a] = await db.select().from(storyExerciseAttempts).where(eq(storyExerciseAttempts.id, attemptId)).limit(1);
  if (!a) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  await assertStudentInClass(db, teacher.id, classId, a.userId);
  const [row] = await db
    .update(storyExerciseAttempts)
    .set({
      teacherRubric: input.rubric,
      // Quy đổi tổng rubric (4–16) sang 1–5 sao để hiển thị gọn
      teacherRating: Math.max(1, Math.round((rubricTotal(input.rubric)! / 16) * 5)),
      teacherComment: input.comment?.trim() || null,
      reviewedBy: teacher.id,
      reviewedAt: new Date(),
    })
    .where(eq(storyExerciseAttempts.id, a.id))
    .returning();
  await audit(db, { actorId: teacher.id, action: a.reviewedAt ? "story.review_update" : "story.review", subject: a.id, meta: { studentId: a.userId, rubric: input.rubric, previous: a.teacherRubric } });
  return attemptDto(row, teacher.fullName);
}

/** Xuất Excel kết quả đọc truyện của lớp (kèm rubric & nhận xét của lần gần nhất). */
export async function exportClassStoryReport(db: DB, teacher: Teacher, classId: string) {
  const r = await classStoryReport(db, teacher.id, classId);
  const ids = r.students.map((s) => s.id);
  // Nhận xét: lấy lần được nhận xét gần nhất của mỗi học sinh × truyện
  const reviewed = ids.length
    ? await db
        .select({ studentId: storyExerciseAttempts.userId, storyId: storyExerciseAttempts.storyId, comment: storyExerciseAttempts.teacherComment, rubric: storyExerciseAttempts.teacherRubric, at: storyExerciseAttempts.reviewedAt })
        .from(storyExerciseAttempts)
        .where(and(inArray(storyExerciseAttempts.userId, ids), sql`${storyExerciseAttempts.reviewedAt} is not null`))
        .orderBy(desc(storyExerciseAttempts.reviewedAt))
    : [];
  const latestReviewed = reviewed.filter((x, i) => reviewed.findIndex((y) => y.studentId === x.studentId && y.storyId === x.storyId) === i);
  const { storyReportWorkbook } = await import("./story-report-export");
  const buffer = await storyReportWorkbook(r, latestReviewed, teacher.fullName);
  await audit(db, { actorId: teacher.id, action: "report.export_stories", subject: classId, meta: { students: r.students.length } });
  return { buffer, className: r.cls.name };
}
