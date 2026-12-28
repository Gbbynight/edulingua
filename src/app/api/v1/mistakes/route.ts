import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { mistakeBank } from "@/server/services/review.service";

/** Kho câu sai. v0.13: câu đang cần ôn / thuộc đề đang làm dở không kèm đáp án, lời giải (xem qua /api/v1/review/reveal). */
export const GET = api({ permission: "exam.take" }, async ({ db, user }) => {
  const { open } = await mistakeBank(db, user.id);
  return NextResponse.json({ mistakes: open }, { headers: { "Cache-Control": "private, no-store" } });
});
