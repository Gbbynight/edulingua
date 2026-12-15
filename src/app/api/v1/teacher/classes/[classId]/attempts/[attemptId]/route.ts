import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { getStudentAttemptForTeacher } from "@/server/services/report.service";

export const GET = api<{ classId: string; attemptId: string }>({ permission: "grading.review_own_class" }, async ({ db, user, params }) => {
  const r = await getStudentAttemptForTeacher(db, user.id, params.classId, params.attemptId);
  return NextResponse.json({ studentName: r.studentName, attempt: r.attempt, exam: { code: r.set.code, title: r.set.title }, questions: r.questions });
});
