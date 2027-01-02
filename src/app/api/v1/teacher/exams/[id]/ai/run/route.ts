import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { runAi, runSchema } from "@/server/services/teacher-exam-ai.service";

/** AI trả lời một lượt dài nhất khoảng 4 phút rưỡi. */
export const maxDuration = 300;

/** Làm một lượt nhỏ. Kết quả là gợi ý chờ giáo viên duyệt. */
export const POST = api<{ id: string }>({ permission: "exam.author" }, async ({ req, db, user, params }) => NextResponse.json(await runAi(db, user.id, params.id, runSchema.parse(await readJson(req)))));
