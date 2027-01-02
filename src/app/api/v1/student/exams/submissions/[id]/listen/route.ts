import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { listen } from "@/server/services/teacher-exam-assign.service";

/** Ghi một lượt nghe, trả đường dẫn bài nghe. */
export const POST = api<{ id: string }>({ permission: "exam.take" }, async ({ req, db, user, params }) => {
  const { groupId } = z.object({ groupId: z.string().max(40) }).strict().parse(await readJson(req));
  return NextResponse.json(await listen(db, user.id, params.id, groupId));
});
