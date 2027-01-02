"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Plus } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

export function JoinClassForm({ compact = false, collapsible = false }: { compact?: boolean; /** Đã có lớp thì thu gọn, bấm mới mở. */ collapsible?: boolean }) {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(!(collapsible && compact));
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      const r = await apiFetch<{ className: string }>("/api/v1/classes/join", { method: "POST", json: { code } });
      setMsg({ ok: true, text: `Đã tham gia lớp ${r.className}.` });
      setCode("");
      router.refresh();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof ClientApiError ? err.message : "Có lỗi xảy ra." });
    } finally {
      setBusy(false);
    }
  }

  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-bold text-[#1a589f]" data-testid="join-more">
        <Plus className="h-5 w-5" aria-hidden /> Tham gia thêm lớp
      </button>
    );
  return (
    <form onSubmit={submit} className={`flex flex-col gap-2 ${compact ? "" : "rounded-2xl border border-slate-200 p-4"}`} aria-label="Tham gia lớp bằng mã">
      <label htmlFor="join-code" className="label flex items-center gap-1.5">
        <KeyRound className="h-3.5 w-3.5" aria-hidden /> {compact ? "Tham gia thêm lớp" : "Nhập mã lớp từ giáo viên"}
      </label>
      <div className="flex gap-2">
        <input
          id="join-code"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="VD: HSG8A1EL"
          maxLength={12}
          autoComplete="off"
          className="field font-mono uppercase"
          required
        />
        <button type="submit" disabled={busy || code.length < 6} className="btn-primary shrink-0 px-4 py-2.5 text-xs">
          {busy ? "Đang gửi…" : "Tham gia lớp"}
        </button>
      </div>
      {msg && (
        <p role="status" className={`text-xs font-semibold ${msg.ok ? "text-success" : "text-error"}`}>
          {msg.text}
        </p>
      )}
    </form>
  );
}
