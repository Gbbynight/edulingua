import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { deleteWordRecording } from "@/server/services/pronunciation.service";

export const DELETE = api<{ recordingId: string }>({ permission: "pronunciation.practice" }, async ({ db, user, params }) =>
  NextResponse.json(await deleteWordRecording(db, user.id, params.recordingId)),
);
