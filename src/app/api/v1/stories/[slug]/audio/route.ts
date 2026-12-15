import { api } from "@/server/http";
import { getStoryAudio } from "@/server/services/story.service";
import { storage } from "@/server/storage";

/** Phát audio truyện (hỗ trợ tua – HTTP Range). Chỉ người được đọc truyện; đọc qua bộ lưu trữ (ổ đĩa hoặc S3). */
export const GET = api<{ slug: string }>({ permission: "learning.use" }, async ({ req, db, user, params }) => {
  const { path: key, mime } = await getStoryAudio(db, user, params.slug);
  const st = storage();
  const size = await st.size(key);
  const headers: Record<string, string> = { "Content-Type": mime, "Accept-Ranges": "bytes", "Cache-Control": "private, max-age=3600" };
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
