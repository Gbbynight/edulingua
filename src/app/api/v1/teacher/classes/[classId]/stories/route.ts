import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { classStoryReport } from "@/server/services/story-exercise.service";

/** Kết quả đọc truyện của lớp – theo trang (?page=1&pageSize=50, tối đa 200 học sinh/trang). */
export const GET = api<{ classId: string }>({ permission: "grading.review_own_class" }, async ({ req, db, user, params }) => {
  const q = req.nextUrl.searchParams;
  const pageSize = Math.min(Number(q.get("pageSize")) || 50, 200);
  return NextResponse.json(await classStoryReport(db, user.id, params.classId, { page: Number(q.get("page")) || 1, pageSize }));
});
