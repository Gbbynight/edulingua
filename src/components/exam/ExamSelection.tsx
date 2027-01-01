"use client";
import { createContext, useContext, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { apiFetch, ClientApiError, isOutcomeUnknown } from "@/lib/client-api";
import { chunk, MAX_BULK_PUBLISH } from "@/lib/exam-bulk";
import { ENTRANCE_GRADE } from "@/lib/exam-grade";
import { ConfirmAction } from "@/components/ui/ConfirmAction";

type Publishable = { code: string; grade: number };
type Selection = { publishable: Publishable[]; selected: ReadonlySet<string>; toggle: (code: string) => void; replace: (codes: string[]) => void; remove: (codes: string[]) => void };
const Ctx = createContext<Selection | null>(null);

/** Giữ danh sách đề đang chọn, dùng chung cho bảng bộ đề, khung nhập file và thanh phát hành. */
export function ExamSelectionProvider({ publishable, children }: { publishable: Publishable[]; children: React.ReactNode }) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const value = useMemo<Selection>(
    () => ({
      publishable,
      selected,
      toggle: (code) => setSelected((s) => { const n = new Set(s); if (!n.delete(code)) n.add(code); return n; }),
      replace: (codes) => setSelected(new Set(codes)),
      remove: (codes) => setSelected((s) => { const n = new Set(s); for (const c of codes) n.delete(c); return n; }),
    }),
    [publishable, selected],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useExamSelection() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useExamSelection must be used inside ExamSelectionProvider");
  return c;
}

export function ExamSelectBox({ code }: { code: string }) {
  const { selected, toggle } = useExamSelection();
  return (
    <label className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center">
      <input type="checkbox" className="h-5 w-5" checked={selected.has(code)} onChange={() => toggle(code)} aria-label={`Chọn ${code} để phát hành`} data-testid="exam-select" />
    </label>
  );
}

const SHOWN = 6;

/** Phát hành nhiều đề: chọn theo lớp, chọn tất cả hoặc tích từng đề trong bảng, rồi xác nhận một lần. */
export function BulkPublishBar() {
  const router = useRouter();
  const { publishable, selected, replace, remove } = useExamSelection();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string; skipped: { code: string; reason: string }[] } | null>(null);
  // Chỉ tính đề còn phát hành được: đề vừa đổi trạng thái hoặc đã bị thay thì tự rời khỏi danh sách
  const chosen = publishable.filter((r) => selected.has(r.code)).map((r) => r.code);
  const grades = [...new Set(publishable.map((r) => r.grade))].sort((a, b) => a - b);
  const pick = (codes: string[]) => { setMsg(null); replace(codes); };

  const publish = async () => {
    if (chosen.length === 0) return;
    setBusy(true); setMsg(null);
    const published: string[] = [];
    const skipped: { code: string; reason: string }[] = [];
    let error: string | null = null;
    let unknown = false; // máy chủ có thể đã phát hành nhưng phản hồi không về tới
    try {
      for (const codes of chunk(chosen, MAX_BULK_PUBLISH)) {
        const r = await apiFetch<{ published: string[]; skipped: { code: string; reason: string }[] }>("/api/v1/admin/exams/publish", { method: "PUT", json: { codes } });
        published.push(...r.published);
        skipped.push(...r.skipped);
      }
    } catch (e) {
      error = e instanceof ClientApiError ? e.message : "Phát hành không thành công.";
      unknown = isOutcomeUnknown(e);
    }
    remove(published);
    setMsg({ ok: !error && skipped.length === 0, text: unknown ? `Chưa rõ kết quả: ${error} Xem cột Trạng thái trong bảng trước khi bấm lại.` : `Đã phát hành ${published.length}/${chosen.length} đề.${error ? ` ${error}` : ""}`, skipped });
    setBusy(false);
    router.refresh();
  };

  if (publishable.length === 0 && !msg) return null;
  return (
    <section className="flex flex-col gap-3 rounded-2xl bg-surface p-5 shadow-[0_1px_3px_rgb(27_42_74/0.12)]" data-testid="bulk-publish">
      <h2 className="font-headline text-lg font-semibold">Phát hành nhiều đề</h2>
      {publishable.length > 0 && (
        <>
          <p className="text-sm text-ink-muted">Có {publishable.length} đề chưa phát hành. Chọn nhanh ở đây hoặc tích từng đề trong bảng bên dưới.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-ghost min-h-11" disabled={busy} onClick={() => pick(publishable.map((r) => r.code))} data-testid="bulk-select-all">Chọn tất cả ({publishable.length})</button>
            {grades.length > 1 && grades.map((g) => {
              const codes = publishable.filter((r) => r.grade === g).map((r) => r.code);
              return <button key={g} type="button" className="btn-ghost min-h-11" disabled={busy} onClick={() => pick(codes)} data-testid={`bulk-select-grade-${g}`}>{g === ENTRANCE_GRADE ? "Vào 10" : `Lớp ${g}`} ({codes.length})</button>;
            })}
            <button type="button" className="btn-ghost min-h-11" disabled={busy || chosen.length === 0} onClick={() => pick([])} data-testid="bulk-select-none">Bỏ chọn</button>
          </div>
          <p className="break-words text-sm" data-testid="bulk-selected">
            Đã chọn <strong>{chosen.length}</strong> đề{chosen.length > 0 && <>: {chosen.slice(0, SHOWN).join(", ")}{chosen.length > SHOWN && ` và ${chosen.length - SHOWN} đề khác`}</>}
          </p>
          <ConfirmAction question={`Phát hành ${chosen.length} đề đã chọn? Học sinh sẽ thấy ngay các đề này.`} confirmLabel="Phát hành" disabled={busy || chosen.length === 0} onConfirm={publish} className="btn-primary min-h-11 w-fit disabled:opacity-50" testId="bulk-publish-button">Phát hành {chosen.length} đề</ConfirmAction>
        </>
      )}
      {msg && (
        <div role="status" className={`rounded-xl p-3 text-sm ${msg.ok ? "bg-[#DDEFEC] text-[#0A524B]" : "bg-[#FDF0E6] text-[#6B2C08]"}`} data-testid="bulk-publish-result">
          <p className="flex items-center gap-1 font-semibold">{msg.ok ? <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden /> : <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden />} {msg.text}</p>
          {msg.skipped.length > 0 && <ul className="mt-1 list-disc pl-5">{msg.skipped.map((s) => <li key={s.code}>{s.code}: {s.reason}</li>)}</ul>}
        </div>
      )}
    </section>
  );
}
