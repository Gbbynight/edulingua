import { api, ApiError } from "@/server/http";
import { getStoryAudio } from "@/server/services/story.service";
import { storage } from "@/server/storage";

/** Phát audio truyện (hỗ trợ tua – HTTP Range). Chỉ người được đọc truyện; đọc qua bộ lưu trữ (ổ đĩa hoặc S3). */
export const GET = api<{ slug: string }>({ permission: "learning.use" }, async ({ req, db, user, params }) => {
  const { path: key, mime, version } = await getStoryAudio(db, user, params.slug);
  // v0.8.11: hỏi đúng phiên bản (?v=…) mà giáo viên vừa thay audio → KHÔNG trả audio mới dưới mã cũ
  // (gói ngoại tuyến sẽ tải lại thông tin truyện rồi lấy đúng audio mới cùng mốc thời gian mới).
  const want = new URL(req.url).searchParams.get("v");
  if (want && want !== version) throw new ApiError(409, "AUDIO_CHANGED", "Giọng đọc của truyện vừa được thay – hãy tải lại truyện.");
  const st = storage();
  const size = await st.size(key);
  const headers: Record<string, string> = { "Content-Type": mime, "Accept-Ranges": "bytes", "Cache-Control": "private, max-age=3600", "X-Audio-Version": version };
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : Math.min(size - 1, start + 2 * 1024 * 1024 - 1);
    if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    const chunk = await st.getRange(key, start, end);
    return new Response(new Uint8Array(chunk), { status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${start + chunk.length - 1}/${size}`, "Content-Length": String(chunk.length) } });
  }
  const all = await st.get(key);
  return new Response(new Uint8Array(all), { headers: { ...headers, "Content-Length": String(all.length) } });
});
