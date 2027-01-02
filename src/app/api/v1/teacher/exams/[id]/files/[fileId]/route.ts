import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { fileForReading, removeFile, setFileRole } from "@/server/services/teacher-exam.service";
import { storage } from "@/server/storage";
import { FILE_ROLES } from "@/lib/teacher-exam/model";

type P = { id: string; fileId: string };

/** Xem hình, nghe bài nghe (có tua), tải lại file gốc. Chỉ người soạn đề. */
export const GET = api<P>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  const f = await fileForReading(db, user.id, params.id, params.fileId);
  const inline = f.role === "AUDIO" || f.role === "IMAGE";
  const headers: Record<string, string> = {
    "Content-Type": f.mime,
    "Cache-Control": "private, max-age=3600",
    "Content-Disposition": `${inline ? "inline" : "attachment"}; filename*=UTF-8''${encodeURIComponent(f.name)}`,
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
});

export const PATCH = api<P>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  const { role } = z.object({ role: z.enum(FILE_ROLES) }).strict().parse(await readJson(req));
  return NextResponse.json({ file: await setFileRole(db, user.id, params.id, params.fileId, role) });
});

export const DELETE = api<P>({ permission: "exam.author" }, async ({ db, user, params }) => {
  await removeFile(db, user.id, params.id, params.fileId);
  return NextResponse.json({ ok: true });
});
