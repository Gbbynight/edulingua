import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { enrollForReview } from "@/server/services/review.service";

const schema = z.object({ questionId: z.string().uuid() });

/** Chủ động đưa câu cũ đã khắc phục vào lịch ôn Smart Review. */
export const POST = api({ permission: "exam.take" }, async ({ req, db, user }) => {
  const { questionId } = schema.parse(await readJson(req, 1_000));
  return NextResponse.json({ enrolled: await enrollForReview(db, user.id, questionId) }, { headers: { "Cache-Control": "private, no-store" } });
});
