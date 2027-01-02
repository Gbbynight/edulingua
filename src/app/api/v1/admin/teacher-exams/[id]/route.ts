import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { reviewSchema, reviewShare } from "@/server/services/teacher-exam-release.service";

/** Duyệt, yêu cầu sửa, từ chối hoặc thu hồi đề ở kho chung. */
export const POST = api<{ id: string }>({ permission: "content.moderate" }, async ({ req, db, user, params }) => NextResponse.json(await reviewShare(db, user.id, params.id, reviewSchema.parse(await readJson(req)))));
