/**
 * Bài học do giáo viên soạn (v0.9.0).
 * - Giáo viên chỉ thấy/sửa bài của mình (bài người khác → 404).
 * - Học sinh chỉ làm được bài ĐÃ XUẤT BẢN của giáo viên đang dạy một lớp em tham gia.
 * - Đáp án không rời máy chủ trước khi nộp; chấm ở máy chủ; tự luận do giáo viên chấm.
 */
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import type { DB } from "../db/client";
import { classes, classMembers, lessonAttempts, lessons, users } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { recordActivity } from "./activity.service";
import {
  LESSON_SKILLS,
  allIds,
  finalScore,
  gradeLesson,
  lessonContentSchema,
  publicItems,
  publishProblems,
  submissionProblems,
  type Answers,
  type LessonContent,
  type LessonSkill,
} from "@/lib/lessons";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const notFound = () => new ApiError(404, "NOT_FOUND", "Không tìm thấy bài học.");

/** Ảnh minh họa được phép chọn cho bài học (khóa trong stitch-assets.json). */
export const LESSON_IMAGE_KEYS = [
  "topic-school-life",
  "topic-technology",
  "topic-environment",
  "module-hsg",
  "module-speaking",
  "module-stories",
  "module-dictionary",
  "ipa-wave",
  "hero-explorers",
] as const;
export const DEFAULT_IMAGE: Record<LessonSkill, (typeof LESSON_IMAGE_KEYS)[number]> = {
  VOCABULARY: "module-dictionary",
  GRAMMAR: "module-hsg",
  READING: "module-stories",
  WRITING: "topic-school-life",
  LISTENING: "ipa-wave",
  SPEAKING: "module-speaking",
};

export const lessonMetaSchema = z.object({
  title: z.string().trim().min(3, "Nhập tên bài học (ít nhất 3 ký tự)").max(160),
  description: z.string().trim().max(1000).optional().nullable(),
  grade: z.number().int().min(6).max(9).nullable().optional(),
  cefr: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]).nullable().optional(),
  skill: z.enum(LESSON_SKILLS),
  imageKey: z.enum(LESSON_IMAGE_KEYS).nullable().optional(),
});
export const lessonUpdateSchema = lessonMetaSchema.extend({
  content: lessonContentSchema,
  /** Phiên bản giáo viên đang sửa – chống ghi đè khi mở 2 tab. */
  version: z.number().int().min(1),
});

/** JSON có khóa sắp xếp – so sánh nội dung bất kể thứ tự khóa (jsonb tự sắp lại khóa). */
function canonical(v: unknown): string {
  return JSON.stringify(v, (_k, val) =>
    val && typeof val === "object" && !Array.isArray(val) ? Object.fromEntries(Object.entries(val).sort(([a], [b]) => (a < b ? -1 : 1))) : val,
  );
}

function assertId(id: string) {
  if (!UUID_RE.test(id)) throw notFound();
}

async function ownLesson(db: DB, teacherId: string, id: string) {
  assertId(id);
  const [l] = await db.select().from(lessons).where(and(eq(lessons.id, id), eq(lessons.createdBy, teacherId))).limit(1);
  if (!l) throw notFound();
  return l;
}

// ---------- Giáo viên ----------

export async function listTeacherLessons(db: DB, teacherId: string) {
  const rows = await db
    .select({
      id: lessons.id,
      title: lessons.title,
      grade: lessons.grade,
      cefr: lessons.cefr,
      skill: lessons.skill,
      imageKey: lessons.imageKey,
      status: lessons.status,
      version: lessons.version,
      itemCount: sql<number>`jsonb_array_length(${lessons.content}->'items')`.mapWith(Number),
      attemptCount: sql<number>`(select count(*) from ${lessonAttempts} a where a.lesson_id = ${lessons.id})`.mapWith(Number),
      pendingCount: sql<number>`(select count(*) from ${lessonAttempts} a where a.lesson_id = ${lessons.id} and a.essay_pending)`.mapWith(Number),
      updatedAt: lessons.updatedAt,
    })
    .from(lessons)
    .where(and(eq(lessons.createdBy, teacherId), sql`${lessons.status} <> 'ARCHIVED'`))
    .orderBy(desc(lessons.updatedAt));
  return rows;
}

export async function createLesson(db: DB, teacherId: string, input: z.infer<typeof lessonMetaSchema>) {
  const m = lessonMetaSchema.parse(input);
  const [row] = await db
    .insert(lessons)
    .values({
      title: m.title,
      description: m.description || null,
      grade: m.grade ?? null,
      cefr: m.cefr ?? null,
      skill: m.skill,
      imageKey: m.imageKey ?? DEFAULT_IMAGE[m.skill],
      createdBy: teacherId,
    })
    .returning({ id: lessons.id });
  await audit(db, { actorId: teacherId, action: "lesson.create", subject: row.id, meta: { title: m.title } });
  return { id: row.id };
}

export async function getTeacherLesson(db: DB, teacherId: string, id: string) {
  const l = await ownLesson(db, teacherId, id);
  return { ...l, content: lessonContentSchema.parse(l.content) };
}

/** Lưu thông tin + nội dung. Nội dung đổi → version + 1 (lượt làm cũ vẫn giữ kết quả lúc chấm). */
export async function updateLesson(db: DB, teacherId: string, id: string, input: z.infer<typeof lessonUpdateSchema>) {
  const data = lessonUpdateSchema.parse(input);
  return db.transaction(async (tx) => {
    assertId(id);
    const [cur] = await tx
      .select()
      .from(lessons)
      .where(and(eq(lessons.id, id), eq(lessons.createdBy, teacherId)))
      .for("update")
      .limit(1);
    if (!cur) throw notFound();
    if (cur.status === "ARCHIVED") throw new ApiError(409, "ARCHIVED", "Bài học đã lưu trữ, không sửa được.");
    if (cur.version !== data.version)
      throw new ApiError(409, "VERSION_CONFLICT", "Bài học vừa được sửa ở nơi khác. Hãy tải lại trang để xem bản mới nhất trước khi lưu.");
    const contentChanged = canonical(lessonContentSchema.parse(cur.content)) !== canonical(data.content);
    if (cur.status === "PUBLISHED") {
      const problems = publishProblems(data.content);
      if (problems.length) throw new ApiError(422, "VALIDATION", problems[0]);
    }
    const version = contentChanged ? cur.version + 1 : cur.version;
    await tx
      .update(lessons)
      .set({
        title: data.title,
        description: data.description || null,
        grade: data.grade ?? null,
        cefr: data.cefr ?? null,
        skill: data.skill,
        imageKey: data.imageKey ?? cur.imageKey,
        content: data.content,
        version,
        updatedAt: new Date(),
      })
      .where(eq(lessons.id, id));
    await audit(tx as unknown as DB, { actorId: teacherId, action: "lesson.update", subject: id, meta: { version, items: data.content.items.length, contentChanged } });
    return { version };
  });
}

export async function setLessonStatus(db: DB, teacherId: string, id: string, status: "DRAFT" | "PUBLISHED" | "ARCHIVED") {
  const l = await ownLesson(db, teacherId, id);
  if (status === "PUBLISHED") {
    const problems = publishProblems(lessonContentSchema.parse(l.content));
    if (problems.length) throw new ApiError(422, "VALIDATION", problems[0]);
  }
  await db
    .update(lessons)
    .set({ status, publishedAt: status === "PUBLISHED" ? (l.publishedAt ?? new Date()) : l.publishedAt, updatedAt: new Date() })
    .where(eq(lessons.id, id));
  await audit(db, { actorId: teacherId, action: `lesson.${status.toLowerCase()}`, subject: id });
  return { status };
}

/** Học sinh trong các lớp của giáo viên (để giới hạn bài làm giáo viên được xem). */
async function teacherStudentIds(db: DB, teacherId: string): Promise<string[]> {
  const rows = await db
    .selectDistinct({ id: classMembers.studentId })
    .from(classMembers)
    .innerJoin(classes, eq(classes.id, classMembers.classId))
    .where(eq(classes.teacherId, teacherId));
  return rows.map((r) => r.id);
}

/** Các lượt làm bài của học sinh lớp mình (mới nhất trước). */
export async function listLessonAttemptsForTeacher(db: DB, teacherId: string, lessonId: string) {
  const l = await ownLesson(db, teacherId, lessonId);
  const ids = await teacherStudentIds(db, teacherId);
  if (!ids.length) return { lesson: { id: l.id, title: l.title }, attempts: [] };
  const rows = await db
    .select({ a: lessonAttempts, name: users.fullName })
    .from(lessonAttempts)
    .innerJoin(users, eq(users.id, lessonAttempts.userId))
    .where(and(eq(lessonAttempts.lessonId, lessonId), inArray(lessonAttempts.userId, ids)))
    .orderBy(desc(lessonAttempts.createdAt))
    .limit(500);
  return {
    lesson: { id: l.id, title: l.title },
    attempts: rows.map(({ a, name }) => ({
      id: a.id,
      studentId: a.userId,
      studentName: name,
      score: a.score,
      maxScore: a.maxScore,
      essayPending: a.essayPending,
      essayPoints: a.essayPoints,
      essayMax: a.results.filter((r) => r.kind === "ESSAY").reduce((n, r) => n + r.maxPoints, 0),
      total: finalScore(a.score, a.essayPoints),
      teacherComment: a.teacherComment,
      reviewedAt: a.reviewedAt,
      lessonVersion: a.lessonVersion,
      durationSeconds: a.durationSeconds,
      createdAt: a.createdAt,
      results: a.results,
    })),
  };
}

export const gradeLessonSchema = z.object({
  essayPoints: z.number().int().min(0).max(100).nullable(),
  comment: z.string().trim().max(2000).optional().nullable(),
});

/** Giáo viên chấm tự luận / nhận xét một lượt làm (chỉ bài của mình, học sinh lớp mình). */
export async function gradeLessonAttempt(db: DB, teacherId: string, attemptId: string, input: z.infer<typeof gradeLessonSchema>) {
  const g = gradeLessonSchema.parse(input);
  if (!UUID_RE.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  const [row] = await db
    .select({ a: lessonAttempts, owner: lessons.createdBy })
    .from(lessonAttempts)
    .innerJoin(lessons, eq(lessons.id, lessonAttempts.lessonId))
    .where(eq(lessonAttempts.id, attemptId))
    .limit(1);
  const ids = row ? await teacherStudentIds(db, teacherId) : [];
  if (!row || row.owner !== teacherId || !ids.includes(row.a.userId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  const essayMax = row.a.results.filter((r) => r.kind === "ESSAY").reduce((n, r) => n + r.maxPoints, 0);
  if (g.essayPoints !== null && essayMax === 0) throw new ApiError(422, "VALIDATION", "Bài này không có phần tự luận để chấm.");
  if (g.essayPoints !== null && g.essayPoints > essayMax) throw new ApiError(422, "VALIDATION", `Điểm tự luận tối đa là ${essayMax}.`, { essayPoints: `Tối đa ${essayMax}` });
  await db
    .update(lessonAttempts)
    .set({
      essayPoints: g.essayPoints,
      essayPending: essayMax > 0 && g.essayPoints === null && row.a.results.some((r) => r.kind === "ESSAY" && r.given !== null),
      teacherComment: g.comment || null,
      reviewedBy: teacherId,
      reviewedAt: new Date(),
    })
    .where(eq(lessonAttempts.id, attemptId));
  await audit(db, { actorId: teacherId, action: "lesson.grade", subject: attemptId, meta: { essayPoints: g.essayPoints } });
  return { ok: true };
}

/** Bài học xuất bản của giáo viên lớp mình – dùng cho ô "Giao bài". */
export async function lessonOptionsForTeacher(db: DB, teacherId: string) {
  return db
    .select({ value: lessons.id, label: lessons.title })
    .from(lessons)
    .where(and(eq(lessons.createdBy, teacherId), eq(lessons.status, "PUBLISHED")))
    .orderBy(asc(lessons.title));
}

// ---------- Học sinh ----------

/** Giáo viên đang dạy học sinh (qua lớp). */
async function teachersOf(db: DB, studentId: string): Promise<string[]> {
  const rows = await db
    .selectDistinct({ id: classes.teacherId })
    .from(classMembers)
    .innerJoin(classes, eq(classes.id, classMembers.classId))
    .where(eq(classMembers.studentId, studentId));
  return rows.map((r) => r.id);
}

export async function listStudentLessons(db: DB, studentId: string) {
  const teacherIds = await teachersOf(db, studentId);
  if (!teacherIds.length) return [];
  const rows = await db
    .select({
      id: lessons.id,
      title: lessons.title,
      description: lessons.description,
      grade: lessons.grade,
      cefr: lessons.cefr,
      skill: lessons.skill,
      imageKey: lessons.imageKey,
      teacherName: users.fullName,
      itemCount: sql<number>`jsonb_array_length(${lessons.content}->'items')`.mapWith(Number),
      publishedAt: lessons.publishedAt,
    })
    .from(lessons)
    .innerJoin(users, eq(users.id, lessons.createdBy))
    .where(and(eq(lessons.status, "PUBLISHED"), inArray(lessons.createdBy, teacherIds)))
    .orderBy(desc(lessons.publishedAt));
  if (!rows.length) return [];
  const stats = await db
    .select({
      lessonId: lessonAttempts.lessonId,
      attempts: sql<number>`count(*)`.mapWith(Number),
      best: sql<number>`max((${lessonAttempts.score} + coalesce(${lessonAttempts.essayPoints}, 0))::float / nullif(${lessonAttempts.maxScore}, 0))`.mapWith(Number),
      pending: sql<boolean>`bool_or(${lessonAttempts.essayPending})`,
    })
    .from(lessonAttempts)
    .where(and(eq(lessonAttempts.userId, studentId), inArray(lessonAttempts.lessonId, rows.map((r) => r.id))))
    .groupBy(lessonAttempts.lessonId);
  const byId = new Map(stats.map((s) => [s.lessonId, s]));
  return rows.map((r) => {
    const s = byId.get(r.id);
    return { ...r, attempts: s?.attempts ?? 0, bestPercent: s && s.best !== null ? Math.round(s.best * 100) : null, essayPending: Boolean(s?.pending) };
  });
}

async function readableLesson(db: DB, studentId: string, id: string) {
  assertId(id);
  const [l] = await db.select().from(lessons).where(and(eq(lessons.id, id), eq(lessons.status, "PUBLISHED"))).limit(1);
  if (!l) throw notFound();
  const teacherIds = await teachersOf(db, studentId);
  if (!teacherIds.includes(l.createdBy)) throw notFound();
  return { ...l, content: lessonContentSchema.parse(l.content) };
}

function attemptForStudent(a: typeof lessonAttempts.$inferSelect) {
  return {
    id: a.id,
    score: a.score,
    maxScore: a.maxScore,
    essayPending: a.essayPending,
    essayPoints: a.essayPoints,
    total: finalScore(a.score, a.essayPoints),
    teacherComment: a.teacherComment,
    reviewedAt: a.reviewedAt,
    createdAt: a.createdAt,
    lessonVersion: a.lessonVersion,
    /** Đáp án + lời giải: chỉ có sau khi đã nộp (lưu kèm lượt làm). */
    results: a.results,
  };
}

/** Bài học cho học sinh: câu hỏi KHÔNG có đáp án + các lượt đã làm của em (có đáp án của lượt đó). */
export async function getLessonForStudent(db: DB, studentId: string, id: string) {
  const l = await readableLesson(db, studentId, id);
  const [teacher] = await db.select({ name: users.fullName }).from(users).where(eq(users.id, l.createdBy)).limit(1);
  const attempts = await db
    .select()
    .from(lessonAttempts)
    .where(and(eq(lessonAttempts.userId, studentId), eq(lessonAttempts.lessonId, id)))
    .orderBy(desc(lessonAttempts.createdAt))
    .limit(20);
  return {
    lesson: {
      id: l.id,
      title: l.title,
      description: l.description,
      grade: l.grade,
      cefr: l.cefr,
      skill: l.skill as LessonSkill,
      imageKey: l.imageKey,
      version: l.version,
      teacherName: teacher?.name ?? "",
      items: publicItems(l.content, `${l.id}:${l.version}`),
    },
    attempts: attempts.map(attemptForStudent),
  };
}

export const submitLessonSchema = z.object({
  answers: z.record(z.string(), z.unknown()),
  version: z.number().int().min(1),
  durationSeconds: z.number().int().min(0).max(6 * 3600).optional(),
});

export async function submitLesson(db: DB, studentId: string, id: string, input: { answers: Answers; version: number; durationSeconds?: number }) {
  const l = await readableLesson(db, studentId, id);
  if (input.version !== l.version)
    throw new ApiError(409, "LESSON_CHANGED", "Thầy cô vừa cập nhật bài học. Em tải lại trang để làm bản mới nhất nhé (bài đang làm chưa được lưu).");
  const known = new Set(allIds(l.content));
  const answers = Object.fromEntries(Object.entries(input.answers).filter(([k]) => known.has(k))) as Answers;
  const problems = submissionProblems(l.content, answers);
  if (Object.keys(problems).length) throw new ApiError(422, "VALIDATION", Object.values(problems)[0], problems);
  const graded = gradeLesson(l.content, answers, l.skill as LessonSkill);
  const [row] = await db
    .insert(lessonAttempts)
    .values({
      lessonId: l.id,
      userId: studentId,
      lessonVersion: l.version,
      answers,
      results: graded.results,
      score: graded.score,
      maxScore: graded.maxScore,
      essayPending: graded.essayPending,
      durationSeconds: input.durationSeconds ?? 0,
    })
    .returning();
  await recordActivity(db, studentId, "LESSONS", "lesson.submit", { resourceRef: l.id, durationSeconds: input.durationSeconds ?? 0 });
  return attemptForStudent(row);
}

/** Dùng cho trang giáo viên xem trước: bài như học sinh thấy (không đáp án). */
export function previewItems(lesson: { id: string; version: number; content: LessonContent }) {
  return publicItems(lesson.content, `${lesson.id}:${lesson.version}`);
}
