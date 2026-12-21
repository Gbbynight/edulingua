import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { finalizeSchema, finalizeTalk } from "@/server/services/discover.service";

/** Hoàn tất lượt nộp: ghép các phần, kiểm tra SHA-256 + WAV, tạo bài nói (gọi lại an toàn – không tạo bài trùng). */
export const POST = api<{ slug: string }>({ permission: "discover.talk" }, async ({ req, db, user, params }) => {
  const body = finalizeSchema.parse(await readJson(req));
  const talk = await finalizeTalk(db, user.id, params.slug, body);
  return NextResponse.json({ talk }, { status: talk.duplicate ? 200 : 201 });
});
