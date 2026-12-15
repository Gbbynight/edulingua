"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Save } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

export function StoryReviewForm({ classId, attemptId, initial }: { classId: string; attemptId: string; initial?: { rating: number; comment: string } }) {
  const router = useRouter();
  const [rating, setRating] = useState(initial?.rating ?? 0);
  const [comment, setComment] = useState(initial?.comment ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      await apiFetch(`/api/v1/teacher/classes/${classId}/story-attempts/${attemptId}/review`, { method: "POST", json: { rating, comment } });
      setMsg({ ok: true, text: "Đã lưu nhận xét – học sinh sẽ thấy trên trang truyện." });
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof ClientApiError ? (Object.values(err.details ?? {})[0] ?? err.message) : "Không lưu được." });
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={save} className="flex flex-col gap-2 rounded-xl border border-violet-200 bg-violet-50 p-3" data-testid="story-review-form">
      <div className="flex items-center gap-2 text-sm font-bold">
        Đánh giá:
        <span role="radiogroup" aria-label="Số sao" className="flex">
          {[1, 2, 3, 4, 5].map((i) => (
            <button key={i} type="button" role="radio" aria-checked={rating === i} aria-label={`${i} sao`} onClick={() => setRating(i)} className="p-0.5">
              <Star className={`h-5 w-5 ${i <= rating ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} aria-hidden />
            </button>
          ))}
        </span>
      </div>
      <label className="flex flex-col gap-1 text-xs font-bold">
        Nhận xét cho học sinh
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} maxLength={2000} className="field text-sm font-normal" aria-label="Nhận xét" />
      </label>
      <button type="submit" disabled={busy} className="btn-primary self-start px-4 py-2 text-xs"><Save className="h-4 w-4" aria-hidden /> {busy ? "Đang lưu…" : initial ? "Cập nhật nhận xét" : "Lưu nhận xét"}</button>
      {msg && <p role="status" className={`text-xs font-semibold ${msg.ok ? "text-success" : "text-error"}`}>{msg.text}</p>}
    </form>
  );
}
