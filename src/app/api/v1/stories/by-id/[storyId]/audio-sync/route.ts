import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { getSpeechTimingProvider, ttsVoice } from "@/server/ai/speech-timing";
import { alignStoryAudio, createTtsAudio } from "@/server/services/story-sync.service";

/** Gọi dịch vụ giọng nói có thể mất vài chục giây với truyện dài. */
export const maxDuration = 60;

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("tts"), replace: z.boolean().default(false) }),
  z.object({ action: z.literal("align") }),
]);

/** Tạo mốc thời gian từng từ: "tts" = tạo giọng đọc Azure (WordBoundary); "align" = căn audio đã tải lên. Lưu lại, dùng cho mọi lần nghe. */
export const POST = api<{ storyId: string }>({ permission: "story.audio_sync" }, async ({ req, db, user, params }) => {
  const body = schema.parse(await readJson(req));
  const provider = getSpeechTimingProvider();
  if (body.action === "tts") return NextResponse.json(await createTtsAudio(db, user, params.storyId, { provider, voice: ttsVoice(), replace: body.replace }));
  return NextResponse.json(await alignStoryAudio(db, user, params.storyId, { provider }));
});
