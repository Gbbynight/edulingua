import { NextResponse } from "next/server";
import { api, ApiError, readJson } from "@/server/http";
import { finishRecording, putRecordingPart, recordingDoneSchema } from "@/server/services/teacher-exam-assign.service";
import { TALK_CHUNK_BYTES } from "@/lib/chunked-upload";

type P = { id: string; questionId: string };
/** Gửi từng phần bản ghi (≤ 1 MB mỗi phần). */
export const PUT = api<P>({ permission: "exam.take" }, async ({ req, db, user, params }) => {
  if (Number(req.headers.get("content-length") ?? 0) > TALK_CHUNK_BYTES) throw new ApiError(413, "TOO_LARGE", "Phần bản ghi gửi lên quá lớn.");
  const q = req.nextUrl.searchParams;
  return NextResponse.json(await putRecordingPart(db, user.id, params.id, params.questionId, { uploadId: q.get("uploadId") ?? "", index: Number(q.get("index") ?? -1), total: Number(q.get("total") ?? 0), data: Buffer.from(await req.arrayBuffer()) }));
});
/** Ghép các phần thành bản ghi của câu. */
export const POST = api<P>({ permission: "exam.take" }, async ({ req, db, user, params }) => NextResponse.json(await finishRecording(db, user.id, params.id, params.questionId, recordingDoneSchema.parse(await readJson(req)))));
