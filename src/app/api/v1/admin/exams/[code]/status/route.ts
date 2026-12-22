import { NextResponse } from "next/server";
import { z } from "zod";
import { api, clientIp, readJson } from "@/server/http";
import { EXAM_STATUSES, setExamStatus } from "@/server/services/exam-import.service";

/** Quản trị đổi trạng thái bộ đề (duyệt / phát hành / lưu trữ). */
export const PUT = api<{ code: string }>({ permission: "content.moderate" }, async ({ req, db, user, params }) => {
  const b = z.object({ status: z.enum(EXAM_STATUSES) }).strict().parse(await readJson(req));
  return NextResponse.json(await setExamStatus(db, decodeURIComponent(params.code).slice(0, 20), b.status, user.id, clientIp(req)));
});
