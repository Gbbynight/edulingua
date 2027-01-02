import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { finishFile, finishSchema } from "@/server/services/teacher-exam.service";

export const maxDuration = 60;

/** Hoàn tất tải file: ghép các phần, kiểm tra định dạng thật rồi lưu vào kho riêng. Gọi lại an toàn. */
export const POST = api<{ id: string }>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  const r = await finishFile(db, user.id, params.id, finishSchema.parse(await readJson(req)));
  return NextResponse.json(r, { status: r.duplicate ? 200 : 201 });
});
