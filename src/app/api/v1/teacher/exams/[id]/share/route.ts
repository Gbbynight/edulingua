import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { examSharing } from "@/server/services/teacher-exam.service";
import { cancelShare, requestShare } from "@/server/services/teacher-exam-release.service";

type P = { id: string };
/** Đề nghị đưa đề lên kho chung (chờ quản trị viên duyệt). */
export const POST = api<P>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  const { version } = z.object({ version: z.number().int().min(1) }).strict().parse(await readJson(req));
  return NextResponse.json(await requestShare(db, user.id, params.id, version));
});
/** Rút đề đang chờ duyệt. */
export const DELETE = api<P>({ permission: "exam.author" }, async ({ db, user, params }) => {
  await cancelShare(db, user.id, params.id);
  return NextResponse.json({ status: (await examSharing(db, params.id)).status });
});
