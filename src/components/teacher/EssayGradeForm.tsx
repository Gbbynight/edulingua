"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

type Props = { classId: string; attemptId: string; questionId: string; maxPoints: number; initial?: { score: number; comment: string | null } };

export function EssayGradeForm({ classId, attemptId, questionId, maxPoints, initial }: Props) {
  const router = useRouter();
  const [score, setScore] = useState(initial ? String(initial.score) : "");
  const [comment, setComment] = useState(initial?.comment ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const value = Number(score.replace(",", "."));
      await apiFetch(`/api/v1/teacher/classes/${classId}/attempts/${attemptId}/grade`, { method: "POST", json: { questionId, score: value, comment: comment || undefined } });
      setMsg({ ok: true, text: "Đã lưu điểm bài viết." });
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof ClientApiError ? Object.values(err.details ?? {})[0] ?? err.message : "Không lưu được." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 print:hidden" data-testid="essay-grade-form">
      <div className="flex flex-wrap items-end gap-2">
        <label className="flex flex-col gap-1 text-xs font-bold">
          Điểm (0–{maxPoints}, bước 0,25)
          <input value={score} onChange={(e) => setScore(e.target.value)} inputMode="decimal" className="field w-28 font-mono" required pattern="[0-9]+([.,](0|00|25|5|50|75))?" aria-label="Điểm bài viết" />
        </label>
        <button type="submit" disabled={busy} className="btn-primary px-4 py-2 text-xs"><Save className="h-4 w-4" aria-hidden /> {busy ? "Đang lưu…" : initial ? "Cập nhật điểm" : "Lưu điểm"}</button>
      </div>
      <label className="flex flex-col gap-1 text-xs font-bold">
        Nhận xét cho học sinh
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} maxLength={2000} className="field font-normal" aria-label="Nhận xét" />
      </label>
      {msg && <p role="status" className={`text-xs font-semibold ${msg.ok ? "text-success" : "text-error"}`}>{msg.text}</p>}
    </form>
  );
}
