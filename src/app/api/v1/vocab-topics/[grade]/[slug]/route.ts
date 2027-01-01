import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { checkVocab, checkVocabTest } from "@/server/services/vocab-topics.service";

const answers = z.record(z.string().max(60), z.string().max(80));
const schema = z.union([z.object({ group: z.number().int().min(1).max(50), answers }), z.object({ seed: z.number().int().min(0).max(999_999), answers })]);

/** Nộp bước Tự viết của một nhóm từ (group) hoặc bài kiểm tra cuối chủ đề (seed của đề): máy chủ chấm và ghi kết quả. */
export const POST = api<{ grade: string; slug: string }>({ permission: "learning.use" }, async ({ req, db, user, params }) => {
  const body = schema.parse(await readJson(req, 8_000));
  const grade = Number(params.grade);
  const check = "group" in body ? await checkVocab(db, user.id, grade, params.slug, body.group, body.answers) : await checkVocabTest(db, user.id, grade, params.slug, body.seed, body.answers);
  return NextResponse.json(check, { headers: { "Cache-Control": "private, no-store" } });
});
