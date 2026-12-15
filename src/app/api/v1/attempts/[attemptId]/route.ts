import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { getAttemptView, saveAnswers } from "@/server/services/exam.service";
import { answersSchema } from "@/lib/validation";

export const GET = api<{ attemptId: string }>({ permission: "exam.take" }, async ({ db, user, params }) =>
  NextResponse.json(await getAttemptView(db, user.id, params.attemptId)),
);

/** Tự động lưu bài làm. */
export const PATCH = api<{ attemptId: string }>({ permission: "exam.take" }, async ({ req, db, user, params }) => {
  const { answers } = z.object({ answers: answersSchema }).parse(await readJson(req));
  const r = await saveAnswers(db, user.id, params.attemptId, answers);
  return NextResponse.json({ savedAt: r.savedAt.toISOString(), answered: r.answered, serverNow: new Date().toISOString() });
});
