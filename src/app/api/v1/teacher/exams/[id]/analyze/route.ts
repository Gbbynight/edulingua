import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { analyzeExam, analyzeSchema } from "@/server/services/teacher-exam.service";

export const maxDuration = 60;

/** Đọc file đã tải (hoặc phần dán), tách câu hỏi và ghép đáp án. Không gọi dịch vụ bên ngoài. */
export const POST = api<{ id: string }>({ permission: "exam.author" }, async ({ req, db, user, params }) => NextResponse.json(await analyzeExam(db, user.id, params.id, analyzeSchema.parse(await readJson(req, 4_000_000)))));
