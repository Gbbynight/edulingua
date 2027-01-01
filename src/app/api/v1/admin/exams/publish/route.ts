import { NextResponse } from "next/server";
import { z } from "zod";
import { api, clientIp, readJson } from "@/server/http";
import { MAX_BULK_PUBLISH } from "@/lib/exam-bulk";
import { publishExamSets } from "@/server/services/exam-import.service";

/** Quản trị phát hành nhiều bộ đề một lượt. Đề không phát hành được thì bỏ qua kèm lý do, các đề khác vẫn phát hành. */
export const PUT = api({ permission: "content.moderate" }, async ({ req, db, user }) => {
  const b = z.object({ codes: z.array(z.string().min(1).max(20)).min(1).max(MAX_BULK_PUBLISH) }).strict().parse(await readJson(req));
  return NextResponse.json(await publishExamSets(db, b.codes, user.id, clientIp(req)));
});
