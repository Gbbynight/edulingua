import { api, clientIp } from "@/server/http";
import { teacherRecordingAudio } from "@/server/services/story-exercise.service";

/** Giáo viên nghe bản ghi của học sinh thuộc lớp mình – có ghi nhật ký truy cập. */
export const GET = api<{ classId: string; recordingId: string }>({ permission: "grading.review_own_class" }, async ({ req, db, user, params }) => {
  const wav = await teacherRecordingAudio(db, { id: user.id, fullName: user.fullName }, params.classId, "reading", params.recordingId, clientIp(req));
  return new Response(new Uint8Array(wav), { headers: { "Content-Type": "audio/wav", "Cache-Control": "private, no-store" } });
});
