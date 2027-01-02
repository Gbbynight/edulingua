import { api } from "@/server/http";
import { recordingAudio } from "@/server/services/teacher-exam-assign.service";

/** Nghe lại câu nói: chính học sinh hoặc giáo viên đã giao bài. */
export const GET = api<{ id: string }>({}, async ({ db, user, params }) => {
  const wav = await recordingAudio(db, user, params.id);
  return new Response(new Uint8Array(wav), { headers: { "Content-Type": "audio/wav", "Cache-Control": "private, no-store", "Content-Length": String(wav.length) } });
});
