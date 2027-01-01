import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { checkPronunciation } from "@/server/services/pronunciation-lessons.service";

const schema = z.object({ answers: z.record(z.string().max(8), z.number().int().min(0).max(3)) });

/** Nộp bài tập của một bài phát âm: máy chủ chấm và ghi kết quả. */
export const POST = api<{ slug: string }>({ permission: "learning.use" }, async ({ req, db, user, params }) => {
  const { answers } = schema.parse(await readJson(req, 2_000));
  return NextResponse.json(await checkPronunciation(db, user.id, params.slug, answers), { headers: { "Cache-Control": "private, no-store" } });
});
