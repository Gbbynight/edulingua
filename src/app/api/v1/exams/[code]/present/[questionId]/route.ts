import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { revealQuestion } from "@/server/services/exam-import.service";

/** Trình chiếu: đáp án + giải thích của 1 câu, chỉ khi giáo viên bấm "Hiện". Học sinh: 403. */
export const GET = api<{ code: string; questionId: string }>({ permission: "exam.present" }, async ({ db, params }) => {
  const r = await revealQuestion(db, decodeURIComponent(params.code).slice(0, 20), params.questionId);
  return NextResponse.json(r, { headers: { "Cache-Control": "no-store" } });
});
