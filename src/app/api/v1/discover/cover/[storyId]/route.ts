import { NextResponse } from "next/server";
import { api, ApiError, clientIp, readForm } from "@/server/http";
import { COVER_MAX_BYTES, getCover, setCover } from "@/server/services/discover.service";

/** Ảnh bìa bài địa phương (chỉ người đã đăng nhập; học sinh chỉ xem ảnh của bài đã xuất bản). */
export const GET = api<{ storyId: string }>({}, async ({ db, user, params }) => {
  const c = await getCover(db, { id: user.id, role: user.role }, params.storyId);
  return new Response(new Uint8Array(c.data), { headers: { "Content-Type": c.mime, "Cache-Control": "private, max-age=3600" } });
});

/** Giáo viên/QTV tải ảnh thật (JPG/PNG/WEBP ≤ 2 MB) kèm nguồn & quyền sử dụng. */
export const POST = api<{ storyId: string }>({ permission: "discover.author" }, async ({ req, db, user, params }) => {
  const form = await readForm(req, COVER_MAX_BYTES + 64 * 1024);
  const file = form.get("image");
  if (!file || typeof file === "string") throw new ApiError(422, "VALIDATION", "Chưa chọn ảnh.");
  await setCover(db, { id: user.id, role: user.role }, params.storyId, Buffer.from(await file.arrayBuffer()), String(form.get("credit") ?? ""), clientIp(req));
  return NextResponse.json({ ok: true });
});
