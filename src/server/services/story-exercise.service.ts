import { and, asc, count, desc, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { classMembers, stories, storyExerciseAttempts, storyProgress, storyRecordings, users } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { recordActivity } from "./activity.service";
import { classes } from "../db/schema";
import { readEncrypted, saveEncrypted, deleteStoredFile } from "../storage";
import { validateWav } from "./pronunciation-core";
import { countWords, gradeStoryExercises, publicExercises } from "@/lib/story-exercises";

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
    teacherComment: a.teacherComment, reviewedAt: a.reviewedAt, reviewerName: reviewer ?? null, createdAt: a.createdAt,
  };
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
  return { exercises: publicExercises(s.exercises), attempts: rows.map((r) => attemptDto(r.a, r.reviewer)) };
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
  const graded = gradeStoryExercises(s.exercises, input.answers);
  const [row] = await db
    .insert(storyExerciseAttempts)
    .values({ userId, storyId: s.id, answers: input.answers, results: graded.results, score: graded.score, maxScore: graded.maxScore, retellText, retellAudioPath, retellAudioMs })
    .returning();
  await recordActivity(db, userId, "STORIES", "story.exercise", { resourceRef: s.slug });
  // Trả kèm đáp án & giải thích SAU khi nộp
  const all = [...s.exercises.comprehension, ...s.exercises.vocabulary];
  return {
    attempt: attemptDto(row),
    explanations: Object.fromEntries(all.map((i) => [i.id, i.explanationVi])),
  };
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
  const cls = await getTeacherClass(db, teacherId, classId);
  if (!UUID_RE.test(studentId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy học sinh trong lớp.");
  const [m] = await db.select({ id: classMembers.studentId }).from(classMembers).where(and(eq(classMembers.classId, cls.id), eq(classMembers.studentId, studentId))).limit(1);
  if (!m) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy học sinh trong lớp.");
  return cls;
}

/** Bảng kết quả đọc truyện của cả lớp: tiến độ, số bản ghi, điểm bài tập gần nhất, trạng thái nhận xét. */
export async function classStoryReport(db: DB, teacherId: string, classId: string) {
  const cls = await getTeacherClass(db, teacherId, classId);
  const ids = await classStudentIds(db, cls.id);
  const storyList = await db
    .select({ id: stories.id, slug: stories.slug, title: stories.title, readingLevel: stories.readingLevel, hasExercises: sql<boolean>`${stories.exercises} is not null` })
    .from(stories)
    .where(eq(stories.status, "PUBLISHED"))
    .orderBy(asc(stories.readingLevel), asc(stories.title));
  if (!ids.length) return { cls, stories: storyList, students: [] };
  const [studentRows, prog, recs, atts] = await Promise.all([
    db.select({ id: users.id, fullName: users.fullName }).from(users).where(inArray(users.id, ids)).orderBy(asc(users.fullName)),
    db.select().from(storyProgress).where(inArray(storyProgress.userId, ids)),
    db
      .select({ userId: storyRecordings.userId, storyId: storyRecordings.storyId, n: count() })
      .from(storyRecordings)
      .where(inArray(storyRecordings.userId, ids))
      .groupBy(storyRecordings.userId, storyRecordings.storyId),
    db
      .select({ id: storyExerciseAttempts.id, userId: storyExerciseAttempts.userId, storyId: storyExerciseAttempts.storyId, score: storyExerciseAttempts.score, maxScore: storyExerciseAttempts.maxScore, reviewedAt: storyExerciseAttempts.reviewedAt, createdAt: storyExerciseAttempts.createdAt, hasRetell: sql<boolean>`(${storyExerciseAttempts.retellText} is not null or ${storyExerciseAttempts.retellAudioPath} is not null)` })
      .from(storyExerciseAttempts)
      .where(inArray(storyExerciseAttempts.userId, ids))
      .orderBy(desc(storyExerciseAttempts.createdAt)),
  ]);
  const students = studentRows.map((st) => ({
    ...st,
    stories: Object.fromEntries(
      storyList.map((s) => {
        const p = prog.find((x) => x.userId === st.id && x.storyId === s.id);
        const latest = atts.find((x) => x.userId === st.id && x.storyId === s.id);
        return [
          s.id,
          {
            read: p?.sentencesRead.length ?? 0,
            total: p?.totalSentences ?? 0,
            completed: Boolean(p?.completedAt),
            recordings: Number(recs.find((x) => x.userId === st.id && x.storyId === s.id)?.n ?? 0),
            attempts: atts.filter((x) => x.userId === st.id && x.storyId === s.id).length,
            latest: latest ? { id: latest.id, score: latest.score, maxScore: latest.maxScore, hasRetell: latest.hasRetell, reviewed: Boolean(latest.reviewedAt) } : null,
          },
        ];
      }),
    ),
  }));
  return { cls, stories: storyList, students };
}

/** Chi tiết một học sinh với một truyện: bản ghi đọc, các lượt bài tập (kể cả đáp án đúng/sai), nhận xét. */
export async function studentStoryDetail(db: DB, teacherId: string, classId: string, studentId: string, slug: string) {
  const cls = await assertStudentInClass(db, teacherId, classId, studentId);
  const [s] = await db.select().from(stories).where(eq(stories.slug, slug)).limit(1);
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
  return {
    cls: { id: cls.id, name: cls.name },
    student,
    story: { id: s.id, slug: s.slug, title: s.title, exercises: s.exercises },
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
export async function reviewStoryAttempt(db: DB, teacher: Teacher, classId: string, attemptId: string, input: { rating: number; comment?: string | null }) {
  if (!UUID_RE.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  const [a] = await db.select().from(storyExerciseAttempts).where(eq(storyExerciseAttempts.id, attemptId)).limit(1);
  if (!a) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  await assertStudentInClass(db, teacher.id, classId, a.userId);
  const [row] = await db
    .update(storyExerciseAttempts)
    .set({ teacherRating: input.rating, teacherComment: input.comment?.trim() || null, reviewedBy: teacher.id, reviewedAt: new Date() })
    .where(eq(storyExerciseAttempts.id, a.id))
    .returning();
  await audit(db, { actorId: teacher.id, action: "story.review", subject: a.id, meta: { studentId: a.userId, rating: input.rating } });
  return attemptDto(row, teacher.fullName);
}
