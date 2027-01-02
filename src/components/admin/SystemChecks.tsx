"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, AlertTriangle, Loader2, PlugZap } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

type Item = { id: "storage" | "speech" | "translator" | "llm" | "schema"; title: string; ok: boolean; detail: string; fix: string[] };

/** Thẻ trạng thái từng dịch vụ + nút kiểm tra kết nối thật (không hiển thị khóa). */
export function SystemChecks({ items }: { items: Item[] }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [live, setLive] = useState<Record<string, { ok: boolean; message: string }>>({});
  async function check(id: string) {
    setBusy(id);
    try {
      const r = await apiFetch<{ ok: boolean; message: string }>("/api/v1/admin/system-check", { method: "POST", json: { target: id } });
      setLive((l) => ({ ...l, [id]: r }));
    } catch (e) {
      setLive((l) => ({ ...l, [id]: { ok: false, message: e instanceof ClientApiError ? e.message : "Không kiểm tra được." } }));
    } finally {
      setBusy(null);
    }
  }
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((it) => (
        <section key={it.id} className={`flex flex-col gap-2 rounded-2xl border bg-white p-4 ${it.ok ? "border-emerald-200" : "border-amber-300"}`} data-testid={`check-${it.id}`} data-ok={it.ok}>
          <h2 className="flex items-center gap-2 font-headline text-base font-bold">
            {it.ok ? <CheckCircle2 className="h-5 w-5 text-success" aria-hidden /> : <AlertTriangle className="h-5 w-5 text-warning" aria-hidden />}
            {it.title}
          </h2>
          <p className="text-sm">{it.detail}</p>
          {!it.ok && it.fix.length > 0 && (
            <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
              <p className="mb-1 font-bold">Cách khắc phục</p>
              <ol className="list-decimal space-y-1 pl-4">{it.fix.map((f) => <li key={f}>{f}</li>)}</ol>
            </div>
          )}
          {it.ok && it.id !== "schema" && (
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className="btn-ghost px-3 py-1.5 text-xs" disabled={busy !== null} onClick={() => void check(it.id)} data-testid={`live-${it.id}`}>
                {busy === it.id ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <PlugZap className="h-4 w-4" aria-hidden />} Kiểm tra kết nối thật
              </button>
              {live[it.id] && <span role="status" className={`text-xs font-semibold ${live[it.id].ok ? "text-success" : "text-error"}`} data-testid={`live-result-${it.id}`}>{live[it.id].message}</span>}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

/** Bật/tắt cho học sinh xem bản dịch tham khảo chưa duyệt. */
export function DraftTranslationToggle({ value }: { value: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [checked, setChecked] = useState(value);
  const [err, setErr] = useState<string | null>(null);
  async function toggle(v: boolean) {
    setBusy(true);
    setErr(null);
    setChecked(v); // phản hồi ngay; lỗi thì trả lại như cũ
    try {
      await apiFetch("/api/v1/admin/settings", { method: "PUT", json: { key: "translations.showDrafts", value: v } });
      router.refresh();
    } catch (e) {
      setChecked(!v);
      setErr(e instanceof ClientApiError ? e.message : "Không lưu được.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-col gap-1">
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" className="mt-1" checked={checked} disabled={busy} onChange={(e) => void toggle(e.target.checked)} data-testid="toggle-draft-translations" />
        <span>
          <b>Cho học sinh xem bản dịch tham khảo (chưa được giáo viên duyệt)</b>
          <br />
          <span className="text-xs text-ink-muted">Mặc định TẮT: học sinh chỉ thấy bản dịch đã duyệt. Khi bật, bản chưa duyệt hiện kèm nhãn “bản dịch tham khảo”.</span>
        </span>
      </label>
      {err && <p className="text-xs text-error">{err}</p>}
    </div>
  );
}
