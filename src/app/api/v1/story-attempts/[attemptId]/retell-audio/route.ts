import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { deleteOwnRetellAudio, ownRetellAudio } from "@/server/services/story-exercise.service";

type P = { attemptId: string };

export const GET = api<P>({ permission: "story.read_aloud" }, async ({ db, user, params }) => {
  const wav = await ownRetellAudio(db, user.id, params.attemptId);
  return new Response(new Uint8Array(wav), { headers: { "Content-Type": "audio/wav", "Cache-Control": "private, no-store" } });
});

export const DELETE = api<P>({ permission: "story.read_aloud" }, async ({ db, user, params }) => NextResponse.json(await deleteOwnRetellAudio(db, user.id, params.attemptId)));
