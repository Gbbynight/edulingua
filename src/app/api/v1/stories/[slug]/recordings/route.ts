import { NextResponse } from "next/server";
import { api, ApiError, readForm } from "@/server/http";
import { listRecordings, saveRecording } from "@/server/services/story.service";
import { assessorStatus, getPronunciationAssessor } from "@/server/ai/pronunciation";
import { parseAccent } from "@/server/services/pronunciation-core";

export const GET = api<{ slug: string }>({ permission: "story.read_aloud" }, async ({ db, user, params }) =>
  NextResponse.json({ recordings: await listRecordings(db, user.id, params.slug), ai: assessorStatus() }),
);

/** Học sinh gửi bản ghi đọc (WAV 16 kHz mono) của một câu hoặc một từ. */
export const POST = api<{ slug: string }>({ permission: "story.read_aloud" }, async ({ req, db, user, params }) => {
  const form = await readForm(req, 3 * 1024 * 1024);
  const file = form.get("audio");
  if (!file || typeof file === "string") throw new ApiError(422, "VALIDATION", "Thiếu bản ghi âm.");
  const sentenceIndex = Number(form.get("sentenceIndex"));
  const w = form.get("wordIndex");
  const wordIndex = typeof w === "string" && w !== "" ? Number(w) : null;
  if (!Number.isInteger(sentenceIndex) || sentenceIndex < 0 || (wordIndex !== null && !Number.isInteger(wordIndex))) {
    throw new ApiError(422, "VALIDATION", "Thông tin câu không hợp lệ.");
  }
  const sp = form.get("split");
  const split = typeof sp === "string" && /^\d{1,2}$/.test(sp) ? Number(sp) : null;
  const recording = await saveRecording(db, user.id, params.slug, { sentenceIndex, wordIndex, split, wav: Buffer.from(await file.arrayBuffer()), accent: parseAccent(form.get("accent")) }, getPronunciationAssessor());
  return NextResponse.json({ recording, ai: assessorStatus() }, { status: 201 });
});
