"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

/** Hạn mặc định: 3 ngày sau, 20:00 giờ máy người dùng (định dạng datetime-local). */
function defaultDue() {
  const d = new Date(Date.now() + 3 * 86_400_000);
  d.setHours(20, 0, 0, 0);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

type Option = { value: string; label: string };

export function CreateAssignmentForm({ classId, resources }: { classId: string; resources: Record<string, Option[]> }) {
  const router = useRouter();
  const [f, setF] = useState(() => ({ title: "", module: "SPEAKING", resourceRef: resources.SPEAKING?.[0]?.value ?? "", dueAt: defaultDue(), instructions: "" }));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      await apiFetch(`/api/v1/teacher/classes/${classId}/assignments`, {
        method: "POST",
        json: { ...f, dueAt: new Date(f.dueAt).toISOString(), resourceRef: f.resourceRef || undefined, instructions: f.instructions || undefined },
      });
      setMsg({ ok: true, text: "Đã giao bài cho lớp." });
      setF((p) => ({ ...p, title: "", instructions: "" }));
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof ClientApiError ? Object.values(err.details ?? {})[0] ?? err.message : "Có lỗi xảy ra." });
    } finally {
      setBusy(false);
    }
  }

  const opts = resources[f.module] ?? [];
  return (
    <form onSubmit={submit} className="card flex flex-col gap-3 p-5" aria-labelledby="assign-h">
      <h2 id="assign-h" className="font-headline text-base font-extrabold">Giao bài tập &amp; đặt hạn nộp</h2>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="as-title" className="label">Tên bài tập</label>
        <input id="as-title" className="field" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} required minLength={3} maxLength={160} />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="as-module" className="label">Phân hệ</label>
          <select id="as-module" className="field" value={f.module} onChange={(e) => setF({ ...f, module: e.target.value, resourceRef: resources[e.target.value]?.[0]?.value ?? "" })}>
            <option value="LESSONS">Bài học của thầy cô</option>
            <option value="SPEAKING">Luyện nói AI</option>
            <option value="STORIES">Kho truyện</option>
            <option value="HSG">Ôn luyện HSG</option>
            <option value="DICTIONARY">Từ điển IPA</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="as-ref" className="label">Học liệu</label>
          <select id="as-ref" className="field" value={f.resourceRef} onChange={(e) => setF({ ...f, resourceRef: e.target.value })} disabled={opts.length === 0}>
            {opts.length === 0 && <option value="">(Không cần chọn)</option>}
            {opts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="as-due" className="label">Hạn nộp</label>
        <input id="as-due" type="datetime-local" className="field" value={f.dueAt} onChange={(e) => setF({ ...f, dueAt: e.target.value })} required />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="as-ins" className="label">Hướng dẫn (không bắt buộc)</label>
        <textarea id="as-ins" rows={3} className="field" value={f.instructions} onChange={(e) => setF({ ...f, instructions: e.target.value })} maxLength={2000} />
      </div>
      <button type="submit" disabled={busy} className="btn-primary"><Send className="h-4 w-4" aria-hidden /> {busy ? "Đang giao…" : "Giao bài"}</button>
      {msg && <p role="status" className={`text-xs font-semibold ${msg.ok ? "text-success" : "text-error"}`}>{msg.text}</p>}
    </form>
  );
}
