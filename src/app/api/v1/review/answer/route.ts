import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { submitAnswer } from "@/server/services/review.service";
import { reviewAnswerSchema } from "@/lib/review-validation";

/** Chấm một câu trong phiên ôn / luyện thêm (máy chủ chấm, máy chủ tính lịch). Gửi lặp cùng requestId chỉ ghi một lần. */
export const POST = api({ permission: "exam.take" }, async ({ req, db, user }) => {
  const input = reviewAnswerSchema.parse(await readJson(req, 4_000));
  const feedback = await submitAnswer(db, user.id, input);
  return NextResponse.json({ feedback }, { headers: { "Cache-Control": "private, no-store" } });
});
