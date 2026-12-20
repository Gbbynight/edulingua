import { NextResponse } from "next/server";
import { api, clientIp, readJson } from "@/server/http";
import { updateLocalMeta } from "@/server/services/discover.service";
import { localLessonMetaSchema } from "@/lib/discover";

/** Tạo/sửa thông tin địa phương của một bài (sửa xong phải xác nhận lại nguồn). */
export const PUT = api<{ storyId: string }>({ permission: "discover.author" }, async ({ req, db, user, params }) => {
  const meta = localLessonMetaSchema.parse(await readJson(req));
  await updateLocalMeta(db, { id: user.id, role: user.role }, params.storyId, meta, clientIp(req));
  return NextResponse.json({ ok: true });
});
