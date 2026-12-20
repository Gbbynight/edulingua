import { NextResponse } from "next/server";
import { api, ApiError, readJson } from "@/server/http";
import { storyProgressSchema } from "@/lib/validation";
import { addReadingTime, markSentences, openStory } from "@/server/services/story.service";

/**
 * Tiến độ đọc: {event:"open"} khi mở truyện; {sentenceIndex|sentences, via:"view"|"listen"} câu đã xem/đã nghe;
 * {seconds, ageMs?} cộng thời gian đọc (ageMs cho tín hiệu lưu tạm khi mất mạng).
 */
export const POST = api<{ slug: string }>({ permission: "story.read_aloud" }, async ({ req, db, user, params }) => {
  const body = storyProgressSchema.parse(await readJson(req));
  if (body.userId && body.userId !== user.id) throw new ApiError(409, "SESSION_CHANGED", "Phiên đăng nhập đã đổi sang tài khoản khác – tiến độ được giữ lại cho đúng tài khoản.");
  if ("event" in body) return NextResponse.json(await openStory(db, user.id, params.slug, body.ageMs));
  if ("seconds" in body) return NextResponse.json(await addReadingTime(db, user.id, params.slug, body.seconds, new Date(), body.ageMs));
  const list = "sentences" in body ? body.sentences : [body.sentenceIndex];
  return NextResponse.json(await markSentences(db, user.id, params.slug, list, body.via, body.split));
});
