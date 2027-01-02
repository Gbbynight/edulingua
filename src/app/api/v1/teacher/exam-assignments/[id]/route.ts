import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { assignActionSchema, changeAssignment } from "@/server/services/teacher-exam-assign.service";

/** Đổi thời hạn, thu bài, mở lại, công bố đáp án, dùng phiên bản mới. */
export const PATCH = api<{ id: string }>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  await changeAssignment(db, user.id, params.id, assignActionSchema.parse(await readJson(req)));
  return NextResponse.json({ ok: true });
});
