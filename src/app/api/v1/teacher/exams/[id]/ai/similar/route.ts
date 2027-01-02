import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { createSimilar, similarSchema } from "@/server/services/teacher-exam-ai.service";

/** Tạo bản nháp giữ khung đề này để AI soạn câu mới. Không gọi AI. */
export const POST = api<{ id: string }>({ permission: "exam.author" }, async ({ req, db, user, params }) => NextResponse.json(await createSimilar(db, user.id, params.id, similarSchema.parse(await readJson(req)))));
