import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { getTeacherLesson, lessonUpdateSchema, setLessonStatus, updateLesson } from "@/server/services/lesson.service";

type P = { id: string };

export const GET = api<P>({ permission: "lesson.author" }, async ({ db, user, params }) => NextResponse.json(await getTeacherLesson(db, user.id, params.id)));

/** Lưu thông tin chung + toàn bộ câu hỏi (kèm version để chống ghi đè). */
export const PUT = api<P>({ permission: "lesson.author" }, async ({ req, db, user, params }) => {
  const input = lessonUpdateSchema.parse(await readJson(req, 400_000));
  return NextResponse.json(await updateLesson(db, user.id, params.id, input));
});

const statusSchema = z.object({ status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]) });

/** Xuất bản / chuyển về nháp / lưu trữ. */
export const PATCH = api<P>({ permission: "lesson.author" }, async ({ req, db, user, params }) => {
  const { status } = statusSchema.parse(await readJson(req));
  return NextResponse.json(await setLessonStatus(db, user.id, params.id, status));
});
