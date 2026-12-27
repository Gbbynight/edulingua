import { createHash } from "node:crypto";
import { and, asc, desc, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities, stories, storyProgress, storyRecordings, users } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { recordActivity } from "./activity.service";
import { deleteStoredFile, readEncrypted, saveEncrypted, saveFile } from "../storage";
import type { Accent, PronunciationAssessor } from "../ai/pronunciation";
import { parseAccent, tryAssess, validateWav } from "./pronunciation-core";
import { parseStory, SENTENCE_SPLIT_VERSION } from "@/lib/story-text";
import { sentenceNumberingOk } from "@/lib/sentence-remap";
import type { StoryUploadInput } from "@/lib/validation";
import { can, type Role } from "@/lib/rbac";
import { storyCompletion, type Completion } from "@/lib/story-completion";


const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Actor = { id: string; role: Role; fullName?: string };

export const STORY_AUDIO_TYPES: Record<string, string> = {
  "audio/mpeg": "mp3",
  "audio/mp3": "mp3",
  "audio/mp4": "m4a",
  "audio/x-m4a": "m4a",
  "audio/aac": "aac",
  "audio/ogg": "ogg",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/wave": "wav",
  "audio/webm": "webm",
};
export const STORY_AUDIO_MAX_BYTES = 25 * 1024 * 1024;

function slugify(s: string) {
  return (
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/đ/gi, "d")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60) || "truyen"
  );
}

function wordRange(n: number) {
  const lo = Math.max(0, Math.floor(n / 50) * 50);
  return `${lo}–${lo + 50}`;
}

/** Học sinh chỉ đọc truyện đã xuất bản và có nội dung; GV/Admin xem được tất cả. */
function readable(role: Role, s: { status: string; body: string | null }) {
  if (role !== "STUDENT") return true;
  return s.status === "PUBLISHED" && Boolean(s.body);
}

export async function listStoriesFor(db: DB, user: Actor) {
  // v0.12.1: danh sách truyện và tiến độ của học sinh không phụ thuộc nhau → truy vấn song song
  const [rows, completions] = await Promise.all([
    db
      .select({
        id: stories.id, slug: stories.slug, title: stories.title, titleVi: stories.titleVi, readingLevel: stories.readingLevel,
        cefrRange: stories.cefrRange, targetWords: stories.targetWords, summaryVi: stories.summaryVi, imageKey: stories.imageKey,
        status: stories.status,
        // Chỉ cần biết CÓ nội dung/audio – không tải toàn văn truyện (v0.8.7)
        hasBody: sql<boolean>`${stories.body} is not null`, hasAudio: sql<boolean>`${stories.audioPath} is not null`, createdBy: stories.createdBy,
      })
      .from(stories)
      .orderBy(asc(stories.readingLevel), asc(stories.title)),
    user.role === "STUDENT" ? studentCompletions(db, user.id) : Promise.resolve(new Map<string, StudentCompletion>()),
  ]);
  return rows
    .filter((r) => user.role !== "STUDENT" || r.status === "PUBLISHED" || r.status === "DRAFT") // DRAFT = khung chưa có nội dung, hiển thị "đang biên soạn"
    .map((r) => {
      const c = completions.get(r.id);
      return {
        ...r,
        hasBody: Boolean(r.hasBody),
        hasAudio: Boolean(r.hasAudio),
        canRead: readable(user.role, { status: r.status, body: r.hasBody ? "x" : null }),
        // Cùng tiêu chí hoàn thành với giáo viên/Excel (src/lib/story-completion.ts)
        progress: c ? { read: c.viewed, listened: c.listened, total: c.total, completed: c.completion.completed, viewedAll: c.completion.viewedAll, missing: c.completion.missing } : null,
      };
    });
}

export type StudentCompletion = { viewed: number; listened: number; total: number; completion: Completion };

/** Hoàn thành của 1 học sinh theo từng truyện (một truy vấn) – cùng tiêu chí với báo cáo giáo viên. */
export async function studentCompletions(db: DB, userId: string, storyId?: string): Promise<Map<string, StudentCompletion>> {
  const res = await db.execute(sql`
    select p.story_id, cardinality(p.sentences_read) as viewed, cardinality(p.sentences_listened) as listened, p.total_sentences, p.seconds_spent,
      coalesce(array_length(regexp_split_to_array(trim(coalesce(s.body, '')), '\s+'), 1), 0) as words,
      (s.exercises is not null) as has_exercises,
      (select count(*)::int from story_exercise_attempts a where a.user_id = p.user_id and a.story_id = p.story_id) as attempts
    from story_progress p join stories s on s.id = p.story_id
    where p.user_id = ${userId} ${storyId ? sql`and p.story_id = ${storyId}` : sql``}`);
  const out = new Map<string, StudentCompletion>();
  for (const r of res.rows as Record<string, unknown>[]) {
    const viewed = Number(r.viewed), listened = Number(r.listened), total = Number(r.total_sentences);
    out.set(String(r.story_id), {
      viewed, listened, total,
      completion: storyCompletion({ totalSentences: total, viewed, listened, secondsSpent: Number(r.seconds_spent), wordCount: Number(r.words), hasExercises: Boolean(r.has_exercises), attempts: Number(r.attempts) }),
    });
  }
  return out;
}

/**
 * Ghi hoạt động "story.complete" đúng 1 lần, CHỈ khi đạt tiêu chí hoàn thành thống nhất
 * (gọi sau mỗi lần ghi tiến độ / thời gian đọc / nộp bài tập).
 */
export async function recordCompletionIfReached(db: DB, userId: string, storyId: string, slug: string): Promise<Completion | null> {
  const c = (await studentCompletions(db, userId, storyId)).get(storyId)?.completion ?? null;
  if (!c?.completed) return c;
  // Khóa theo (học sinh, truyện) để hai yêu cầu đồng thời không ghi "hoàn thành" 2 lần
  await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${"story.complete:" + userId + ":" + storyId}))`);
    const [done] = await tx
      .select({ id: learningActivities.id })
      .from(learningActivities)
      .where(and(eq(learningActivities.userId, userId), eq(learningActivities.kind, "story.complete"), eq(learningActivities.resourceRef, slug)))
      .limit(1);
    if (!done) await recordActivity(tx as unknown as DB, userId, "STORIES", "story.complete", { resourceRef: slug });
  });
  return c;
}

export async function getStoryBySlug(db: DB, user: Actor, slug: string) {
  const [s] = await db.select().from(stories).where(eq(stories.slug, slug)).limit(1);
  if (!s || !readable(user.role, s) || !s.body) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện.");
  const [p] = user.role === "STUDENT" ? await db.select().from(storyProgress).where(and(eq(storyProgress.userId, user.id), eq(storyProgress.storyId, s.id))) : [];
  return {
    id: s.id, slug: s.slug, title: s.title, titleVi: s.titleVi, readingLevel: s.readingLevel, cefrRange: s.cefrRange,
    summaryVi: s.summaryVi, imageKey: s.imageKey, status: s.status, body: s.body, source: s.source,
    hasAudio: Boolean(s.audioPath), sentencesRead: p?.sentencesRead ?? [], sentencesListened: p?.sentencesListened ?? [],
  };
}

/**
 * Dữ liệu cho trình đọc (v0.8.8): truyện + mốc thời gian từng từ đã lưu + bản dịch câu.
 * Học sinh chỉ thấy bản dịch đã duyệt & khớp câu hiện tại (bản tham khảo chỉ khi quản trị viên cho phép).
 */
export async function getStoryForReader(db: DB, user: Actor, slug: string) {
  const base = await getStoryBySlug(db, user, slug);
  const [row] = await db.select({ audioPath: stories.audioPath, body: stories.body }).from(stories).where(eq(stories.id, base.id)).limit(1);
  const { getStoryTimings, getTranslations } = await import("./story-sync.service");
  const parsed = parseStory(base.body);
  const { getSetting } = await import("./settings.service");
  const [sync, translations, showDrafts] = await Promise.all([
    getStoryTimings(db, { id: base.id, audioPath: row.audioPath, body: row.body }),
    getTranslations(db, base.id, parsed.sentences),
    getSetting(db, "translations.showDrafts"),
  ]);
  // v0.8.9: học sinh chỉ thấy bản dịch ĐÃ DUYỆT và còn khớp câu gốc; bản tham khảo chỉ khi quản trị viên cho phép
  const visible = translations.filter((t) => !t.stale && (t.status === "APPROVED" || showDrafts)).map(({ index, textVi, status }) => ({ index, textVi, status }));
  // v0.9.0-fix: mã phiên bản – audio (đổi khi thay file giọng đọc) và toàn bộ nội dung gói học liệu (lời, mốc, bản dịch).
  // Máy học sinh dùng để không phát audio cũ với mốc mới, và để biết truyện đã tải có bản mới.
  const h = (x: string) => createHash("sha256").update(x).digest("hex").slice(0, 16);
  const audioVersion = row.audioPath ? audioVersionOf(row.audioPath) : null;
  const contentVersion = h(JSON.stringify({ body: base.body, split: SENTENCE_SPLIT_VERSION, audioVersion, sync: [sync.mode, sync.source, sync.timings?.coverage ?? null, sync.timings ? h(JSON.stringify(sync.timings.words)) : null], tr: visible }));
  return { ...base, sync, translations: visible, audioVersion, contentVersion };
}

export async function createStory(db: DB, actor: Actor, input: StoryUploadInput, audio?: { data: Buffer; mime: string } | null) {
  if (!can(actor.role, "content.propose")) throw new ApiError(403, "FORBIDDEN", "Bạn không có quyền thêm truyện.");
  const parsed = parseStory(input.body);
  if (parsed.sentences.length < 2) throw new ApiError(422, "VALIDATION", "Nội dung truyện cần ít nhất 2 câu.", { body: "Nội dung truyện cần ít nhất 2 câu." });
  let audioPath: string | null = null;
  let audioMime: string | null = null;
  if (audio) {
    const ext = STORY_AUDIO_TYPES[audio.mime];
    if (!ext) throw new ApiError(422, "VALIDATION", "Định dạng audio chưa hỗ trợ (dùng mp3, m4a, ogg, wav).", { audio: "Định dạng audio chưa hỗ trợ (mp3, m4a, ogg, wav)." });
    if (audio.data.length > STORY_AUDIO_MAX_BYTES) throw new ApiError(413, "TOO_LARGE", "File audio tối đa 25 MB.", { audio: "File audio tối đa 25 MB." });
    audioPath = await saveFile("story-audio", ext, audio.data, audio.mime);
    audioMime = audio.mime === "audio/mp3" ? "audio/mpeg" : audio.mime;
  }
  const base = slugify(input.title);
  const taken = new Set((await db.select({ slug: stories.slug }).from(stories)).map((r) => r.slug));
  let slug = base;
  for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`;

  const [row] = await db
    .insert(stories)
    .values({
      slug, title: input.title, titleVi: input.titleVi, readingLevel: input.readingLevel, cefrRange: input.cefrRange,
      targetWords: wordRange(parsed.wordCount), summaryVi: input.summaryVi, body: input.body, source: input.source,
      rightsConfirmed: true, audioPath, audioMime, createdBy: actor.id, status: "IN_REVIEW",
    })
    .returning({ id: stories.id, slug: stories.slug, status: stories.status });
  await audit(db, { actorId: actor.id, action: "story.create", subject: row.slug, meta: { words: parsed.wordCount, audio: Boolean(audioPath), source: input.source } });
  return { ...row, wordCount: parsed.wordCount, sentences: parsed.sentences.length };
}

export async function listStoriesForStaff(db: DB, actor: Actor) {
  const q = db
    .select({
      id: stories.id, slug: stories.slug, title: stories.title, readingLevel: stories.readingLevel, status: stories.status,
      source: stories.source, hasAudio: stories.audioPath, hasBody: stories.body, createdAt: stories.createdAt, author: users.fullName, createdBy: stories.createdBy,
      rightsConfirmed: stories.rightsConfirmed,
    })
    .from(stories)
    .leftJoin(users, eq(users.id, stories.createdBy))
    .orderBy(desc(stories.createdAt));
  const rows = actor.role === "ADMIN" ? await q : await q.where(eq(stories.createdBy, actor.id));
  return rows.map((r) => ({ ...r, hasAudio: Boolean(r.hasAudio), hasBody: Boolean(r.hasBody) }));
}

/**
 * Đổi trạng thái truyện (chỉ quản trị viên). Xuất bản cần có nội dung VÀ đã xác nhận quyền sử dụng.
 * Truyện chưa được xác nhận (vd. truyện mẫu có sẵn): quản trị viên xác nhận ngay khi xuất bản (confirmRights) – ghi nhật ký người xác nhận.
 */
export async function setStoryStatus(db: DB, actor: Actor, storyId: string, status: "PUBLISHED" | "IN_REVIEW" | "ARCHIVED", opts: { confirmRights?: boolean } = {}) {
  if (!can(actor.role, "content.moderate")) throw new ApiError(403, "FORBIDDEN", "Chỉ quản trị viên được xuất bản học liệu.");
  if (!UUID_RE.test(storyId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện.");
  const [s] = await db.select({ id: stories.id, slug: stories.slug, body: stories.body, rights: stories.rightsConfirmed }).from(stories).where(eq(stories.id, storyId)).limit(1);
  if (!s) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện.");
  if (status === "PUBLISHED" && !s.body) throw new ApiError(409, "NOT_READY", "Truyện chưa có nội dung.");
  const confirmingNow = status === "PUBLISHED" && !s.rights && opts.confirmRights === true;
  if (status === "PUBLISHED" && !s.rights && !confirmingNow)
    throw new ApiError(409, "RIGHTS_REQUIRED", "Cần xác nhận nhà trường có quyền sử dụng nội dung này trước khi xuất bản.");
  await db.update(stories).set({ status, ...(confirmingNow ? { rightsConfirmed: true } : {}), updatedAt: new Date() }).where(eq(stories.id, storyId));
  await audit(db, { actorId: actor.id, action: `story.${status.toLowerCase()}`, subject: s.slug, meta: confirmingNow ? { rightsConfirmed: true, rightsConfirmedBy: actor.id } : undefined });
  return { id: s.id, status, rightsConfirmed: s.rights || confirmingNow };
}

export async function getStoryAudio(db: DB, user: Actor, slug: string) {
  const [s] = await db.select().from(stories).where(eq(stories.slug, slug)).limit(1);
  if (!s || !s.audioPath || !readable(user.role, s)) throw new ApiError(404, "NOT_FOUND", "Truyện chưa có audio.");
  return { path: s.audioPath, mime: s.audioMime ?? "audio/mpeg", version: audioVersionOf(s.audioPath) };
}

/** Mã phiên bản audio (v0.8.10): đổi khi giáo viên thay file giọng đọc. Dùng trong đường dẫn audio `?v=…`. */
export function audioVersionOf(audioPath: string) {
  return createHash("sha256").update(audioPath).digest("hex").slice(0, 16);
}

async function loadReadableStory(db: DB, user: Actor, slug: string) {
  const [s] = await db.select().from(stories).where(eq(stories.slug, slug)).limit(1);
  if (!s || !readable(user.role, s) || !s.body) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện.");
  return { ...s, parsed: parseStory(s.body) };
}

/**
 * Chỉ số câu do trình duyệt gửi có cùng cách chia câu với máy chủ không (v0.10.1).
 * - Có `split` khác phiên bản hiện tại → từ chối.
 * - Không có `split` (mã cũ / tín hiệu lưu tạm từ trước 18/12/2026): chỉ từ chối ở truyện mà cách chia câu
 *   cũ và mới THẬT SỰ khác nhau (chỉ số câu có thể trỏ nhầm câu); truyện không đổi vẫn nhận.
 * Từ chối = 422 SPLIT_CHANGED (không ghi nhầm câu; hàng đợi ngoại tuyến bỏ mục này và báo rõ).
 */
export function assertSentenceNumbering(body: string, split: number | null | undefined) {
  if (sentenceNumberingOk(body, split, SENTENCE_SPLIT_VERSION)) return;
  throw new ApiError(422, "SPLIT_CHANGED", "Cách chia câu của truyện đã được cập nhật. Em tải lại trang rồi làm lại phần này nhé (dữ liệu theo cách đánh số cũ không được ghi để tránh nhầm câu).");
}

export type ProgressVia = "view" | "listen";

/**
 * Ghi nhận câu đã XEM (hiển thị trên màn hình) hoặc đã NGHE đọc mẫu – an toàn khi nhiều yêu cầu đến đồng thời.
 * MỘT câu lệnh nguyên tử (INSERT … ON CONFLICT DO UPDATE): PostgreSQL khóa dòng và GỘP tập câu ngay trong CSDL
 * (hợp với giá trị mới nhất, không ghi đè) → không mất câu nào; chỉ 1 lượt đi–về.
 * "Bắt đầu" ghi khi dòng vừa được tạo (xmax = 0); "xem hết" ghi khi completed_at vừa được đặt trong chính câu lệnh này.
 */
export async function markSentences(db: DB, userId: string, slug: string, indexes: number[], via: ProgressVia = "view", split?: number | null) {
  const s = await loadReadableStory(db, { id: userId, role: "STUDENT" }, slug);
  assertSentenceNumbering(s.body!, split);
  const total = s.parsed.sentences.length;
  const add = [...new Set(indexes)].sort((x, y) => x - y);
  if (!add.length || add.some((i) => !Number.isInteger(i) || i < 0 || i >= total)) throw new ApiError(422, "VALIDATION", "Câu không tồn tại.");
  const arr = sql`array[${sql.join(add.map((i) => sql`${i}`), sql`, `)}]::integer[]`;
  const empty = sql`'{}'::integer[]`;
  const merge = (col: "sentences_read" | "sentences_listened") =>
    sql`(select coalesce(array_agg(distinct x order by x), '{}') from unnest(story_progress.${sql.raw(col)} || excluded.${sql.raw(col)}) as x where x < ${total})`;
  const viewedNew = via === "view" ? arr : empty;
  const listenedNew = via === "listen" ? arr : empty;
  const res = await db.execute(sql`
    insert into story_progress (user_id, story_id, sentences_read, sentences_listened, total_sentences, opened_at, last_active_at, completed_at, updated_at)
    values (${userId}, ${s.id}, ${viewedNew}, ${listenedNew}, ${total}, now(), now(), case when cardinality(${viewedNew}) >= ${total} then now() end, now())
    on conflict (user_id, story_id) do update set
      sentences_read = ${merge("sentences_read")},
      sentences_listened = ${merge("sentences_listened")},
      total_sentences = ${total},
      opened_at = coalesce(story_progress.opened_at, now()),
      completed_at = coalesce(story_progress.completed_at, case when cardinality(${merge("sentences_read")}) >= ${total} then now() end),
      updated_at = now()
    returning (xmax = 0) as created, cardinality(sentences_read) as viewed, cardinality(sentences_listened) as listened,
      (completed_at is not null and completed_at = now()) as just_viewed_all`);
  const r = res.rows[0] as { created: boolean; viewed: number; listened: number; just_viewed_all: boolean };
  if (r.created) await recordActivity(db, userId, "STORIES", "story.start", { resourceRef: s.slug });
  // Xem hết các câu ≠ hoàn thành: ghi riêng "story.viewed_all"; "story.complete" chỉ khi đạt tiêu chí thống nhất
  if (r.just_viewed_all) await recordActivity(db, userId, "STORIES", "story.viewed_all", { resourceRef: s.slug });
  const c = await recordCompletionIfReached(db, userId, s.id, s.slug);
  const viewed = Number(r.viewed);
  return { read: viewed, viewed, listened: Number(r.listened), total, viewedAll: viewed >= total, completed: Boolean(c?.completed), missing: c?.missing ?? [] };
}

/** Tiện ích phía máy chủ (chỉ số câu theo cách chia hiện tại): một câu, mặc định "đã xem". */
export async function markSentenceRead(db: DB, userId: string, slug: string, sentenceIndex: number, via: ProgressVia = "view") {
  return markSentences(db, userId, slug, [sentenceIndex], via, SENTENCE_SPLIT_VERSION);
}

/** Ghi nhận học sinh đã mở truyện (trang đọc hoặc khi nộp bài tập) – tạo dòng tiến độ nếu chưa có. Đồng thời an toàn. */
/**
 * Mở truyện. Đặt mốc bắt đầu phiên đọc (last_active_at) nếu chưa có phiên đang chạy (lần hoạt động cuối > 60 giây):
 * thời gian đọc chỉ được tính từ lúc mở truyện → tổng thời gian cộng không vượt thời gian thực đã trôi qua,
 * kể cả khi đồng hồ máy học sinh sai/nhảy (v0.8.7). ageMs: "mở" lúc mất mạng, gửi sau (≤ 72 giờ).
 */
export async function openStory(db: DB, userId: string, slug: string, ageMs = 0, now = new Date()) {
  const s = await loadReadableStory(db, { id: userId, role: "STUDENT" }, slug);
  const at = new Date(now.getTime() - Math.min(Math.max(0, Math.floor(ageMs)), READING_OFFLINE_MAX_AGE_MS));
  const atIso = at.toISOString();
  const res = await db.execute(sql`
    insert into story_progress (user_id, story_id, sentences_read, sentences_listened, total_sentences, opened_at, last_active_at, updated_at)
    values (${userId}, ${s.id}, '{}', '{}', ${s.parsed.sentences.length}, ${atIso}::timestamptz, ${atIso}::timestamptz, now())
    on conflict (user_id, story_id) do update set
      opened_at = coalesce(story_progress.opened_at, ${atIso}::timestamptz),
      last_active_at = case
        when story_progress.last_active_at is null or story_progress.last_active_at < ${atIso}::timestamptz - make_interval(secs => ${READING_HEARTBEAT_MAX})
          then ${atIso}::timestamptz
        else story_progress.last_active_at end
    returning (xmax = 0) as created`);
  if ((res.rows[0] as { created: boolean }).created) await recordActivity(db, userId, "STORIES", "story.start", { resourceRef: s.slug });
  return { opened: true };
}

export const READING_HEARTBEAT_MAX = 60;
/** Tín hiệu lưu tạm khi mất mạng được chấp nhận trong 72 giờ. */
export const READING_OFFLINE_MAX_AGE_MS = 72 * 3600 * 1000;

/**
 * Cộng thời gian đọc thực tế. Trình duyệt gửi mỗi 30 giây khi trang truyện đang hiển thị và học sinh có thao tác.
 * Chống cộng khống & cộng trùng (nhiều tab, gửi lại khi có mạng):
 *  - mỗi tín hiệu tối đa 60 giây và không vượt quá thời gian thực kể từ tín hiệu trước (last_active_at);
 *  - khóa dòng trong giao dịch → các tab gửi đồng thời được xử lý lần lượt, tab sau chỉ được cộng phần chênh lệch;
 *  - tín hiệu lưu tạm (ageMs = đã xảy ra cách đây bao lâu, đo bằng đồng hồ của chính trình duyệt nên không lệch giờ)
 *    được tính theo thời điểm xảy ra; tín hiệu cũ hơn tín hiệu đã ghi → cộng 0 (gửi lại không bị tính 2 lần).
 */
export async function addReadingTime(db: DB, userId: string, slug: string, seconds: number, now = new Date(), ageMs = 0) {
  const s = await loadReadableStory(db, { id: userId, role: "STUDENT" }, slug);
  // Tín hiệu lưu tạm quá 72 giờ: KHÔNG cộng thời gian (tránh khai khống), trả lý do rõ ràng để trình duyệt báo cho học sinh
  if (ageMs < 0 || ageMs > READING_OFFLINE_MAX_AGE_MS) return { added: 0, total: null as number | null, ignored: true, reason: "TOO_OLD" as const };
  const at = new Date(now.getTime() - Math.floor(ageMs));
  const created = await db
    .insert(storyProgress)
    .values({ userId, storyId: s.id, sentencesRead: [], totalSentences: s.parsed.sentences.length, openedAt: now })
    .onConflictDoNothing()
    .returning({ userId: storyProgress.userId });
  if (created.length) await recordActivity(db, userId, "STORIES", "story.start", { resourceRef: s.slug });
  // Một câu lệnh: khóa dòng (FOR UPDATE trong CTE) → tab gửi đồng thời chờ nhau và thấy last_active_at mới nhất
  const sec = Math.floor(seconds);
  const atIso = at.toISOString();
  const res = await db.execute(sql`
    with cur as (
      select seconds_spent, last_active_at from story_progress where user_id = ${userId} and story_id = ${s.id} for update
    )
    update story_progress p set
      seconds_spent = p.seconds_spent + greatest(0, least(${sec}, ${READING_HEARTBEAT_MAX},
        coalesce(floor(extract(epoch from (${atIso}::timestamptz - p.last_active_at)))::int, ${READING_HEARTBEAT_MAX}))),
      last_active_at = greatest(coalesce(p.last_active_at, ${atIso}::timestamptz), ${atIso}::timestamptz),
      opened_at = coalesce(p.opened_at, ${now.toISOString()}::timestamptz)
    from cur
    where p.user_id = ${userId} and p.story_id = ${s.id}
    returning p.seconds_spent as total, p.seconds_spent - cur.seconds_spent as added`);
  const r = res.rows[0] as { total: number; added: number };
  const c = Number(r.added) > 0 ? await recordCompletionIfReached(db, userId, s.id, s.slug) : null;
  return { added: Number(r.added), total: Number(r.total), ignored: false, reason: null, completed: c ? c.completed : undefined };
}

function publicRecording(r: typeof storyRecordings.$inferSelect) {
  return {
    id: r.id, sentenceIndex: r.sentenceIndex, wordIndex: r.wordIndex, targetText: r.targetText, accent: r.accent, durationMs: r.durationMs,
    status: r.status, assessment: r.assessment, errorMessage: r.errorMessage, createdAt: r.createdAt,
  };
}

async function runAssessment(db: DB, rec: typeof storyRecordings.$inferSelect, wav: Buffer, assessor: PronunciationAssessor | null) {
  const r = await tryAssess(db, rec.userId, assessor, wav, rec.targetText, parseAccent(rec.accent));
  if (!assessor) return rec;
  const [u] = await db.update(storyRecordings).set(r).where(eq(storyRecordings.id, rec.id)).returning();
  return u;
}

/**
 * Lưu bản ghi đọc (mã hóa), rồi chấm nếu có dịch vụ thật. Không có dịch vụ →
 * trạng thái PENDING_AI, không có điểm.
 */
export async function saveRecording(
  db: DB,
  userId: string,
  slug: string,
  input: { sentenceIndex: number; wordIndex?: number | null; wav: Buffer; accent?: Accent; split?: number | null },
  assessor: PronunciationAssessor | null,
) {
  const s = await loadReadableStory(db, { id: userId, role: "STUDENT" }, slug);
  assertSentenceNumbering(s.body!, input.split);
  const sentence = s.parsed.sentences[input.sentenceIndex];
  if (!sentence) throw new ApiError(422, "VALIDATION", "Câu không tồn tại.");
  let targetText = sentence.text;
  let wordIndex: number | null = null;
  if (input.wordIndex !== undefined && input.wordIndex !== null) {
    const local = input.wordIndex - sentence.startWord;
    if (local < 0 || local >= sentence.words.length) throw new ApiError(422, "VALIDATION", "Từ không thuộc câu này.");
    wordIndex = input.wordIndex;
    targetText = sentence.words[local];
  }
  const info = validateWav(input.wav);

  const filePath = await saveEncrypted("recordings", input.wav);
  const [rec] = await db
    .insert(storyRecordings)
    .values({ userId, storyId: s.id, sentenceIndex: input.sentenceIndex, wordIndex, targetText, accent: input.accent ?? "en-US", filePath, sizeBytes: input.wav.length, durationMs: info.durationMs })
    .returning();
  await recordActivity(db, userId, "STORIES", "story.read_aloud", { resourceRef: s.slug, durationSeconds: Math.round(info.durationMs / 1000) });
  return publicRecording(await runAssessment(db, rec, input.wav, assessor));
}

async function ownRecording(db: DB, userId: string, id: string) {
  if (!UUID_RE.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  const [rec] = await db.select().from(storyRecordings).where(and(eq(storyRecordings.id, id), eq(storyRecordings.userId, userId))).limit(1);
  if (!rec) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  return rec;
}

export async function retryAssessment(db: DB, userId: string, id: string, assessor: PronunciationAssessor | null) {
  const rec = await ownRecording(db, userId, id);
  if (!assessor) throw new ApiError(503, "AI_NOT_CONFIGURED", "Dịch vụ chấm phát âm chưa được cấu hình. Bản ghi vẫn được lưu.");
  if (rec.status === "ASSESSED") return publicRecording(rec);
  return publicRecording(await runAssessment(db, rec, await readEncrypted(rec.filePath), assessor));
}

export async function getRecordingAudio(db: DB, userId: string, id: string) {
  const rec = await ownRecording(db, userId, id);
  return readEncrypted(rec.filePath);
}

export async function listRecordings(db: DB, userId: string, slug: string) {
  const s = await loadReadableStory(db, { id: userId, role: "STUDENT" }, slug);
  const rows = await db.select().from(storyRecordings).where(and(eq(storyRecordings.userId, userId), eq(storyRecordings.storyId, s.id))).orderBy(desc(storyRecordings.createdAt)).limit(100);
  return rows.map(publicRecording);
}

export async function deleteRecording(db: DB, userId: string, id: string) {
  const rec = await ownRecording(db, userId, id);
  await deleteStoredFile(rec.filePath);
  await db.delete(storyRecordings).where(eq(storyRecordings.id, rec.id));
  return { deleted: 1 };
}

export async function deleteRecordings(db: DB, userId: string, ids: string[]) {
  if (!ids.length) return 0;
  const rows = await db.select().from(storyRecordings).where(and(eq(storyRecordings.userId, userId), inArray(storyRecordings.id, ids)));
  for (const r of rows) await deleteStoredFile(r.filePath);
  await db.delete(storyRecordings).where(and(eq(storyRecordings.userId, userId), inArray(storyRecordings.id, rows.map((r) => r.id))));
  return rows.length;
}
