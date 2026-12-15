import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { submitAttempt } from "@/server/services/exam.service";
import { answersSchema } from "@/lib/validation";

export const POST = api<{ attemptId: string }>({ permission: "exam.take" }, async ({ req, db, user, params }) => {
  const { answers } = z.object({ answers: answersSchema.optional() }).parse(await readJson(req));
  return NextResponse.json(await submitAttempt(db, user.id, params.attemptId, answers));
});
