import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { startSession } from "@/server/services/review.service";
import { reviewSessionSchema } from "@/lib/review-validation";

/** Bắt đầu phiên ôn: câu hỏi KHÔNG kèm đáp án, lời giải. */
export const GET = api({ permission: "exam.take" }, async ({ req, db, user }) => {
  const { n, ...filters } = reviewSessionSchema.parse(Object.fromEntries(req.nextUrl.searchParams));
  const data = await startSession(db, user.id, n === "all" ? "all" : Number(n), filters);
  return NextResponse.json(data, { headers: { "Cache-Control": "private, no-store" } });
});
