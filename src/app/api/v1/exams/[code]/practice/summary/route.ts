import { NextResponse } from "next/server";
import { z } from "zod";
import { api } from "@/server/http";
import { getPracticeSummary } from "@/server/services/exam-practice.service";

/** Luyện từng câu: giải thích chi tiết của cả bài. */
export const GET = api<{ code: string }>({ permission: "exam.take" }, async ({ req, db, user, params }) => {
  const groupId = z.string().uuid().parse(req.nextUrl.searchParams.get("groupId"));
  const notes = await getPracticeSummary(db, user.id, decodeURIComponent(params.code).slice(0, 20), groupId);
  return NextResponse.json({ notes }, { headers: { "Cache-Control": "private, no-store" } });
});
