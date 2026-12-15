import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { storyReviewSchema } from "@/lib/validation";
import { reviewStoryAttempt } from "@/server/services/story-exercise.service";

export const POST = api<{ classId: string; attemptId: string }>({ permission: "grading.review_own_class" }, async ({ req, db, user, params }) => {
  const input = storyReviewSchema.parse(await readJson(req));
  return NextResponse.json(await reviewStoryAttempt(db, { id: user.id, fullName: user.fullName }, params.classId, params.attemptId, input));
});
