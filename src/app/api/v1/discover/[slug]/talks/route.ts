import { NextResponse } from "next/server";
import { api, ApiError, readForm } from "@/server/http";
import { submitTalk, talkInputSchema } from "@/server/services/discover.service";

/**
 * Nộp bài nói MỘT LẦN (bản cũ, giữ cho trình duyệt còn mã cũ). Giới hạn 4 MB (~2 phút) vì Vercel chặn thân yêu cầu > 4,5 MB.
 * Mã mới nộp theo từng phần: ./parts + ./finalize (v0.11.1).
 */
export const POST = api<{ slug: string }>({ permission: "discover.talk" }, async ({ req, db, user, params }) => {
  const form = await readForm(req, 4 * 1024 * 1024);
  const file = form.get("audio");
  if (!file || typeof file === "string") throw new ApiError(422, "VALIDATION", "Thiếu bản ghi âm.");
  const input = talkInputSchema.parse({ level: form.get("level"), noteText: form.get("note") || null });
  const talk = await submitTalk(db, user.id, params.slug, { wav: Buffer.from(await file.arrayBuffer()), level: input.level, noteText: input.noteText });
  return NextResponse.json({ talk }, { status: 201 });
});
