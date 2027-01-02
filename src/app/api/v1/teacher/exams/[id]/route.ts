import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { deleteExam, getExam, saveExam, saveSchema, setArchived } from "@/server/services/teacher-exam.service";

type P = { id: string };

export const GET = api<P>({ permission: "exam.author" }, async ({ db, user, params }) => NextResponse.json(await getExam(db, user.id, params.id)));

/** Lưu toàn bộ đề, kèm `version` đang sửa để không ghi đè bản mới hơn. */
export const PUT = api<P>({ permission: "exam.author" }, async ({ req, db, user, params }) => NextResponse.json(await saveExam(db, user.id, params.id, saveSchema.parse(await readJson(req, 4_000_000)))));

/** Lưu trữ / khôi phục. */
export const PATCH = api<P>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  const { archived } = z.object({ archived: z.boolean() }).strict().parse(await readJson(req));
  return NextResponse.json(await setArchived(db, user.id, params.id, archived));
});

/** Xóa hẳn đề đã lưu trữ cùng các file riêng của đề. */
export const DELETE = api<P>({ permission: "exam.author" }, async ({ db, user, params }) => {
  await deleteExam(db, user.id, params.id);
  return NextResponse.json({ ok: true });
});
