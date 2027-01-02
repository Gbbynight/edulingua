import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { gradeSchema, gradeSubmission } from "@/server/services/teacher-exam-assign.service";

/** Giáo viên chấm câu tự luận, câu nói hoặc điều chỉnh điểm từng câu. */
export const POST = api<{ id: string }>({ permission: "grading.review_own_class" }, async ({ req, db, user, params }) => NextResponse.json(await gradeSubmission(db, user.id, params.id, gradeSchema.parse(await readJson(req, 1_000_000)))));
