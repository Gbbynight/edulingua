import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { assignExam, assignExamSchema } from "@/server/services/teacher-exam-assign.service";

/** Giao đề cho lớp. Gửi lại cùng `clientKey` → trả về lần giao đã tạo. */
export const POST = api<{ id: string }>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  const r = await assignExam(db, user.id, params.id, assignExamSchema.parse(await readJson(req)));
  return NextResponse.json(r, { status: r.created ? 201 : 200 });
});
