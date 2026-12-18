import { createHash } from "node:crypto";
import { and, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { stories, storyAudioTimings, storyTranslations } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { can, type Role } from "@/lib/rbac";
import { parseStory } from "@/lib/story-text";
import { alignWords, buildTimings, type WordTimings } from "@/lib/word-timing";
import { readStoredFile, saveFile } from "../storage";
import type { SpeechTimingProvider } from "../ai/speech-timing";
import type { Translator } from "../ai/translator";

/**
 * v0.8.8 – Đồng bộ từng từ với giọng đọc + bản dịch tiếng Việt từng câu.
 * Mốc thời gian & bản dịch được TÍNH MỘT LẦN rồi lưu CSDL; học sinh nghe/bấm dịch bao nhiêu lần cũng không gọi AI.
 * Bảng mới (migration 0009) có thể chưa được tạo trên CSDL production ngay lúc mã mới chạy →
 * đọc bị lỗi "bảng không tồn tại" thì coi như chưa có dữ liệu (tô sáng theo câu, không có bản dịch), KHÔNG làm hỏng trang.
 */
type Actor = { id: string; role: Role };

export const isMissingTable = (e: unknown) => (e as { code?: string; cause?: { code?: string } })?.code === "42P01" || (e as { cause?: { code?: string } })?.cause?.code === "42P01";
async function tolerant<T>(fallback: T, fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    if (isMissingTable(e)) return fallback;
    throw e;
  }
}
const requireMigration = (e: unknown): never => {
  if (isMissingTable(e)) throw new ApiError(503, "MIGRATION_PENDING", "Cơ sở dữ liệu chưa được cập nhật cho chức năng này (cần chạy db:migrate). Vui lòng báo quản trị viên.");
  throw e;
};

export const bodyHash = (body: string) => createHash("sha256").update(body.replace(/\r\n/g, "\n").trim()).digest("hex");

export type TimingInfo = {
  /** word: có mốc thật từng từ; sentence: chỉ tô theo câu; none: audio chưa có mốc (không tô theo audio). */
  mode: "word" | "sentence" | "none";
  timings: WordTimings | null;
  source: string | null;
  /** Lý do không có mốc từng từ – hiển thị rõ cho người dùng. */
  note: string | null;
};

export async function getStoryTimings(db: DB, story: { id: string; audioPath: string | null; body: string | null }): Promise<TimingInfo> {
  if (!story.audioPath || !story.body) return { mode: "none", timings: null, source: null, note: null };
  const row = await tolerant(null, async () => {
    const [r] = await db
      .select()
      .from(storyAudioTimings)
      .where(and(eq(storyAudioTimings.storyId, story.id), eq(storyAudioTimings.audioPath, story.audioPath!)))
      .limit(1);
    return r ?? null;
  });
  if (!row || row.status !== "READY") return { mode: "none", timings: null, source: null, note: row?.error ?? "Audio này chưa được căn mốc thời gian từng từ." };
  if (row.bodyHash !== bodyHash(story.body)) return { mode: "none", timings: null, source: row.source, note: "Nội dung truyện đã thay đổi sau khi căn mốc thời gian – cần căn lại." };
  // Quy tắc tách câu đổi (v0.8.11) → mốc theo câu cũ không còn khớp chỉ số câu.
  if (row.sentences.length && row.sentences.length !== parseStory(story.body).sentences.length)
    return { mode: "none", timings: null, source: row.source, note: "Cách chia câu của truyện đã thay đổi sau khi căn mốc thời gian – cần căn lại." };
  const timings: WordTimings = { granularity: row.granularity === "word" ? "word" : "sentence", words: row.words, sentences: row.sentences, coverage: row.coverage };
  return {
    mode: timings.granularity,
    timings,
    source: row.source,
    note: timings.granularity === "sentence" ? `Chỉ căn được ${Math.round(row.coverage * 100)}% số từ – tô sáng theo câu.` : null,
  };
}

async function loadStory(db: DB, storyId: string) {
  const [s] = await db.select().from(stories).where(eq(stories.id, storyId)).limit(1);
  if (!s) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện.");
  if (!s.body) throw new ApiError(422, "NO_BODY", "Truyện chưa có nội dung.");
  return s as typeof s & { body: string };
}

async function saveTimings(db: DB, actor: Actor, s: { id: string; slug: string; body: string }, audioPath: string, source: string, timings: WordTimings, voice: string | null) {
  const values = {
    storyId: s.id, audioPath, source, status: "READY", granularity: timings.granularity, coverage: timings.coverage,
    bodyHash: bodyHash(s.body), words: timings.words, sentences: timings.sentences, voice, error: null, createdBy: actor.id, updatedAt: new Date(),
  };
  await db
    .insert(storyAudioTimings)
    .values(values)
    .onConflictDoUpdate({ target: [storyAudioTimings.storyId, storyAudioTimings.audioPath], set: values })
    .catch(requireMigration);
}

function assertSync(actor: Actor) {
  if (!can(actor.role, "story.audio_sync")) throw new ApiError(403, "FORBIDDEN", "Bạn không có quyền tạo mốc thời gian cho truyện.");
}
const notConfigured = () =>
  new ApiError(503, "AI_NOT_CONFIGURED", "Dịch vụ giọng nói Azure chưa được cấu hình (AI_SPEECH_PROVIDER / AI_SPEECH_API_KEY / AI_SPEECH_REGION). Truyện vẫn đọc được với tô sáng theo câu.");

/**
 * Tạo giọng đọc bằng Azure TTS + lưu mốc thời gian THẬT từ WordBoundary.
 * Truyện đã có audio (giáo viên tải lên) → chỉ thay khi replace=true (audio cũ vẫn giữ trong kho lưu trữ).
 */
export async function createTtsAudio(db: DB, actor: Actor, storyId: string, opts: { provider: SpeechTimingProvider | null; voice: string; replace?: boolean }) {
  assertSync(actor);
  const s = await loadStory(db, storyId);
  if (!opts.provider) throw notConfigured();
  if (s.audioPath && !opts.replace) throw new ApiError(409, "AUDIO_EXISTS", "Truyện đã có audio giọng đọc. Chọn “Căn mốc thời gian” cho audio này, hoặc xác nhận thay bằng giọng Azure.");
  const parsed = parseStory(s.body);
  // Đọc theo đoạn văn để giọng ngắt nghỉ tự nhiên
  const text = parsed.paragraphs.map((p) => p.map((x) => x.text).join(" ")).join("\n\n");
  const out = await opts.provider.synthesize(text, opts.voice);
  const words = parsed.sentences.flatMap((x) => x.words);
  const timings = buildTimings(parsed.sentences, alignWords(words, out.boundaries));
  const audioPath = await saveFile("story-audio", "mp3", out.audio, out.mime);
  await saveTimings(db, actor, s, audioPath, "azure-tts", timings, opts.voice);
  await db.update(stories).set({ audioPath, audioMime: out.mime, updatedAt: new Date() }).where(eq(stories.id, s.id));
  await audit(db, { actorId: actor.id, action: "story.audio_tts", subject: s.slug, meta: { voice: opts.voice, coverage: timings.coverage, replaced: Boolean(s.audioPath), previousAudio: s.audioPath } });
  return { audioPath, granularity: timings.granularity, coverage: timings.coverage };
}

/** Căn mốc thời gian từng từ cho audio giáo viên đã tải lên (nhận dạng có mốc + căn với văn bản truyện). */
export async function alignStoryAudio(db: DB, actor: Actor, storyId: string, opts: { provider: SpeechTimingProvider | null }) {
  assertSync(actor);
  const s = await loadStory(db, storyId);
  if (!s.audioPath) throw new ApiError(422, "NO_AUDIO", "Truyện chưa có audio để căn mốc thời gian.");
  if (!opts.provider) throw notConfigured();
  const audio = await readStoredFile(s.audioPath);
  const recognized = await opts.provider.transcribe(audio, s.audioMime ?? "audio/mpeg");
  const parsed = parseStory(s.body);
  const timings = buildTimings(parsed.sentences, alignWords(parsed.sentences.flatMap((x) => x.words), recognized));
  if (timings.coverage < 0.5) {
    // Không đủ tin cậy (audio đọc nội dung khác, quá nhiều tạp âm…) → lưu lý do, KHÔNG dùng mốc
    const values = { storyId: s.id, audioPath: s.audioPath, source: "azure-align", status: "FAILED", granularity: "sentence", coverage: timings.coverage, bodyHash: bodyHash(s.body), words: [], sentences: [], voice: null, createdBy: actor.id, updatedAt: new Date(),
      error: `Chỉ khớp được ${Math.round(timings.coverage * 100)}% số từ giữa audio và văn bản truyện – audio có thể không đọc đúng nội dung truyện.` };
    await db.insert(storyAudioTimings).values(values).onConflictDoUpdate({ target: [storyAudioTimings.storyId, storyAudioTimings.audioPath], set: values }).catch(requireMigration);
    await audit(db, { actorId: actor.id, action: "story.audio_align_failed", subject: s.slug, meta: { coverage: timings.coverage } });
    throw new ApiError(422, "ALIGN_LOW_COVERAGE", values.error);
  }
  await saveTimings(db, actor, s, s.audioPath, "azure-align", timings, null);
  await audit(db, { actorId: actor.id, action: "story.audio_align", subject: s.slug, meta: { coverage: timings.coverage, granularity: timings.granularity } });
  return { granularity: timings.granularity, coverage: timings.coverage };
}

// ---------------- Bản dịch tiếng Việt từng câu ----------------
/** stale = câu gốc đã đổi sau khi dịch/duyệt → phải duyệt lại (học sinh không thấy cho tới khi duyệt lại). */
export type SentenceTranslation = { index: number; textVi: string; status: "DRAFT" | "APPROVED"; origin: string; stale: boolean; sourceText: string };

export async function getTranslations(db: DB, storyId: string, sentences: { index: number; text: string }[]): Promise<SentenceTranslation[]> {
  const rows = await tolerant([] as (typeof storyTranslations.$inferSelect)[], () => db.select().from(storyTranslations).where(eq(storyTranslations.storyId, storyId)));
  const textOf = new Map(sentences.map((s) => [s.index, s.text]));
  return rows
    .filter((r) => textOf.has(r.sentenceIndex))
    .map((r) => ({ index: r.sentenceIndex, textVi: r.textVi, status: r.status === "APPROVED" ? "APPROVED" : "DRAFT", origin: r.origin, stale: r.sourceText !== textOf.get(r.sentenceIndex), sourceText: r.sourceText }) as SentenceTranslation)
    .sort((a, b) => a.index - b.index);
}

function assertTranslate(actor: Actor) {
  if (!can(actor.role, "story.translate")) throw new ApiError(403, "FORBIDDEN", "Bạn không có quyền sửa bản dịch.");
}

/** Giáo viên sửa (và có thể duyệt) bản dịch một câu. */
export async function saveTranslation(db: DB, actor: Actor, storyId: string, index: number, input: { textVi: string; approve: boolean }) {
  assertTranslate(actor);
  const s = await loadStory(db, storyId);
  const sentence = parseStory(s.body).sentences[index];
  if (!sentence) throw new ApiError(422, "VALIDATION", "Câu không tồn tại.");
  const now = new Date();
  const values = {
    storyId: s.id, sentenceIndex: index, sourceText: sentence.text, textVi: input.textVi.trim(), origin: "teacher", updatedBy: actor.id, updatedAt: now,
    status: input.approve ? "APPROVED" : "DRAFT", approvedBy: input.approve ? actor.id : null, approvedAt: input.approve ? now : null,
  };
  await db.insert(storyTranslations).values(values).onConflictDoUpdate({ target: [storyTranslations.storyId, storyTranslations.sentenceIndex], set: values }).catch(requireMigration);
  await audit(db, { actorId: actor.id, action: input.approve ? "story.translation_approved" : "story.translation_saved", subject: s.slug, meta: { sentence: index } });
  return { index, status: values.status };
}

/**
 * Duyệt nguyên văn (không sửa chữ) các bản dịch theo danh sách câu.
 * Câu gốc đã đổi (stale): duyệt = giáo viên xác nhận bản dịch vẫn đúng với câu MỚI → cập nhật câu gốc lưu kèm.
 */
export async function approveTranslations(db: DB, actor: Actor, storyId: string, indexes: number[]) {
  assertTranslate(actor);
  const s = await loadStory(db, storyId);
  const sentences = parseStory(s.body).sentences;
  const now = new Date();
  let n = 0;
  for (const i of indexes) {
    const sentence = sentences[i];
    if (!sentence) continue;
    const r = await db
      .update(storyTranslations)
      .set({ status: "APPROVED", sourceText: sentence.text, approvedBy: actor.id, approvedAt: now, updatedAt: now })
      .where(and(eq(storyTranslations.storyId, s.id), eq(storyTranslations.sentenceIndex, i)))
      .returning({ id: storyTranslations.id })
      .catch(requireMigration);
    n += r.length;
  }
  await audit(db, { actorId: actor.id, action: "story.translation_approved", subject: s.slug, meta: { sentences: indexes } });
  return { approved: n };
}

/** Tạo bản dịch NHÁP bằng dịch vụ dịch thật cho các câu CHƯA có bản dịch (không ghi đè bản giáo viên đã sửa). */
export async function generateMissingTranslations(db: DB, actor: Actor, storyId: string, translator: Translator | null) {
  assertTranslate(actor);
  if (!translator) throw new ApiError(503, "AI_NOT_CONFIGURED", "Dịch vụ dịch máy chưa được cấu hình (AI_TRANSLATOR_PROVIDER / AI_TRANSLATOR_API_KEY / AI_TRANSLATOR_REGION). Giáo viên vẫn nhập bản dịch thủ công được.");
  const s = await loadStory(db, storyId);
  const sentences = parseStory(s.body).sentences;
  const have = new Set((await getTranslations(db, s.id, sentences)).filter((t) => !t.stale).map((t) => t.index));
  const todo = sentences.filter((x) => !have.has(x.index));
  if (!todo.length) return { created: 0 };
  const out = await translator.translate(todo.map((x) => x.text));
  for (let k = 0; k < todo.length; k++) {
    const values = { storyId: s.id, sentenceIndex: todo[k].index, sourceText: todo[k].text, textVi: out[k], status: "DRAFT", origin: "ai", updatedBy: actor.id, approvedBy: null, approvedAt: null, updatedAt: new Date() };
    await db.insert(storyTranslations).values(values).onConflictDoUpdate({ target: [storyTranslations.storyId, storyTranslations.sentenceIndex], set: values }).catch(requireMigration);
  }
  await audit(db, { actorId: actor.id, action: "story.translation_generated", subject: s.slug, meta: { sentences: todo.length, provider: translator.name } });
  return { created: todo.length };
}

// ---------------- Trang quản lý (giáo viên, quản trị viên) ----------------
export async function listStoriesForSync(db: DB, actor: Actor) {
  if (!can(actor.role, "story.translate") && !can(actor.role, "story.audio_sync")) throw new ApiError(403, "FORBIDDEN", "Không có quyền.");
  const rows = await db
    .select({ id: stories.id, slug: stories.slug, title: stories.title, status: stories.status, body: stories.body, audioPath: stories.audioPath })
    .from(stories)
    .orderBy(stories.readingLevel, stories.title);
  const trs = await tolerant([] as { storyId: string; sentenceIndex: number; status: string; sourceText: string }[], () =>
    db.select({ storyId: storyTranslations.storyId, sentenceIndex: storyTranslations.sentenceIndex, status: storyTranslations.status, sourceText: storyTranslations.sourceText }).from(storyTranslations),
  );
  const out = [];
  for (const r of rows.filter((x) => x.body)) {
    const sentences = parseStory(r.body!).sentences;
    const all = trs.filter((t) => t.storyId === r.id && sentences[t.sentenceIndex]);
    const mine = all.filter((t) => sentences[t.sentenceIndex].text === t.sourceText);
    const sync = await getStoryTimings(db, { id: r.id, audioPath: r.audioPath, body: r.body });
    out.push({
      id: r.id, slug: r.slug, title: r.title, status: r.status, hasAudio: Boolean(r.audioPath), sentences: sentences.length,
      translated: mine.length, approved: mine.filter((t) => t.status === "APPROVED").length, needsReview: all.length - mine.length, syncMode: sync.mode,
    });
  }
  return out;
}

export async function getStorySyncDetail(db: DB, actor: Actor, slug: string) {
  if (!can(actor.role, "story.translate") && !can(actor.role, "story.audio_sync")) throw new ApiError(403, "FORBIDDEN", "Không có quyền.");
  const [s] = await db.select().from(stories).where(eq(stories.slug, slug)).limit(1);
  if (!s || !s.body) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện (hoặc truyện chưa có nội dung).");
  const sentences = parseStory(s.body).sentences.map((x) => ({ index: x.index, text: x.text }));
  const [sync, translations] = await Promise.all([getStoryTimings(db, { id: s.id, audioPath: s.audioPath, body: s.body }), getTranslations(db, s.id, sentences)]);
  return {
    id: s.id, slug: s.slug, title: s.title, hasAudio: Boolean(s.audioPath), sentences, translations,
    sync: { mode: sync.mode, source: sync.source, note: sync.note, coverage: sync.timings?.coverage ?? null },
  };
}
