import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { createExam, createSchema, listExams } from "@/server/services/teacher-exam.service";

/** Danh sách đề của chính giáo viên (không kèm nội dung và đáp án). */
export const GET = api({ permission: "exam.author" }, async ({ db, user }) => NextResponse.json({ exams: await listExams(db, user.id) }));

/** Tạo bản thảo. Gửi lại cùng `clientKey` (bấm hai lần, rớt mạng) → trả về đề đã tạo, không tạo thêm. */
export const POST = api({ permission: "exam.author" }, async ({ req, db, user }) => {
  const r = await createExam(db, user.id, createSchema.parse(await readJson(req)));
  return NextResponse.json(r, { status: r.created ? 201 : 200 });
});
