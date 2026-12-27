"use client";
import { useState } from "react";
import Link from "next/link";
import { Eye, PencilLine } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { MarkedText, StructureText } from "@/components/ui/MarkedText";
import { ExplanationDetailView } from "@/components/exam/ExplanationDetail";
import { correctLabel } from "@/lib/exam-labels";
import type { ExplanationDetail, QuestionAnswer } from "@/server/db/schema";

type Solution = { options: string[] | null; answer: QuestionAnswer; explanationVi: string; explanationDetail: ExplanationDetail | null; assistedUntil: string };

const vnTime = (iso: string) => new Date(iso).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });

/**
 * Câu đang cần ôn ở Kho câu sai: đáp án, lời giải thu gọn mặc định (không có trong HTML trang).
 * "Tự làm lại" → phiên ôn một câu. "Xem đáp án và lời giải" → máy chủ ghi nhận lượt hỗ trợ rồi mới trả lời giải.
 */
export function MistakeSolution({ questionId, paused, assistedActive }: { questionId: string; paused: boolean; assistedActive: boolean }) {
  const [sol, setSol] = useState<Solution | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [msg, setMsg] = useState("");
  if (paused)
    return <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-[#7A3409]" data-testid="mistake-paused">Em đang làm dở bộ đề chứa câu này. Nộp bài xong mới xem được đáp án và lời giải.</p>;
  const reveal = async () => {
    setState("loading");
    try {
      const r = await apiFetch<{ solution: Solution }>("/api/v1/review/reveal", { method: "POST", body: JSON.stringify({ questionId }) });
      setSol(r.solution);
      setState("idle");
    } catch (e) {
      setState("error");
      setMsg(e instanceof ClientApiError ? e.message : "Mất kết nối – chưa xem được lời giải. Em thử lại nhé.");
    }
  };
  if (sol)
    return (
      <div className="flex flex-col gap-3" data-testid="mistake-solution">
        <p>Đáp án đúng: <strong className="text-success"><MarkedText text={correctLabel(sol.options, sol.answer)} /></strong></p>
        <p className="rounded-xl bg-slate-50 px-4 py-3">💡 <StructureText text={sol.explanationVi} /></p>
        {sol.explanationDetail && <ExplanationDetailView detail={sol.explanationDetail} options={sol.options} />}
        <p className="font-sans text-sm text-ink-muted" data-testid="assist-note">
          Em vừa xem lời giải nên lượt ôn câu này trước {vnTime(sol.assistedUntil)} được tính là <strong>có hỗ trợ</strong> (ghi nhận nhưng không tăng mốc ghi nhớ).
        </p>
      </div>
    );
  return (
    <div className="flex flex-col gap-3 font-sans" data-testid="mistake-collapsed">
      <p className="text-sm text-ink-muted">Câu này đang cần ôn – đáp án và lời giải được thu gọn để em thử tự làm trước.{assistedActive ? " Em đã xem lời giải gần đây, lượt ôn lúc này là lượt có hỗ trợ." : ""}</p>
      <div className="flex flex-wrap gap-2">
        <Link href={`/student/review/session?q=${questionId}`} className="btn-primary" data-testid="mistake-retry"><PencilLine className="h-4 w-4" aria-hidden /> Tự làm lại</Link>
        <button type="button" className="btn-ghost" onClick={reveal} disabled={state === "loading"} data-testid="mistake-reveal">
          <Eye className="h-4 w-4" aria-hidden /> {state === "loading" ? "Đang tải…" : "Xem đáp án và lời giải"}
        </button>
      </div>
      {state === "error" && <p role="alert" className="text-sm text-error">{msg}</p>}
    </div>
  );
}

/** Đưa câu cũ đã khắc phục vào lịch ôn. */
export function EnrollButton({ questionId }: { questionId: string }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  if (state === "done") return <span className="chip bg-emerald-50 text-emerald-800" data-testid="enroll-done">Đã đưa vào lịch ôn</span>;
  return (
    <span className="flex flex-col items-start gap-1">
      <button
        type="button"
        className="btn-ghost"
        disabled={state === "loading"}
        data-testid="enroll"
        onClick={async () => {
          setState("loading");
          try {
            await apiFetch("/api/v1/review/enroll", { method: "POST", body: JSON.stringify({ questionId }) });
            setState("done");
          } catch (e) {
            setState("error");
            setMsg(e instanceof ClientApiError ? e.message : "Mất kết nối – chưa lưu được. Em thử lại nhé.");
          }
        }}
      >
        {state === "loading" ? "Đang lưu…" : "Đưa vào lịch ôn"}
      </button>
      {state === "error" && <span role="alert" className="text-sm text-error">{msg}</span>}
    </span>
  );
}
