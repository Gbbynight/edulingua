import { NextResponse } from "next/server";
import { api, ApiError } from "@/server/http";
import { putTalkPart } from "@/server/services/discover.service";
import { TALK_CHUNK_BYTES } from "@/lib/chunked-upload";

/** Một phần (≤ 1 MB) của bài nói – thân yêu cầu là dữ liệu nhị phân. Xem src/lib/chunked-upload.ts. */
export const PUT = api<{ slug: string }>({ permission: "discover.talk" }, async ({ req, user }) => {
  const sp = req.nextUrl.searchParams;
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > TALK_CHUNK_BYTES) throw new ApiError(413, "TOO_LARGE", "Mỗi phần tối đa 1 MB.");
  const data = Buffer.from(await req.arrayBuffer());
  if (data.length > TALK_CHUNK_BYTES) throw new ApiError(413, "TOO_LARGE", "Mỗi phần tối đa 1 MB.");
  const r = await putTalkPart(user.id, { uploadId: sp.get("uploadId") ?? "", startedAt: Number(sp.get("startedAt")), index: Number(sp.get("index")), total: Number(sp.get("total")), data });
  return NextResponse.json(r);
});
