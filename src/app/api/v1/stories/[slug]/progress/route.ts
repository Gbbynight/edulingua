import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { storyProgressSchema } from "@/lib/validation";
import { addReadingTime, markSentenceRead, openStory } from "@/server/services/story.service";

/** Tiến độ đọc: {event:"open"} khi mở truyện, {sentenceIndex} khi đọc xong một câu, {seconds} cộng thời gian đọc. */
export const POST = api<{ slug: string }>({ permission: "story.read_aloud" }, async ({ req, db, user, params }) => {
  const body = storyProgressSchema.parse(await readJson(req));
  if ("event" in body) return NextResponse.json(await openStory(db, user.id, params.slug));
  if ("seconds" in body) return NextResponse.json(await addReadingTime(db, user.id, params.slug, body.seconds));
  return NextResponse.json(await markSentenceRead(db, user.id, params.slug, body.sentenceIndex));
});
