import { and, desc, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { dictionaryEntries, wordRecordings } from "../db/schema";
import { ApiError } from "../http";
import { deleteStoredFile, readEncrypted, saveEncrypted } from "../storage";
import type { Accent, PronunciationAssessor } from "../ai/pronunciation";
import { recordActivity } from "./activity.service";
import { parseAccent, tryAssess, validateWav } from "./pronunciation-core";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** "a, an" → "a"; "have to" giữ nguyên – văn bản đích để chấm. */
export function practiceText(headword: string) {
  return headword.split(",")[0].trim();
}

function dto(r: typeof wordRecordings.$inferSelect) {
  return { id: r.id, targetText: r.targetText, accent: r.accent, durationMs: r.durationMs, status: r.status, assessment: r.assessment, errorMessage: r.errorMessage, createdAt: r.createdAt };
}

async function entryOr404(db: DB, entryId: string) {
  if (!UUID_RE.test(entryId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy từ.");
  const [e] = await db.select({ id: dictionaryEntries.id, headword: dictionaryEntries.headword }).from(dictionaryEntries).where(eq(dictionaryEntries.id, entryId)).limit(1);
  if (!e) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy từ.");
  return e;
}

async function own(db: DB, userId: string, id: string) {
  if (!UUID_RE.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  const [r] = await db.select().from(wordRecordings).where(and(eq(wordRecordings.id, id), eq(wordRecordings.userId, userId))).limit(1);
  if (!r) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  return r;
}

export async function saveWordRecording(db: DB, userId: string, entryId: string, input: { wav: Buffer; accent?: Accent }, assessor: PronunciationAssessor | null) {
  const entry = await entryOr404(db, entryId);
  const info = validateWav(input.wav, 250);
  const accent = parseAccent(input.accent);
  const targetText = practiceText(entry.headword);
  const filePath = await saveEncrypted("recordings", input.wav);
  const [rec] = await db.insert(wordRecordings).values({ userId, entryId, targetText, accent, filePath, sizeBytes: input.wav.length, durationMs: info.durationMs }).returning();
  await recordActivity(db, userId, "DICTIONARY", "pronunciation.practice", { resourceRef: entry.headword, durationSeconds: Math.max(1, Math.round(info.durationMs / 1000)) });
  const r = await tryAssess(db, userId, assessor, input.wav, targetText, accent);
  if (!assessor && !r.errorMessage) return dto(rec);
  const [u] = await db.update(wordRecordings).set(r).where(eq(wordRecordings.id, rec.id)).returning();
  return dto(u);
}

export async function retryWordRecording(db: DB, userId: string, id: string, assessor: PronunciationAssessor | null) {
  const rec = await own(db, userId, id);
  if (!assessor) throw new ApiError(503, "AI_NOT_CONFIGURED", "Dịch vụ chấm phát âm chưa được cấu hình. Bản ghi vẫn được lưu.");
  if (rec.status === "ASSESSED") return dto(rec);
  const r = await tryAssess(db, userId, assessor, await readEncrypted(rec.filePath), rec.targetText, parseAccent(rec.accent));
  const [u] = await db.update(wordRecordings).set(r).where(eq(wordRecordings.id, rec.id)).returning();
  return dto(u);
}

/** Lịch sử luyện một từ (mới nhất trước) – chỉ của chính học sinh. */
export async function wordHistory(db: DB, userId: string, entryId: string, limit = 20) {
  await entryOr404(db, entryId);
  const rows = await db.select().from(wordRecordings).where(and(eq(wordRecordings.userId, userId), eq(wordRecordings.entryId, entryId))).orderBy(desc(wordRecordings.createdAt)).limit(limit);
  return rows.map(dto);
}

export async function wordRecordingAudio(db: DB, userId: string, id: string) {
  return readEncrypted((await own(db, userId, id)).filePath);
}

export async function deleteWordRecording(db: DB, userId: string, id: string) {
  const rec = await own(db, userId, id);
  await deleteStoredFile(rec.filePath);
  await db.delete(wordRecordings).where(eq(wordRecordings.id, rec.id));
  return { deleted: 1 };
}

/** Xóa toàn bộ bản ghi luyện một từ của học sinh (quyền xóa dữ liệu của chính mình). */
export async function deleteWordHistory(db: DB, userId: string, entryId: string) {
  await entryOr404(db, entryId);
  const rows = await db.select({ id: wordRecordings.id, filePath: wordRecordings.filePath }).from(wordRecordings).where(and(eq(wordRecordings.userId, userId), eq(wordRecordings.entryId, entryId)));
  for (const r of rows) await deleteStoredFile(r.filePath);
  await db.delete(wordRecordings).where(and(eq(wordRecordings.userId, userId), eq(wordRecordings.entryId, entryId)));
  return { deleted: rows.length };
}
