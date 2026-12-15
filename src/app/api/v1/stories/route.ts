import { NextResponse } from "next/server";
import { api, ApiError, readForm } from "@/server/http";
import { storyUploadSchema } from "@/lib/validation";
import { createStory, listStoriesFor, STORY_AUDIO_MAX_BYTES } from "@/server/services/story.service";

export const GET = api({ permission: "learning.use" }, async ({ db, user }) => NextResponse.json({ stories: await listStoriesFor(db, user) }));

/** Giáo viên/Quản trị tải truyện lên (trạng thái Chờ duyệt). */
export const POST = api({ permission: "content.propose" }, async ({ req, db, user }) => {
  const form = await readForm(req, STORY_AUDIO_MAX_BYTES + 1024 * 1024);
  const field = (k: string) => (typeof form.get(k) === "string" ? (form.get(k) as string) : undefined);
  const input = storyUploadSchema.parse({
    title: field("title"), titleVi: field("titleVi"), readingLevel: field("readingLevel"), cefrRange: field("cefrRange"),
    summaryVi: field("summaryVi"), body: field("body"), source: field("source"), rightsConfirmed: field("rightsConfirmed") === "true",
  });
  const file = form.get("audio");
  let audio: { data: Buffer; mime: string } | null = null;
  if (file && typeof file !== "string" && file.size > 0) {
    if (file.size > STORY_AUDIO_MAX_BYTES) throw new ApiError(413, "TOO_LARGE", "File audio tối đa 25 MB.", { audio: "File audio tối đa 25 MB." });
    audio = { data: Buffer.from(await file.arrayBuffer()), mime: file.type };
  }
  return NextResponse.json(await createStory(db, user, input, audio), { status: 201 });
});
