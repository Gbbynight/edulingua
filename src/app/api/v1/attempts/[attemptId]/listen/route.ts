import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { registerListen } from "@/server/services/exam.service";

/** Ghi nhận 1 lượt nghe; server giới hạn số lượt (mặc định 2). */
export const POST = api<{ attemptId: string }>({ permission: "exam.take" }, async ({ req, db, user, params }) => {
  const { groupId } = z.object({ groupId: z.uuid() }).parse(await readJson(req));
  return NextResponse.json(await registerListen(db, user.id, params.attemptId, groupId));
});
