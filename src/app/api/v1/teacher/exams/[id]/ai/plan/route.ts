import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { planAi, planSchema } from "@/server/services/teacher-exam-ai.service";

/** Số câu sẽ xử lý, chi phí dự kiến, cách chia lượt. Không gọi AI, không tốn tiền. */
export const POST = api<{ id: string }>({ permission: "exam.author" }, async ({ req, db, user, params }) => NextResponse.json(await planAi(db, user.id, params.id, planSchema.parse(await readJson(req)))));
