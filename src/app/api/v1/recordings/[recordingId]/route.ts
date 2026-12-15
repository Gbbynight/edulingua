import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { deleteRecording } from "@/server/services/story.service";

/** Học sinh xóa bản ghi đọc truyện của chính mình. */
export const DELETE = api<{ recordingId: string }>({ permission: "story.read_aloud" }, async ({ db, user, params }) =>
  NextResponse.json(await deleteRecording(db, user.id, params.recordingId)),
);
