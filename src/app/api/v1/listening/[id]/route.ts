import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { checkListening } from "@/server/services/listening.service";

const schema = z.object({ answers: z.record(z.string().max(60), z.union([z.string().max(200), z.number().int().min(0).max(20)])) });

/** Nộp bước 1 (Nghe thử) hoặc lần nghe lại: máy chủ chấm, ghi kết quả, trả đáp án và lời bài nghe. */
export const POST = api<{ id: string }>({ permission: "learning.use" }, async ({ req, db, user, params }) => {
  const { answers } = schema.parse(await readJson(req, 8_000));
  return NextResponse.json(await checkListening(db, user.id, params.id, answers), { headers: { "Cache-Control": "private, no-store" } });
});
