import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { answersSchema } from "@/lib/lessons";
import { getLessonForStudent, submitLesson, submitLessonSchema } from "@/server/services/lesson.service";

type P = { id: string };

export const GET = api<P>({ permission: "lesson.take" }, async ({ db, user, params }) => NextResponse.json(await getLessonForStudent(db, user.id, params.id)));

/** Nộp bài: chấm ở máy chủ, trả kết quả kèm đáp án và lời giải của lượt này. */
export const POST = api<P>({ permission: "lesson.take" }, async ({ req, db, user, params }) => {
  const body = submitLessonSchema.parse(await readJson(req, 200_000));
  const answers = answersSchema.parse(body.answers);
  return NextResponse.json(await submitLesson(db, user.id, params.id, { answers, version: body.version, durationSeconds: body.durationSeconds }), { status: 201 });
});
