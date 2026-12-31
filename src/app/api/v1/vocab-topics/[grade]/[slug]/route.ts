import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { checkVocab } from "@/server/services/vocab-topics.service";

const schema = z.object({ group: z.number().int().min(1).max(50), answers: z.record(z.string().max(60), z.string().max(80)) });

/** Nộp bước Tự viết của một nhóm từ: máy chủ chấm, ghi kết quả, trả lịch ôn. */
export const POST = api<{ grade: string; slug: string }>({ permission: "learning.use" }, async ({ req, db, user, params }) => {
  const { group, answers } = schema.parse(await readJson(req, 8_000));
  const check = await checkVocab(db, user.id, Number(params.grade), params.slug, group, answers);
  return NextResponse.json(check, { headers: { "Cache-Control": "private, no-store" } });
});
