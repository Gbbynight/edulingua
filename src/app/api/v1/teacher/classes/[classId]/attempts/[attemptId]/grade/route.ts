import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { essayGradeSchema } from "@/lib/validation";
import { gradeEssay } from "@/server/services/report.service";

/** Giáo viên chấm câu tự luận (Viết) – chỉ học sinh trong lớp mình. */
export const POST = api<{ classId: string; attemptId: string }>({ permission: "grading.review_own_class" }, async ({ req, db, user, params }) => {
  const input = essayGradeSchema.parse(await readJson(req));
  return NextResponse.json(await gradeEssay(db, { id: user.id, fullName: user.fullName }, params.classId, params.attemptId, input));
});
