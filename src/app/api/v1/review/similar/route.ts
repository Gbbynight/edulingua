import { NextResponse } from "next/server";
import { api, ApiError } from "@/server/http";
import { findSimilar } from "@/server/services/review.service";

/** Câu tương tự từ ngân hàng đề đã xuất bản (không sinh câu mới, không kèm đáp án). */
export const GET = api({ permission: "exam.take" }, async ({ req, db, user }) => {
  const id = req.nextUrl.searchParams.get("questionId") ?? "";
  if (!id) throw new ApiError(422, "VALIDATION", "Thiếu câu hỏi.");
  return NextResponse.json(await findSimilar(db, user.id, id), { headers: { "Cache-Control": "private, no-store" } });
});
