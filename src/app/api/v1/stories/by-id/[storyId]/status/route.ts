import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { storyStatusSchema } from "@/lib/validation";
import { setStoryStatus } from "@/server/services/story.service";

export const PATCH = api<{ storyId: string }>({ permission: "content.moderate" }, async ({ req, db, user, params }) => {
  const { status, confirmRights } = storyStatusSchema.parse(await readJson(req));
  return NextResponse.json(await setStoryStatus(db, user, params.storyId, status, { confirmRights }));
});
