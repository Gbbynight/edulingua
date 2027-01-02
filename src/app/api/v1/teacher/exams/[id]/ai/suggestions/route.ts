import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { decideAi, decideSchema } from "@/server/services/teacher-exam-ai.service";

/** Ghi lại giáo viên đã dùng hay bỏ qua gợi ý nào. */
export const PATCH = api<{ id: string }>({ permission: "exam.author" }, async ({ req, db, user, params }) => NextResponse.json(await decideAi(db, user.id, params.id, decideSchema.parse(await readJson(req)))));
