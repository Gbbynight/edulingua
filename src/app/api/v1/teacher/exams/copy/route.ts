import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { copyExam, copySchema } from "@/server/services/teacher-exam.service";

/** Nhân bản một đề của mình, hoặc một đề đã phát hành trong kho EduLingua, thành bản thảo mới. */
export const POST = api({ permission: "exam.author" }, async ({ req, db, user }) => {
  const r = await copyExam(db, user.id, copySchema.parse(await readJson(req, 4_000_000)));
  return NextResponse.json(r, { status: r.created ? 201 : 200 });
});
