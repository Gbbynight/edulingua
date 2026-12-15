import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { retryWordRecording } from "@/server/services/pronunciation.service";
import { getPronunciationAssessor } from "@/server/ai/pronunciation";

export const POST = api<{ recordingId: string }>({ permission: "pronunciation.practice" }, async ({ db, user, params }) =>
  NextResponse.json({ recording: await retryWordRecording(db, user.id, params.recordingId, getPronunciationAssessor()) }),
);
