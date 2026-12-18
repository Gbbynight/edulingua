import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { createLesson, lessonMetaSchema, listTeacherLessons } from "@/server/services/lesson.service";

export const GET = api({ permission: "lesson.author" }, async ({ db, user }) => NextResponse.json({ lessons: await listTeacherLessons(db, user.id) }));

/** Tạo bài học nháp (chỉ thông tin chung; câu hỏi thêm trong trình soạn). */
export const POST = api({ permission: "lesson.author" }, async ({ req, db, user }) => {
  const input = lessonMetaSchema.parse(await readJson(req));
  return NextResponse.json(await createLesson(db, user.id, input), { status: 201 });
});
