import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { checkMap } from "@/server/services/vocab-maps.service";

const schema = z.object({ answers: z.record(z.string().max(60), z.string().max(80)) });

/** Nộp bước Đặt vào câu của một sơ đồ: máy chủ chấm, ghi kết quả và tính lịch ôn. */
export const POST = api<{ slug: string }>({ permission: "learning.use" }, async ({ req, db, user, params }) => {
  const { answers } = schema.parse(await readJson(req, 8_000));
  return NextResponse.json(await checkMap(db, user.id, params.slug, answers), { headers: { "Cache-Control": "private, no-store" } });
});
