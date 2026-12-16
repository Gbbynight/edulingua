import { NextResponse } from "next/server";
import { z } from "zod";
import { api, ApiError, readJson } from "@/server/http";
import { reviewNotebookEntry } from "@/server/services/dictionary.service";

const body = z.object({
  entryId: z.uuid("Mã từ không hợp lệ"),
  remembered: z.boolean(),
  /** Thời điểm học sinh bấm (gửi lại sau khi mất mạng) – dùng để chống áp dụng trùng. */
  reviewedAt: z.iso.datetime().optional(),
  userId: z.uuid().optional(),
});

export const POST = api({ permission: "notebook.manage_own" }, async ({ req, db, user }) => {
  const { entryId, remembered, reviewedAt, userId } = body.parse(await readJson(req));
  if (userId && userId !== user.id) throw new ApiError(409, "SESSION_CHANGED", "Phiên đăng nhập đã đổi sang tài khoản khác – kết quả ôn được giữ lại cho đúng tài khoản.");
  const r = await reviewNotebookEntry(db, user.id, entryId, remembered, reviewedAt ? new Date(reviewedAt) : undefined);
  return NextResponse.json({ stage: r.stage, nextReviewAt: r.nextReviewAt.toISOString(), applied: r.applied });
});
