/**
 * Nộp bài nói dài theo TỪNG PHẦN (v0.11.1).
 *
 * Vì sao: WAV PCM 16 kHz mono 16-bit dài 180 giây = 44 + 180 × 32 000 = 5 760 044 byte, vượt giới hạn
 * thân yêu cầu 4,5 MB của Vercel Functions (4 500 000 byte). Gửi một lần thì Vercel chặn trước khi tới mã của ta (413).
 * Cách làm: cắt bản ghi thành các phần ≤ 1 000 000 byte, gửi lần lượt (mỗi phần được mã hóa AES-256-GCM ngay khi tới máy chủ),
 * rồi gọi "hoàn tất" để máy chủ ghép, kiểm tra SHA-256 và định dạng WAV.
 * Gửi lại một phần là an toàn: cùng khóa, ghi đè. Hoàn tất hai lần chỉ tạo MỘT bài nói (khóa theo uploadId).
 * Chất lượng âm thanh giữ nguyên (không nén mất dữ liệu), không cần gói trả phí.
 */
export const VERCEL_BODY_LIMIT = 4_500_000;
export const TALK_CHUNK_BYTES = 1_000_000;
/** 180 s → 5 760 044 byte → 6 phần; cho phép tối đa 7 phần (dư cho phần đầu WAV). */
export const TALK_MAX_PARTS = 7;

export function wavBytesFor(seconds: number, sampleRate = 16_000): number {
  return 44 + Math.round(seconds * sampleRate) * 2;
}

export function partCount(bytes: number, chunk = TALK_CHUNK_BYTES): number {
  return Math.max(1, Math.ceil(bytes / chunk));
}

export function slicePart(data: Uint8Array, index: number, chunk = TALK_CHUNK_BYTES): Uint8Array {
  return data.subarray(index * chunk, Math.min(data.length, (index + 1) * chunk));
}

export async function sha256Hex(data: Uint8Array): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", data.slice().buffer as ArrayBuffer);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export type PartSender = (index: number, body: Uint8Array) => Promise<void>;

/**
 * Gửi lần lượt từng phần, mỗi phần thử lại tối đa `retries` lần (chờ tăng dần).
 * Lỗi 4xx (dữ liệu sai, hết phiên) → dừng ngay; lỗi mạng/5xx → thử lại.
 * Ném lỗi khi vẫn thất bại – bản ghi vẫn nằm trong IndexedDB của máy để nộp lại.
 */
export async function sendParts(data: Uint8Array, send: PartSender, opts: { retries?: number; wait?: (ms: number) => Promise<void>; onProgress?: (done: number, total: number) => void } = {}) {
  const total = partCount(data.length);
  const retries = opts.retries ?? 3;
  const wait = opts.wait ?? ((ms: number) => new Promise((r) => setTimeout(r, ms)));
  for (let i = 0; i < total; i++) {
    for (let attempt = 0; ; attempt++) {
      try {
        await send(i, slicePart(data, i));
        break;
      } catch (e) {
        const status = (e as { status?: number }).status ?? 0;
        if ((status >= 400 && status < 500 && status !== 408 && status !== 429) || attempt >= retries) throw e;
        await wait(500 * 2 ** attempt);
      }
    }
    opts.onProgress?.(i + 1, total);
  }
  return total;
}

/** Khóa lưu bản ghi CHƯA NỘP trên máy (IndexedDB) – gắn với tài khoản, xóa khi nộp xong hoặc đăng xuất. */
export const pendingTalkKey = (userId: string, slug: string) => `talk-pending:${userId}:${slug}`;
export type PendingTalk = { uploadId: string; startedAt: number; wav: Uint8Array; durationMs: number; level: string; note: string; savedAt: number };

/** UUID v4 – có dự phòng cho trình duyệt cũ chưa có crypto.randomUUID (Safari < 15.4, Chrome < 92 trên máy cũ). */
export function newUploadId(): string {
  const c = globalThis.crypto;
  if (typeof c?.randomUUID === "function") return c.randomUUID();
  const b = new Uint8Array(16);
  c.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
