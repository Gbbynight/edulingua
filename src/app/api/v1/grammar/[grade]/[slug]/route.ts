import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { checkGrammar } from "@/server/services/grammar.service";

const schema = z.object({
  level: z.enum(["recognition", "understanding", "application", "test", "review"]),
  answers: z.record(z.string().max(60), z.string().max(300)),
});

/** Nộp bài một mức của chuyên đề ngữ pháp hoặc bài ôn tập cuối chặng: máy chủ chấm, trả đáp án và giải thích. */
export const POST = api<{ grade: string; slug: string }>({ permission: "learning.use" }, async ({ req, db, user, params }) => {
  const { level, answers } = schema.parse(await readJson(req, 8_000));
  const check = await checkGrammar(db, user.id, Number(params.grade), params.slug, level, answers);
  return NextResponse.json(check, { headers: { "Cache-Control": "private, no-store" } });
});
