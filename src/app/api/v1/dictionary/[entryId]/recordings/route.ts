import { NextResponse } from "next/server";
import { api, ApiError, readForm } from "@/server/http";
import { deleteWordHistory, saveWordRecording, wordHistory } from "@/server/services/pronunciation.service";
import { assessorStatus, getPronunciationAssessor } from "@/server/ai/pronunciation";
import { parseAccent } from "@/server/services/pronunciation-core";

type P = { entryId: string };

export const GET = api<P>({ permission: "pronunciation.practice" }, async ({ db, user, params }) =>
  NextResponse.json({ history: await wordHistory(db, user.id, params.entryId), ai: assessorStatus() }),
);

/** “Chạm để Nói”: học sinh gửi bản ghi WAV 16 kHz của một từ. */
export const POST = api<P>({ permission: "pronunciation.practice" }, async ({ req, db, user, params }) => {
  const form = await readForm(req, 3 * 1024 * 1024);
  const file = form.get("audio");
  if (!file || typeof file === "string") throw new ApiError(422, "VALIDATION", "Thiếu bản ghi âm.");
  const recording = await saveWordRecording(db, user.id, params.entryId, { wav: Buffer.from(await file.arrayBuffer()), accent: parseAccent(form.get("accent")) }, getPronunciationAssessor());
  return NextResponse.json({ recording, ai: assessorStatus() }, { status: 201 });
});

/** Xóa toàn bộ lịch sử luyện từ này của chính học sinh. */
export const DELETE = api<P>({ permission: "pronunciation.practice" }, async ({ db, user, params }) =>
  NextResponse.json(await deleteWordHistory(db, user.id, params.entryId)),
);
