import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { revealSolution } from "@/server/services/review.service";

const schema = z.object({ questionId: z.string().uuid() });

/** "Xem đáp án và lời giải" (Kho câu sai): máy chủ ghi nhận lượt hỗ trợ (12 giờ không tăng mốc) rồi mới trả lời giải. */
export const POST = api({ permission: "exam.take" }, async ({ req, db, user }) => {
  const { questionId } = schema.parse(await readJson(req, 1_000));
  const solution = await revealSolution(db, user.id, questionId);
  return NextResponse.json({ solution }, { headers: { "Cache-Control": "private, no-store" } });
});
