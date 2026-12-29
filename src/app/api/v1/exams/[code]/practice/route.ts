import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { checkPracticeAnswer } from "@/server/services/exam-practice.service";

const schema = z.object({ questionId: z.string().uuid(), given: z.union([z.string().max(200), z.number().int().min(0).max(5), z.null()]) });

/** Luyện từng câu: máy chủ chấm 1 câu rồi mới gửi đáp án, giải thích, bản dịch của câu đó. */
export const POST = api<{ code: string }>({ permission: "exam.take" }, async ({ req, db, user, params }) => {
  const { questionId, given } = schema.parse(await readJson(req, 2_000));
  const feedback = await checkPracticeAnswer(db, user.id, decodeURIComponent(params.code).slice(0, 20), questionId, given);
  return NextResponse.json({ feedback }, { headers: { "Cache-Control": "private, no-store" } });
});
