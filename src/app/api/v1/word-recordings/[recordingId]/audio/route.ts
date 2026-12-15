import { api } from "@/server/http";
import { wordRecordingAudio } from "@/server/services/pronunciation.service";

export const GET = api<{ recordingId: string }>({ permission: "pronunciation.practice" }, async ({ db, user, params }) => {
  const wav = await wordRecordingAudio(db, user.id, params.recordingId);
  return new Response(new Uint8Array(wav), { headers: { "Content-Type": "audio/wav", "Cache-Control": "private, no-store" } });
});
