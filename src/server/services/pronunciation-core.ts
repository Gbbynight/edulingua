import { and, count, eq, gte, isNotNull, lt } from "drizzle-orm";
import type { DB } from "../db/client";
import { aiUsageEvents, storyExerciseAttempts, storyRecordings, wordRecordings } from "../db/schema";
import { ApiError } from "../http";
import { deleteStoredFile } from "../storage";
import type { Accent, PronunciationAssessor } from "../ai/pronunciation";
import { AssessmentError, type PronunciationResult } from "@/lib/pronunciation";
import { parseWavHeader, WAV_SAMPLE_RATE } from "@/lib/wav";

export const RECORDING_MAX_MS = 60_000;
/** Dịch vụ Azure chỉ chấm phát âm bản ghi tối đa 30 giây (REST API cho âm thanh ngắn). */
export const ASSESS_MAX_MS = 30_000;
const KIND = "pronunciation";

function intEnv(name: string, fallback: number) {
  const n = Number(process.env[name]);
  return Number.isFinite(n) && n >= 0 && process.env[name] !== "" && process.env[name] !== undefined ? Math.floor(n) : fallback;
}

/** Hạn mức chấm phát âm (cấu hình bằng biến môi trường; 0 = không giới hạn). */
export function quotaConfig() {
  return {
    perUserDaily: intEnv("PRONUNCIATION_DAILY_LIMIT_PER_USER", 100),
    monthlyTotal: intEnv("PRONUNCIATION_MONTHLY_LIMIT", 20_000),
  };
}

export async function usageSummary(db: DB, now = new Date()) {
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const [m] = await db.select({ n: count() }).from(aiUsageEvents).where(and(eq(aiUsageEvents.kind, KIND), gte(aiUsageEvents.createdAt, monthStart)));
  const [ok] = await db.select({ n: count() }).from(aiUsageEvents).where(and(eq(aiUsageEvents.kind, KIND), eq(aiUsageEvents.ok, true), gte(aiUsageEvents.createdAt, monthStart)));
  return { month: Number(m?.n ?? 0), monthOk: Number(ok?.n ?? 0), ...quotaConfig() };
}

async function checkQuota(db: DB, userId: string, now = new Date()) {
  const { perUserDaily, monthlyTotal } = quotaConfig();
  if (perUserDaily) {
    const dayStart = new Date(now.getTime() - 24 * 3600_000);
    const [d] = await db.select({ n: count() }).from(aiUsageEvents).where(and(eq(aiUsageEvents.kind, KIND), eq(aiUsageEvents.userId, userId), gte(aiUsageEvents.createdAt, dayStart)));
    if (Number(d?.n ?? 0) >= perUserDaily) throw new AssessmentError("QUOTA", `Em đã dùng hết ${perUserDaily} lượt chấm phát âm trong 24 giờ. Bản ghi đã được lưu, ngày mai em bấm “Chấm lại” nhé.`);
  }
  if (monthlyTotal) {
    const { month } = await usageSummary(db, now);
    if (month >= monthlyTotal) throw new AssessmentError("QUOTA", "Nhà trường đã dùng hết hạn mức chấm phát âm của tháng này. Bản ghi đã được lưu; vui lòng báo giáo viên.");
  }
}

/** Chấm một bản ghi: kiểm tra hạn mức → gọi dịch vụ thật → ghi nhật ký sử dụng. */
export async function tryAssess(
  db: DB,
  userId: string,
  assessor: PronunciationAssessor | null,
  wav: Buffer,
  text: string,
  accent: Accent,
): Promise<{ status: "PENDING_AI" | "ASSESSED" | "FAILED"; assessment: PronunciationResult | null; errorMessage: string | null }> {
  if (!assessor) return { status: "PENDING_AI", assessment: null, errorMessage: null };
  const info = parseWavHeader(new Uint8Array(wav));
  if (info && info.durationMs > ASSESS_MAX_MS) {
    return { status: "FAILED", assessment: null, errorMessage: "Bản ghi dài hơn 30 giây – dịch vụ chấm phát âm chỉ nhận tối đa 30 giây. Em đọc từng câu ngắn rồi ghi âm lại nhé." };
  }
  try {
    await checkQuota(db, userId);
  } catch (e) {
    return { status: "PENDING_AI", assessment: null, errorMessage: (e as Error).message };
  }
  try {
    const assessment = await assessor.assess(wav, text, accent);
    await db.insert(aiUsageEvents).values({ userId, kind: KIND, ok: true });
    return { status: "ASSESSED", assessment, errorMessage: null };
  } catch (err) {
    await db.insert(aiUsageEvents).values({ userId, kind: KIND, ok: false });
    if (!(err instanceof AssessmentError)) console.error("[pronunciation]", err);
    return { status: "FAILED", assessment: null, errorMessage: err instanceof AssessmentError ? err.message : "Chưa chấm được bản ghi. Em có thể thử chấm lại." };
  }
}

export function validateWav(wav: Buffer, minMs = 300, maxMs = RECORDING_MAX_MS) {
  const info = parseWavHeader(new Uint8Array(wav));
  if (!info || info.channels !== 1 || info.bitsPerSample !== 16 || info.sampleRate !== WAV_SAMPLE_RATE) {
    throw new ApiError(422, "BAD_AUDIO", "Bản ghi âm không đúng định dạng. Em tải lại trang và ghi âm lại nhé.");
  }
  if (info.durationMs < minMs) throw new ApiError(422, "TOO_SHORT", "Bản ghi quá ngắn. Em bấm ghi âm rồi đọc rõ nhé.");
  if (info.durationMs > maxMs) throw new ApiError(413, "TOO_LONG", `Bản ghi tối đa ${Math.round(maxMs / 1000)} giây.`);
  return info;
}

export function parseAccent(v: unknown): Accent {
  return v === "en-GB" ? "en-GB" : "en-US";
}

/** Thời hạn lưu trữ bản ghi âm (ngày). 0 = không tự xóa. */
export function retentionDays() {
  return intEnv("RECORDING_RETENTION_DAYS", 180);
}

/** Xóa bản ghi quá hạn (file mã hóa + dòng CSDL). Chạy định kỳ: npm run recordings:purge */
export async function purgeExpiredRecordings(db: DB, now = new Date()) {
  const days = retentionDays();
  if (!days) return { story: 0, word: 0, retell: 0, days };
  const cutoff = new Date(now.getTime() - days * 86_400_000);
  const s = await db.select({ id: storyRecordings.id, filePath: storyRecordings.filePath }).from(storyRecordings).where(lt(storyRecordings.createdAt, cutoff));
  const w = await db.select({ id: wordRecordings.id, filePath: wordRecordings.filePath }).from(wordRecordings).where(lt(wordRecordings.createdAt, cutoff));
  const oldRetell = and(lt(storyExerciseAttempts.createdAt, cutoff), isNotNull(storyExerciseAttempts.retellAudioPath));
  const rt = await db.select({ id: storyExerciseAttempts.id, filePath: storyExerciseAttempts.retellAudioPath }).from(storyExerciseAttempts).where(oldRetell);
  for (const r of [...s, ...w]) await deleteStoredFile(r.filePath);
  for (const r of rt) if (r.filePath) await deleteStoredFile(r.filePath);
  await db.delete(storyRecordings).where(lt(storyRecordings.createdAt, cutoff));
  await db.delete(wordRecordings).where(lt(wordRecordings.createdAt, cutoff));
  // Bài kể lại: chỉ xóa file ghi âm, giữ bài viết & điểm
  await db.update(storyExerciseAttempts).set({ retellAudioPath: null, retellAudioMs: null }).where(oldRetell);
  return { story: s.length, word: w.length, retell: rt.length, days };
}
