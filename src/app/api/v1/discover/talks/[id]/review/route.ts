import { NextResponse } from "next/server";
import { api, clientIp, readJson } from "@/server/http";
import { reviewSchema, reviewTalk } from "@/server/services/discover.service";

/** Giáo viên chấm bài nói theo rubric 5 tiêu chí (chỉ học sinh lớp mình). */
export const POST = api<{ id: string }>({ permission: "discover.review" }, async ({ req, db, user, params }) => {
  const body = reviewSchema.parse(await readJson(req));
  return NextResponse.json({ talk: await reviewTalk(db, { id: user.id, role: user.role }, params.id, body, clientIp(req)) });
});
