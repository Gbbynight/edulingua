"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, Pencil } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { RUBRIC, type RetellRubric } from "@/lib/story-exercises";

type Initial = { rubric: RetellRubric | null; rating?: number | null; comment: string; reviewer: string | null; at: string };

/** Rubric 4 tiêu chí (1–4) + nhận xét cho phần kể lại; chỉnh sửa được sau khi lưu. */
export function StoryReviewForm({ classId, attemptId, initial }: { classId: string; attemptId: string; initial?: Initial }) {
  const router = useRouter();
  const [editing, setEditing] = useState(!initial);
  const [rubric, setRubric] = useState<Partial<RetellRubric>>(initial?.rubric ?? {});
  const [comment, setComment] = useState(initial?.comment ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const complete = RUBRIC.every((c) => rubric[c.key]);
  const total = RUBRIC.reduce((n, c) => n + (rubric[c.key] ?? 0), 0);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!complete) {
      setMsg({ ok: false, text: "Chọn mức điểm cho đủ 4 tiêu chí." });
      return;
    }
    setBusy(true);
    setMsg(null);
    try {
      await apiFetch(`/api/v1/teacher/classes/${classId}/story-attempts/${attemptId}/review`, { method: "POST", json: { rubric, comment } });
      setMsg({ ok: true, text: "Đã lưu nhận xét – học sinh sẽ thấy trên trang truyện." });
      setEditing(false);
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof ClientApiError ? (Object.values(err.details ?? {})[0] ?? err.message) : "Không lưu được." });
    } finally {
      setBusy(false);
    }
  }

  if (!editing) {
    return (
      <div className="flex flex-col gap-2 rounded-xl border border-violet-200 bg-violet-50 p-3 text-sm" data-testid="story-review-view">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-bold text-violet-900">Đã nhận xét{initial?.reviewer ? ` – ${initial.reviewer}` : ""} • {total ? `Rubric ${total}/16` : initial?.rating ? `${initial.rating}/5 sao (đánh giá trước v0.8.3)` : "Rubric –"}</p>
          <button type="button" onClick={() => setEditing(true)} className="btn-ghost px-3 py-1.5 text-xs" data-testid="edit-review"><Pencil className="h-3.5 w-3.5" aria-hidden /> Sửa nhận xét</button>
        </div>
        {RUBRIC.every((c) => rubric[c.key]) && (
          <ul className="grid grid-cols-1 gap-1 text-xs sm:grid-cols-2">
            {RUBRIC.map((c) => <li key={c.key}><b>{c.label}:</b> {rubric[c.key]}/4</li>)}
          </ul>
        )}
        {comment && <p className="whitespace-pre-line text-violet-950">{comment}</p>}
        {msg && <p role="status" className={`text-xs font-semibold ${msg.ok ? "text-success" : "text-error"}`}>{msg.text}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={save} className="flex flex-col gap-3 rounded-xl border border-violet-200 bg-violet-50 p-3" data-testid="story-review-form">
      <p className="text-sm font-bold text-violet-900">Đánh giá phần kể lại theo rubric (mỗi tiêu chí 1–4) • Tổng: <span className="font-mono" data-testid="rubric-total">{total}/16</span></p>
      {RUBRIC.map((c) => (
        <fieldset key={c.key} className="flex flex-col gap-1.5">
          <legend className="text-xs font-bold">{c.label}</legend>
          <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-4" role="radiogroup" aria-label={c.label}>
            {c.levels.map((desc, i) => (
              <button key={i} type="button" role="radio" aria-checked={rubric[c.key] === i + 1} aria-label={`${c.label}: mức ${i + 1}`}
                onClick={() => setRubric((r) => ({ ...r, [c.key]: i + 1 }))}
                className={`rounded-lg border px-2 py-1.5 text-left text-[11px] leading-snug ${rubric[c.key] === i + 1 ? "border-violet-500 bg-white font-semibold ring-2 ring-violet-300" : "border-violet-100 bg-white/70 hover:border-violet-300"}`}>
                <span className="font-mono font-bold">{i + 1}</span> – {desc}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      <label className="flex flex-col gap-1 text-xs font-bold">
        Nhận xét cho học sinh
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} maxLength={2000} className="field text-sm font-normal" aria-label="Nhận xét" />
      </label>
      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={busy} className="btn-primary px-4 py-2 text-xs"><Save className="h-4 w-4" aria-hidden /> {busy ? "Đang lưu…" : initial ? "Cập nhật nhận xét" : "Lưu nhận xét"}</button>
        {initial && <button type="button" onClick={() => setEditing(false)} className="btn-ghost px-4 py-2 text-xs">Hủy</button>}
      </div>
      {msg && <p role="status" className={`text-xs font-semibold ${msg.ok ? "text-success" : "text-error"}`}>{msg.text}</p>}
    </form>
  );
}
