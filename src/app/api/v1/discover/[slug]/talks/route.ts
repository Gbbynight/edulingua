import { NextResponse } from "next/server";
import { api, ApiError, readForm } from "@/server/http";
import { submitTalk, talkInputSchema } from "@/server/services/discover.service";

/** Học sinh nộp bài nói “Em là hướng dẫn viên” (WAV 16 kHz mono, 5 giây – 3 phút). */
export const POST = api<{ slug: string }>({ permission: "discover.talk" }, async ({ req, db, user, params }) => {
  const form = await readForm(req, 8 * 1024 * 1024);
  const file = form.get("audio");
  if (!file || typeof file === "string") throw new ApiError(422, "VALIDATION", "Thiếu bản ghi âm.");
  const input = talkInputSchema.parse({ level: form.get("level"), noteText: form.get("note") || null });
  const talk = await submitTalk(db, user.id, params.slug, { wav: Buffer.from(await file.arrayBuffer()), level: input.level, noteText: input.noteText });
  return NextResponse.json({ talk }, { status: 201 });
});
