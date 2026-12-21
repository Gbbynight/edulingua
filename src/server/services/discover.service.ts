/**
 * DISCOVER LANG SON – Khám phá Xứ Lạng (v0.11.0).
 * Bài học = truyện (Kho truyện) + thông tin địa phương (local_lessons) + bài nói "Em là hướng dẫn viên" (tour_guide_talks).
 * Mọi số liệu (hoàn thành, dấu hộ chiếu, từ đã lưu, điểm rubric) lấy từ CSDL – không có số liệu giả.
 */
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { classes, classMembers, dictionaryEntries, localLessons, notebookEntries, stories, tourGuideTalks, users } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { recordActivity } from "./activity.service";
import { studentCompletions } from "./story.service";
import { validateWav } from "./pronunciation-core";
import { decrypt, deleteStoredFile, encrypt, readEncrypted, readStoredFile, recordingKey, saveEncrypted, saveFile, storage } from "../storage";
import { createHash } from "node:crypto";
import { TALK_CHUNK_BYTES, TALK_MAX_PARTS } from "@/lib/chunked-upload";
import { buildPassport, GUIDE_LEVELS, localLessonMetaSchema, rubricSchema, rubricTotal, type GuideLevel, type LocalLessonMeta, type Rubric } from "@/lib/discover";
import type { Role } from "@/lib/rbac";
import { z } from "zod";

type Actor = { id: string; role: Role };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const TALK_MAX_MS = 180_000;
export const TALK_MIN_MS = 5_000;

async function lessonRows(db: DB) {
  return db
    .select({
      storyId: stories.id, slug: stories.slug, title: stories.title, titleVi: stories.titleVi, cefrRange: stories.cefrRange, readingLevel: stories.readingLevel,
      summaryVi: stories.summaryVi, status: stories.status, hasBody: sql<boolean>`${stories.body} is not null`, hasAudio: sql<boolean>`${stories.audioPath} is not null`,
      meta: localLessons.meta, position: localLessons.position, origin: localLessons.origin, hasCover: sql<boolean>`${localLessons.coverPath} is not null`,
      coverCredit: localLessons.coverCredit, sourcesReviewedAt: localLessons.sourcesReviewedAt, localId: localLessons.id,
    })
    .from(localLessons)
    .innerJoin(stories, eq(stories.id, localLessons.storyId))
    .orderBy(asc(localLessons.position), asc(stories.title));
}

/** Học sinh: chỉ bài đã xuất bản và có nội dung. Giáo viên/Quản trị: tất cả (kèm trạng thái). */
export async function listDiscover(db: DB, user: Actor) {
  const rows = (await lessonRows(db)).filter((r) => user.role !== "STUDENT" || (r.status === "PUBLISHED" && r.hasBody));
  if (user.role !== "STUDENT") return { lessons: rows.map((r) => ({ ...r, completed: false })), passport: null };
  const completions = await studentCompletions(db, user.id);
  const completedSlugs = new Set(rows.filter((r) => completions.get(r.storyId)?.completion.completed).map((r) => r.slug));
  const passport = await passportFor(db, user.id, rows, completedSlugs);
  return { lessons: rows.map((r) => ({ ...r, completed: completedSlugs.has(r.slug) })), passport };
}

async function passportFor(db: DB, userId: string, rows: { storyId: string; slug: string; meta: LocalLessonMeta }[], completedSlugs: Set<string>) {
  const ids = rows.map((r) => r.storyId);
  const talks = ids.length
    ? await db.select({ storyId: tourGuideTalks.storyId, status: tourGuideTalks.status, total: tourGuideTalks.total }).from(tourGuideTalks).where(and(eq(tourGuideTalks.userId, userId), inArray(tourGuideTalks.storyId, ids)))
    : [];
  const bySlug = new Map<string, { reviewed: boolean; total: number | null }[]>();
  const slugOf = new Map(rows.map((r) => [r.storyId, r.slug]));
  for (const t of talks) {
    const slug = slugOf.get(t.storyId)!;
    bySlug.set(slug, [...(bySlug.get(slug) ?? []), { reviewed: t.status === "REVIEWED", total: t.total }]);
  }
  const words = [...new Set(rows.flatMap((r) => r.meta.keywords.map((k) => k.toLowerCase())))];
  const saved = words.length
    ? await db
        .select({ w: sql<string>`lower(${dictionaryEntries.headword})` })
        .from(notebookEntries)
        .innerJoin(dictionaryEntries, eq(dictionaryEntries.id, notebookEntries.entryId))
        .where(and(eq(notebookEntries.userId, userId), inArray(sql`lower(${dictionaryEntries.headword})`, words)))
    : [];
  return buildPassport({
    lessons: rows.map((r) => ({ slug: r.slug, placeKey: r.meta.placeKey, placeName: r.meta.placeName, keywords: r.meta.keywords })),
    completedSlugs,
    talks: bySlug,
    notebookWords: new Set(saved.map((s) => s.w)),
  });
}

export async function getDiscoverLesson(db: DB, user: Actor, slug: string) {
  const row = (await lessonRows(db)).find((r) => r.slug === slug);
  if (!row || (user.role === "STUDENT" && (row.status !== "PUBLISHED" || !row.hasBody))) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài học.");
  let completed = false;
  let talks: Awaited<ReturnType<typeof myTalks>> = [];
  if (user.role === "STUDENT") {
    completed = Boolean((await studentCompletions(db, user.id, row.storyId)).get(row.storyId)?.completion.completed);
    talks = await myTalks(db, user.id, row.storyId);
  }
  return { ...row, completed, talks };
}

// ---------------- Bài nói "Em là hướng dẫn viên" (học sinh) ----------------

async function myTalks(db: DB, userId: string, storyId: string) {
  return db
    .select({ id: tourGuideTalks.id, level: tourGuideTalks.level, durationMs: tourGuideTalks.durationMs, status: tourGuideTalks.status, rubric: tourGuideTalks.rubric, total: tourGuideTalks.total, commentVi: tourGuideTalks.commentVi, createdAt: tourGuideTalks.createdAt, reviewedAt: tourGuideTalks.reviewedAt, noteText: tourGuideTalks.noteText })
    .from(tourGuideTalks)
    .where(and(eq(tourGuideTalks.userId, userId), eq(tourGuideTalks.storyId, storyId)))
    .orderBy(desc(tourGuideTalks.createdAt))
    .limit(20);
}

export const talkInputSchema = z.object({
  level: z.enum(GUIDE_LEVELS),
  noteText: z.string().trim().max(1500).optional().nullable(),
});

/** Nộp bài nói cho giáo viên. Không chấm tự động, không tạo điểm phát âm. Tối đa 20 bài/bài học (tránh lạm dụng dung lượng). */
export async function submitTalk(db: DB, userId: string, slug: string, input: { wav: Buffer; level: GuideLevel; noteText?: string | null }) {
  const lesson = await getDiscoverLesson(db, { id: userId, role: "STUDENT" }, slug);
  const info = validateWav(input.wav, TALK_MIN_MS, TALK_MAX_MS + 1000);
  const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(tourGuideTalks).where(and(eq(tourGuideTalks.userId, userId), eq(tourGuideTalks.storyId, lesson.storyId)));
  if (n >= 20) throw new ApiError(422, "LIMIT", "Em đã nộp 20 bài cho bài học này. Hãy xóa bớt bài cũ chưa được chấm.");
  const filePath = await saveEncrypted("tour-guide", input.wav);
  const [row] = await db
    .insert(tourGuideTalks)
    .values({ userId, storyId: lesson.storyId, level: input.level, filePath, sizeBytes: input.wav.length, durationMs: info.durationMs, noteText: input.noteText || null })
    .returning({ id: tourGuideTalks.id, status: tourGuideTalks.status, createdAt: tourGuideTalks.createdAt, durationMs: tourGuideTalks.durationMs });
  await recordActivity(db, userId, "STORIES", "discover.talk_submit", { resourceRef: slug, durationSeconds: Math.round(info.durationMs / 1000) });
  return row;
}

// ---------------- Nộp bài nói theo từng phần (v0.11.1) – xem src/lib/chunked-upload.ts ----------------

const PART_FOLDER = "tour-guide-parts";
const DAY = 86_400_000;
function requireRecKey() {
  const k = recordingKey();
  if (!k) throw new ApiError(503, "STORAGE_NOT_CONFIGURED", "Máy chủ chưa cấu hình khóa mã hóa bản ghi âm. Vui lòng báo quản trị viên.");
  return k;
}
function checkUpload(uploadId: string, startedAt: number, now: number) {
  if (!UUID_RE.test(uploadId)) throw new ApiError(422, "VALIDATION", "Mã lượt nộp không hợp lệ.");
  if (!Number.isInteger(startedAt) || startedAt < now - DAY || startedAt > now + 10 * 60_000) throw new ApiError(422, "EXPIRED", "Lượt nộp đã quá 24 giờ. Em ghi âm lại rồi nộp nhé.");
}
const partPrefix = (userId: string, uploadId: string, startedAt: number) => `${PART_FOLDER}/${userId}.${uploadId.toLowerCase()}.${startedAt}.`;
export const talkFileKey = (uploadId: string) => `tour-guide/u-${uploadId.toLowerCase()}.bin`;

/** Nhận một phần (≤ 1 MB), mã hóa ngay rồi lưu. Gửi lại cùng phần → ghi đè (an toàn khi thử lại). Khóa gắn với tài khoản nên không ai ghi vào lượt nộp của người khác. */
export async function putTalkPart(userId: string, p: { uploadId: string; startedAt: number; index: number; total: number; data: Buffer }, now = Date.now()) {
  checkUpload(p.uploadId, p.startedAt, now);
  if (!Number.isInteger(p.total) || p.total < 1 || p.total > TALK_MAX_PARTS) throw new ApiError(422, "VALIDATION", "Số phần không hợp lệ.");
  if (!Number.isInteger(p.index) || p.index < 0 || p.index >= p.total) throw new ApiError(422, "VALIDATION", "Thứ tự phần không hợp lệ.");
  if (!p.data.length || p.data.length > TALK_CHUNK_BYTES) throw new ApiError(413, "TOO_LARGE", "Mỗi phần tối đa 1 MB.");
  const pending = await storage().list(`${PART_FOLDER}/${userId}.`);
  if (pending.length >= TALK_MAX_PARTS * 4) throw new ApiError(429, "TOO_MANY", "Em đang có quá nhiều lượt nộp dở. Hãy nộp xong bài trước hoặc đợi 24 giờ.");
  await storage().put(`${partPrefix(userId, p.uploadId, p.startedAt)}${p.index}.bin`, encrypt(p.data, requireRecKey()));
  return { index: p.index, received: p.data.length };
}

export const finalizeSchema = z
  .object({
    uploadId: z.string().regex(UUID_RE),
    startedAt: z.number().int(),
    total: z.number().int().min(1).max(TALK_MAX_PARTS),
    sha256: z.string().regex(/^[0-9a-f]{64}$/),
    level: z.enum(GUIDE_LEVELS),
    noteText: z.string().trim().max(1500).optional().nullable(),
  })
  .strict();

/**
 * Ghép các phần → kiểm tra SHA-256 + WAV → lưu mã hóa → tạo bài nói. GỌI LẠI an toàn: cùng uploadId chỉ có MỘT bài
 * (khóa tư vấn theo uploadId + kiểm tra tệp đích), lần sau trả về bài đã có (`duplicate: true`).
 */
export async function finalizeTalk(db: DB, userId: string, slug: string, input: z.infer<typeof finalizeSchema>, now = Date.now()) {
  checkUpload(input.uploadId, input.startedAt, now);
  const filePath = talkFileKey(input.uploadId);
  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${"talk:" + input.uploadId.toLowerCase()}))`);
    const [dup] = await tx.select({ id: tourGuideTalks.id, status: tourGuideTalks.status, createdAt: tourGuideTalks.createdAt, durationMs: tourGuideTalks.durationMs, userId: tourGuideTalks.userId }).from(tourGuideTalks).where(eq(tourGuideTalks.filePath, filePath)).limit(1);
    if (dup) {
      if (dup.userId !== userId) throw new ApiError(409, "CONFLICT", "Mã lượt nộp đã được dùng.");
      return { id: dup.id, status: dup.status, createdAt: dup.createdAt, durationMs: dup.durationMs, duplicate: true };
    }
    const lesson = await getDiscoverLesson(tx as unknown as DB, { id: userId, role: "STUDENT" }, slug);
    const prefix = partPrefix(userId, input.uploadId, input.startedAt);
    const keys = new Set(await storage().list(prefix));
    const missing = Array.from({ length: input.total }, (_, i) => i).filter((i) => !keys.has(`${prefix}${i}.bin`));
    if (missing.length) throw new ApiError(409, "MISSING_PARTS", `Máy chủ chưa nhận đủ bản ghi (thiếu phần ${missing.map((i) => i + 1).join(", ")}). Em bấm Nộp lại nhé – bản ghi vẫn còn trên máy.`);
    const key = requireRecKey();
    const parts = await Promise.all(Array.from({ length: input.total }, async (_, i) => decrypt(await storage().get(`${prefix}${i}.bin`), key)));
    const wav = Buffer.concat(parts);
    if (createHash("sha256").update(wav).digest("hex") !== input.sha256) throw new ApiError(422, "CHECKSUM", "Bản ghi bị lỗi khi truyền. Em bấm Nộp lại nhé – bản ghi vẫn còn trên máy.");
    const info = validateWav(wav, TALK_MIN_MS, TALK_MAX_MS + 1000);
    const [{ n }] = await tx.select({ n: sql<number>`count(*)::int` }).from(tourGuideTalks).where(and(eq(tourGuideTalks.userId, userId), eq(tourGuideTalks.storyId, lesson.storyId)));
    if (n >= 20) throw new ApiError(422, "LIMIT", "Em đã nộp 20 bài cho bài học này. Hãy xóa bớt bài cũ chưa được chấm.");
    await storage().put(filePath, encrypt(wav, key));
    const [row] = await tx
      .insert(tourGuideTalks)
      .values({ userId, storyId: lesson.storyId, level: input.level, filePath, sizeBytes: wav.length, durationMs: info.durationMs, noteText: input.noteText || null })
      .returning({ id: tourGuideTalks.id, status: tourGuideTalks.status, createdAt: tourGuideTalks.createdAt, durationMs: tourGuideTalks.durationMs });
    await recordActivity(tx as unknown as DB, userId, "STORIES", "discover.talk_submit", { resourceRef: slug, durationSeconds: Math.round(info.durationMs / 1000) });
    await Promise.all([...keys].map((k) => storage().remove(k).catch(() => undefined)));
    return { ...row, duplicate: false };
  });
}

/** Dọn các phần nộp dở quá 24 giờ (lịch chạy hằng ngày). */
export async function purgeStaleTalkParts(now = Date.now()) {
  const keys = await storage().list(`${PART_FOLDER}/`);
  let removed = 0;
  for (const k of keys) {
    const started = Number(k.split("/")[1]?.split(".")[2]);
    if (!Number.isFinite(started) || started < now - DAY) {
      await storage().remove(k).catch(() => undefined);
      removed++;
    }
  }
  return removed;
}

export async function deleteOwnTalk(db: DB, userId: string, id: string) {
  if (!UUID_RE.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nói.");
  const [t] = await db.select().from(tourGuideTalks).where(and(eq(tourGuideTalks.id, id), eq(tourGuideTalks.userId, userId))).limit(1);
  if (!t) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nói.");
  if (t.status === "REVIEWED") throw new ApiError(409, "REVIEWED", "Bài đã được thầy cô chấm nên được giữ lại làm minh chứng tiến bộ.");
  await db.delete(tourGuideTalks).where(eq(tourGuideTalks.id, id));
  await deleteStoredFile(t.filePath).catch(() => undefined);
}

/** Nghe lại: chính học sinh, giáo viên phụ trách lớp có học sinh đó, hoặc quản trị viên. */
export async function talkAudio(db: DB, actor: Actor, id: string, ip?: string | null) {
  if (!UUID_RE.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nói.");
  const [t] = await db.select().from(tourGuideTalks).where(eq(tourGuideTalks.id, id)).limit(1);
  if (!t) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nói.");
  if (actor.role === "STUDENT" && t.userId !== actor.id) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nói.");
  if (actor.role === "TEACHER" && !(await teacherHasStudent(db, actor.id, t.userId))) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nói.");
  if (!t.filePath) throw new ApiError(410, "AUDIO_EXPIRED", "Tệp âm thanh đã hết hạn lưu trữ theo chính sách của trường (điểm và nhận xét vẫn được giữ).");
  if (actor.role !== "STUDENT") await audit(db, { actorId: actor.id, action: "discover.talk_listen", subject: id, ip });
  return readEncrypted(t.filePath);
}

async function teacherHasStudent(db: DB, teacherId: string, studentId: string) {
  const [r] = await db
    .select({ id: classMembers.studentId })
    .from(classMembers)
    .innerJoin(classes, eq(classes.id, classMembers.classId))
    .where(and(eq(classes.teacherId, teacherId), eq(classMembers.studentId, studentId)))
    .limit(1);
  return Boolean(r);
}

// ---------------- Giáo viên: chấm bài nói ----------------

/** Bài nói của học sinh thuộc các lớp giáo viên phụ trách (quản trị viên: tất cả). */
export async function listTalksForStaff(db: DB, actor: Actor, filter: { status?: "SUBMITTED" | "REVIEWED"; classId?: string } = {}) {
  const conds = [];
  if (filter.status) conds.push(eq(tourGuideTalks.status, filter.status));
  let studentIds: string[] | null = null;
  if (actor.role === "TEACHER" || filter.classId) {
    const q = db.select({ id: classMembers.studentId, classId: classes.id, className: classes.name }).from(classMembers).innerJoin(classes, eq(classes.id, classMembers.classId));
    const rows = await q.where(and(actor.role === "TEACHER" ? eq(classes.teacherId, actor.id) : undefined, filter.classId && UUID_RE.test(filter.classId) ? eq(classes.id, filter.classId) : undefined));
    studentIds = [...new Set(rows.map((r) => r.id))];
    if (!studentIds.length) return [];
  }
  if (studentIds) conds.push(inArray(tourGuideTalks.userId, studentIds));
  const rows = await db
    .select({
      id: tourGuideTalks.id, status: tourGuideTalks.status, level: tourGuideTalks.level, durationMs: tourGuideTalks.durationMs, noteText: tourGuideTalks.noteText,
      rubric: tourGuideTalks.rubric, total: tourGuideTalks.total, commentVi: tourGuideTalks.commentVi, createdAt: tourGuideTalks.createdAt, reviewedAt: tourGuideTalks.reviewedAt,
      studentId: users.id, studentName: users.fullName, slug: stories.slug, title: stories.title, placeName: sql<string>`${localLessons.meta}->>'placeName'`,
      questions: sql<string[]>`${localLessons.meta}->'tourGuide'->'questions'`,
    })
    .from(tourGuideTalks)
    .innerJoin(users, eq(users.id, tourGuideTalks.userId))
    .innerJoin(stories, eq(stories.id, tourGuideTalks.storyId))
    .leftJoin(localLessons, eq(localLessons.storyId, stories.id))
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(asc(tourGuideTalks.status), desc(tourGuideTalks.createdAt))
    .limit(300);
  return rows;
}

export const reviewSchema = z.object({ rubric: rubricSchema, commentVi: z.string().trim().max(2000).optional().default("") }).strict();

export async function reviewTalk(db: DB, actor: Actor, id: string, input: { rubric: Rubric; commentVi?: string }, ip?: string | null) {
  if (!UUID_RE.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nói.");
  const [t] = await db.select({ id: tourGuideTalks.id, userId: tourGuideTalks.userId, total: tourGuideTalks.total, rubric: tourGuideTalks.rubric }).from(tourGuideTalks).where(eq(tourGuideTalks.id, id)).limit(1);
  if (!t || (actor.role === "TEACHER" && !(await teacherHasStudent(db, actor.id, t.userId)))) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nói.");
  const total = rubricTotal(input.rubric);
  const [row] = await db
    .update(tourGuideTalks)
    .set({ rubric: input.rubric, total, commentVi: input.commentVi || null, status: "REVIEWED", reviewedBy: actor.id, reviewedAt: new Date() })
    .where(eq(tourGuideTalks.id, id))
    .returning({ id: tourGuideTalks.id, total: tourGuideTalks.total, status: tourGuideTalks.status });
  // Sửa điểm: nhật ký giữ điểm cũ để đối chiếu (không ghi nội dung nhận xét – tránh lưu thông tin nhạy cảm trong log)
  await audit(db, { actorId: actor.id, action: t.total === null ? "discover.talk_review" : "discover.talk_rereview", subject: id, meta: { total, ...(t.total !== null ? { previousTotal: t.total, previousRubric: t.rubric } : {}) }, ip });
  return row;
}

// ---------------- Giáo viên / Quản trị: thông tin địa phương ----------------

export async function updateLocalMeta(db: DB, actor: Actor, storyId: string, meta: LocalLessonMeta, ip?: string | null) {
  if (!UUID_RE.test(storyId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài.");
  const parsed = localLessonMetaSchema.parse(meta);
  const [s] = await db.select({ id: stories.id, createdBy: stories.createdBy }).from(stories).where(eq(stories.id, storyId)).limit(1);
  if (!s) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài.");
  // Giáo viên chỉ gắn/sửa thông tin cho bài mẫu hệ thống hoặc bài của chính mình
  if (actor.role === "TEACHER" && s.createdBy && s.createdBy !== actor.id) throw new ApiError(403, "FORBIDDEN", "Chỉ người soạn bài hoặc quản trị viên được sửa.");
  const [existing] = await db.select({ id: localLessons.id, origin: localLessons.origin }).from(localLessons).where(eq(localLessons.storyId, storyId)).limit(1);
  if (existing) {
    await db
      .update(localLessons)
      .set({ meta: parsed, placeKey: parsed.placeKey, origin: existing.origin === "TEACHER" ? "TEACHER" : "AI_EDITED", updatedBy: actor.id, sourcesReviewedAt: null, sourcesReviewedBy: null, updatedAt: new Date() })
      .where(eq(localLessons.id, existing.id));
  } else {
    await db.insert(localLessons).values({ storyId, placeKey: parsed.placeKey, meta: parsed, origin: "TEACHER", updatedBy: actor.id });
  }
  await audit(db, { actorId: actor.id, action: existing ? "discover.meta_edit" : "discover.meta_create", subject: storyId, ip });
}

/** Giáo viên xác nhận đã đối chiếu nguồn tham khảo (sửa thông tin sau đó → phải xác nhận lại). */
export async function markSourcesReviewed(db: DB, actor: Actor, storyId: string, ip?: string | null) {
  if (!UUID_RE.test(storyId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài.");
  const [row] = await db.update(localLessons).set({ sourcesReviewedBy: actor.id, sourcesReviewedAt: new Date() }).where(eq(localLessons.storyId, storyId)).returning({ id: localLessons.id });
  if (!row) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài.");
  await audit(db, { actorId: actor.id, action: "discover.sources_reviewed", subject: storyId, ip });
}

/** Truyện này có phải bài Khám phá Xứ Lạng không (để trang đọc hiện đường quay về chặng). */
export async function isDiscoverStory(db: DB, storyId: string) {
  const [r] = await db.select({ id: localLessons.id }).from(localLessons).where(eq(localLessons.storyId, storyId)).limit(1);
  return Boolean(r);
}

// ---------------- Ảnh bìa thật (giáo viên tải lên, bắt buộc ghi nguồn/bản quyền) ----------------

const IMAGE_TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export const COVER_MAX_BYTES = 2 * 1024 * 1024;

function sniffImage(b: Buffer): string | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.length > 12 && b.subarray(0, 4).toString("ascii") === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  return null;
}

export async function setCover(db: DB, actor: Actor, storyId: string, data: Buffer, credit: string, ip?: string | null) {
  if (!UUID_RE.test(storyId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài.");
  const c = credit.trim();
  if (c.length < 5) throw new ApiError(422, "VALIDATION", "Cần ghi nguồn ảnh và quyền sử dụng (vd: “Ảnh do cô Kim Loan chụp, cho phép dùng trong EduLingua”).");
  if (data.length > COVER_MAX_BYTES) throw new ApiError(413, "TOO_LARGE", "Ảnh tối đa 2 MB.");
  const mime = sniffImage(data);
  if (!mime) throw new ApiError(422, "BAD_IMAGE", "Chỉ nhận ảnh JPG, PNG hoặc WEBP.");
  const [row] = await db.select({ id: localLessons.id, coverPath: localLessons.coverPath }).from(localLessons).where(eq(localLessons.storyId, storyId)).limit(1);
  if (!row) throw new ApiError(404, "NOT_FOUND", "Bài chưa có thông tin Khám phá Xứ Lạng.");
  const key = await saveFile("discover-covers", IMAGE_TYPES[mime], data, mime);
  await db.update(localLessons).set({ coverPath: key, coverMime: mime, coverCredit: c.slice(0, 500), updatedBy: actor.id, updatedAt: new Date() }).where(eq(localLessons.id, row.id));
  if (row.coverPath) await deleteStoredFile(row.coverPath).catch(() => undefined);
  await audit(db, { actorId: actor.id, action: "discover.cover_upload", subject: storyId, ip });
}

export async function getCover(db: DB, user: Actor, storyId: string) {
  if (!UUID_RE.test(storyId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy ảnh.");
  const [r] = await db.select({ path: localLessons.coverPath, mime: localLessons.coverMime, status: stories.status }).from(localLessons).innerJoin(stories, eq(stories.id, localLessons.storyId)).where(eq(localLessons.storyId, storyId)).limit(1);
  if (!r?.path || (user.role === "STUDENT" && r.status !== "PUBLISHED")) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy ảnh.");
  return { data: await readStoredFile(r.path), mime: r.mime ?? "image/jpeg" };
}

/** Tóm tắt cho lối vào (trang chủ, Kho truyện): số chặng đã xuất bản, số chặng học sinh đã hoàn thành. */
export async function discoverSummary(db: DB, user: Actor) {
  const rows = await db
    .select({ storyId: stories.id })
    .from(localLessons)
    .innerJoin(stories, eq(stories.id, localLessons.storyId))
    .where(and(eq(stories.status, "PUBLISHED"), sql`${stories.body} is not null`));
  if (user.role !== "STUDENT" || !rows.length) return { published: rows.length, explored: user.role === "STUDENT" ? 0 : null };
  const c = await studentCompletions(db, user.id);
  return { published: rows.length, explored: rows.filter((r) => c.get(r.storyId)?.completion.completed).length };
}

/** Truyện có thể gắn thành bài Khám phá Xứ Lạng: chưa gắn; giáo viên chỉ thấy truyện của mình. */
export async function attachableStories(db: DB, actor: Actor) {
  const rows = await db
    .select({ id: stories.id, title: stories.title, slug: stories.slug, createdBy: stories.createdBy, status: stories.status })
    .from(stories)
    .leftJoin(localLessons, eq(localLessons.storyId, stories.id))
    .where(sql`${localLessons.id} is null and ${stories.body} is not null`)
    .orderBy(asc(stories.title));
  return rows.filter((r) => actor.role === "ADMIN" || r.createdBy === actor.id);
}

/**
 * CHÍNH SÁCH LƯU BÀI NÓI (đề xuất v0.11.1 – chỉ chạy khi nhà trường bật bằng biến môi trường):
 *  • TOUR_TALK_RETENTION_DAYS: bài CHƯA chấm tự xóa sau N ngày kể từ khi nộp (đề xuất 180, như bản ghi luyện đọc).
 *  • TOUR_TALK_REVIEWED_RETENTION_DAYS: bài ĐÃ chấm tự xóa sau N ngày kể từ khi chấm (đề xuất 365 – hết năm học,
 *    đủ làm minh chứng tiến bộ). Điểm rubric và nhận xét có thể giữ lại; chỉ xóa tệp âm thanh.
 * Chưa đặt biến → KHÔNG xóa gì (không tự ý xóa dữ liệu học sinh).
 */
export async function purgeExpiredTalks(db: DB, now = new Date()) {
  const days = (name: string) => {
    const n = Number(process.env[name]);
    return Number.isInteger(n) && n > 0 ? n : 0;
  };
  const pendingDays = days("TOUR_TALK_RETENTION_DAYS");
  const reviewedDays = days("TOUR_TALK_REVIEWED_RETENTION_DAYS");
  const out = { pending: 0, reviewedAudio: 0, pendingDays, reviewedDays };
  if (pendingDays) {
    const cut = new Date(now.getTime() - pendingDays * DAY);
    const rows = await db.select({ id: tourGuideTalks.id, filePath: tourGuideTalks.filePath }).from(tourGuideTalks).where(and(eq(tourGuideTalks.status, "SUBMITTED"), sql`${tourGuideTalks.createdAt} < ${cut}`));
    for (const r of rows) {
      await deleteStoredFile(r.filePath).catch(() => undefined);
      await db.delete(tourGuideTalks).where(eq(tourGuideTalks.id, r.id));
      out.pending++;
    }
  }
  if (reviewedDays) {
    const cut = new Date(now.getTime() - reviewedDays * DAY);
    const rows = await db.select({ id: tourGuideTalks.id, filePath: tourGuideTalks.filePath }).from(tourGuideTalks).where(and(eq(tourGuideTalks.status, "REVIEWED"), sql`${tourGuideTalks.reviewedAt} < ${cut}`, sql`${tourGuideTalks.filePath} <> ''`));
    for (const r of rows) {
      await deleteStoredFile(r.filePath).catch(() => undefined);
      await db.update(tourGuideTalks).set({ filePath: "", sizeBytes: 0 }).where(eq(tourGuideTalks.id, r.id));
      out.reviewedAudio++;
    }
  }
  return out;
}
