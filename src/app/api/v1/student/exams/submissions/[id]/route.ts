import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { answersSchema, saveSubmission } from "@/server/services/teacher-exam-assign.service";

/** Tự lưu câu trả lời (chỉ gửi các câu vừa đổi). */
export const PATCH = api<{ id: string }>({ permission: "exam.take" }, async ({ req, db, user, params }) => NextResponse.json(await saveSubmission(db, user.id, params.id, answersSchema.parse(await readJson(req, 1_000_000)))));
