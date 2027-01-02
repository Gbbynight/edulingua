import type { NextRequest } from "next/server";
import { storage } from "./storage";

/** Trả file đề từ kho riêng tư (có tua với bài nghe). Nơi gọi PHẢI kiểm tra quyền trước. `name` bỏ trống thì không gửi tên file gốc. */
export async function serveExamFile(req: NextRequest, f: { role: string; mime: string; name?: string; sizeBytes: number; storageKey: string }) {
  const inline = f.role === "AUDIO" || f.role === "IMAGE";
  const headers: Record<string, string> = {
    "Content-Type": f.mime,
    "Cache-Control": "private, max-age=3600",
    "Content-Disposition": `${inline ? "inline" : "attachment"}${f.name ? `; filename*=UTF-8''${encodeURIComponent(f.name)}` : ""}`,
    "Content-Security-Policy": "default-src 'none'; sandbox",
    "Accept-Ranges": "bytes",
  };
  const st = storage();
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
  if (range && (range[1] || range[2])) {
    const size = f.sizeBytes;
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = Math.min(range[1] && range[2] ? Number(range[2]) : size - 1, start + 2 * 1024 * 1024 - 1, size - 1);
    if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    const chunk = await st.getRange(f.storageKey, start, end);
    return new Response(new Uint8Array(chunk), { status: 206, headers: { ...headers, "Content-Range": `bytes ${start}-${start + chunk.length - 1}/${size}`, "Content-Length": String(chunk.length) } });
  }
  return new Response(new Uint8Array(await st.get(f.storageKey)), { headers });
}
