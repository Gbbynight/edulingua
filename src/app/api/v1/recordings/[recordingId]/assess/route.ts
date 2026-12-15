import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { retryAssessment } from "@/server/services/story.service";
import { getPronunciationAssessor } from "@/server/ai/pronunciation";

export const POST = api<{ recordingId: string }>({ permission: "story.read_aloud" }, async ({ db, user, params }) =>
  NextResponse.json({ recording: await retryAssessment(db, user.id, params.recordingId, getPronunciationAssessor()) }),
);
