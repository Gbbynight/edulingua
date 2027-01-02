import { NextResponse } from "next/server";
import { api, ApiError } from "@/server/http";
import { putFilePart } from "@/server/services/teacher-exam.service";
import { PART_BYTES } from "@/lib/teacher-exam/uploads";

/** Một phần (tối đa 1 MB) của file đang tải lên. Thân yêu cầu là dữ liệu nhị phân. */
export const PUT = api<{ id: string }>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  const sp = req.nextUrl.searchParams;
  if (Number(req.headers.get("content-length") ?? 0) > PART_BYTES) throw new ApiError(413, "TOO_LARGE", "Phần file gửi lên quá lớn.");
  const data = Buffer.from(await req.arrayBuffer());
  return NextResponse.json(await putFilePart(db, user.id, params.id, { uploadId: sp.get("uploadId") ?? "", index: Number(sp.get("index")), total: Number(sp.get("total")), data }));
});
