import { api } from "@/server/http";
import { getRecordingAudio } from "@/server/services/story.service";

/** Chỉ chủ bản ghi nghe lại được (file giải mã ở server). */
export const GET = api<{ recordingId: string }>({ permission: "story.read_aloud" }, async ({ db, user, params }) => {
  const wav = await getRecordingAudio(db, user.id, params.recordingId);
  return new Response(new Uint8Array(wav), { headers: { "Content-Type": "audio/wav", "Cache-Control": "private, no-store" } });
});
