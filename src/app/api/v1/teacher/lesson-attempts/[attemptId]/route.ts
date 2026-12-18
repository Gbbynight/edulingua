import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { gradeLessonAttempt, gradeLessonSchema } from "@/server/services/lesson.service";

type P = { attemptId: string };

/** Giáo viên chấm phần tự luận và nhận xét một lượt làm bài học. */
export const PATCH = api<P>({ permission: "lesson.author" }, async ({ req, db, user, params }) => {
  const input = gradeLessonSchema.parse(await readJson(req));
  return NextResponse.json(await gradeLessonAttempt(db, user.id, params.attemptId, input));
});
