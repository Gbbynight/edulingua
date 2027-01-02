import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { startSubmission } from "@/server/services/teacher-exam-assign.service";

/** Bắt đầu hoặc làm tiếp bài thầy cô giao. */
export const POST = api<{ id: string }>({ permission: "exam.take" }, async ({ db, user, params }) => NextResponse.json(await startSubmission(db, user.id, params.id)));
