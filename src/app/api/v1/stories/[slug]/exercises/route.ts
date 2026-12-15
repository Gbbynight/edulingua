import { NextResponse } from "next/server";
import { api, ApiError, readForm } from "@/server/http";
import { storyAnswersSchema } from "@/lib/validation";
import { getStoryExercises, submitStoryExercises } from "@/server/services/story-exercise.service";

type P = { slug: string };

export const GET = api<P>({ permission: "story.read_aloud" }, async ({ db, user, params }) => NextResponse.json(await getStoryExercises(db, user.id, params.slug)));

/** Nộp bài tập truyện (multipart: answers JSON, retellText, retellAudio WAV tùy chọn). */
export const POST = api<P>({ permission: "story.read_aloud" }, async ({ req, db, user, params }) => {
  const form = await readForm(req, 4 * 1024 * 1024);
  let raw: unknown;
  try {
    raw = JSON.parse(String(form.get("answers") ?? "{}"));
  } catch {
    throw new ApiError(400, "BAD_JSON", "Dữ liệu bài làm không hợp lệ.");
  }
  const answers = storyAnswersSchema.parse(raw);
  const audio = form.get("retellAudio");
  const retellWav = audio && typeof audio !== "string" && audio.size > 0 ? Buffer.from(await audio.arrayBuffer()) : null;
  const retellText = typeof form.get("retellText") === "string" ? (form.get("retellText") as string) : null;
  return NextResponse.json(await submitStoryExercises(db, user.id, params.slug, { answers, retellText, retellWav }), { status: 201 });
});
