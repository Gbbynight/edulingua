import { api, clientIp } from "@/server/http";
import { talkAudio } from "@/server/services/discover.service";

/** Nghe bài nói: chủ bài, giáo viên lớp có học sinh đó, quản trị viên (kiểm tra trong service; giáo viên/QTV được ghi nhật ký). */
export const GET = api<{ id: string }>({}, async ({ req, db, user, params }) => {
  const wav = await talkAudio(db, { id: user.id, role: user.role }, params.id, clientIp(req));
  return new Response(new Uint8Array(wav), { headers: { "Content-Type": "audio/wav", "Cache-Control": "private, no-store" } });
});
