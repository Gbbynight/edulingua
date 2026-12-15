import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { storyProgressSchema } from "@/lib/validation";
import { markSentenceRead } from "@/server/services/story.service";

export const POST = api<{ slug: string }>({ permission: "story.read_aloud" }, async ({ req, db, user, params }) => {
  const { sentenceIndex } = storyProgressSchema.parse(await readJson(req));
  return NextResponse.json(await markSentenceRead(db, user.id, params.slug, sentenceIndex));
});
