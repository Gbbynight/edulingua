"use client";
/** Một câu trong ngân hàng đầu vào: xem, sửa, duyệt / trả về chờ duyệt / bỏ. */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Archive, Undo2, Save } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { MarkedText } from "@/components/ui/MarkedText";
import { BANK_FLASH_EVENT } from "./BankFlash";
import { ConfirmAction } from "@/components/ui/ConfirmAction";

export type BankItemView = {
  id: string;
  code: string;
  kind: string;
  difficulty: number;
  prompt: string;
  options: string[] | null;
  answer: { correctIndex?: number; accepted?: string[] };
  explanationVi: string;
  status: string;
  source: string;
};

const STATUS: Record<string, { label: string; cls: string }> = {
  IN_REVIEW: { label: "Chờ duyệt", cls: "bg-amber-50 text-amber-800" },
  PUBLISHED: { label: "Đã duyệt – đang dùng", cls: "bg-emerald-50 text-emerald-800" },
  ARCHIVED: { label: "Đã bỏ", cls: "bg-slate-100 text-slate-600" },
};
const SOURCE: Record<string, string> = { AI_DRAFT: "AI soạn nháp", AI_EDITED: "AI soạn, giáo viên đã sửa", TEACHER: "Giáo viên soạn" };

export function BankItemCard({ item }: { item: BankItemView }) {
  const router = useRouter();
  const [edit, setEdit] = useState(false);
  const [prompt, setPrompt] = useState(item.prompt);
  const [options, setOptions] = useState(item.options ?? []);
  const [ci, setCi] = useState(item.answer.correctIndex ?? 0);
  const [accepted, setAccepted] = useState((item.answer.accepted ?? []).join(" | "));
  const [expl, setExpl] = useState(item.explanationVi);
  const [diff, setDiff] = useState(item.difficulty);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function send(body: Record<string, unknown>, ok: string) {
    setBusy(true);
    setMsg(null);
    try {
      await apiFetch(`/api/v1/placement-bank/items/${item.id}`, { method: "PATCH", json: body });
      setMsg({ ok: true, text: ok });
      // Thông báo ở đầu trang: thẻ này có thể rời danh sách sau khi làm mới (vd câu vừa duyệt không còn "Chờ duyệt")
      window.dispatchEvent(new CustomEvent(BANK_FLASH_EVENT, { detail: ok }));
      setEdit(false);
      router.refresh();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? (Object.values(e.details ?? {})[0] ?? e.message) : "Có lỗi xảy ra." });
    } finally {
      setBusy(false);
    }
  }
  function saveEdits() {
    const body: Record<string, unknown> = { prompt, explanationVi: expl, difficulty: diff };
    if (item.kind === "MCQ") Object.assign(body, { options, correctIndex: ci });
    else body.accepted = accepted.split("|").map((s) => s.trim()).filter(Boolean);
    void send(body, "Đã lưu chỉnh sửa.");
  }
  const st = STATUS[item.status] ?? STATUS.IN_REVIEW;

  return (
    <li className="card p-4" data-testid={`bank-${item.code}`}>
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-mono font-bold">{item.code}</span>
        <span className="chip bg-blue-50 text-aurora-blue">Độ khó {item.difficulty}</span>
        <span className={`chip ${st.cls}`} data-testid="bank-status">{st.label}</span>
        <span className="text-ink-muted">{SOURCE[item.source] ?? item.source}</span>
      </div>
      {!edit ? (
        <>
          <p className="text-sm font-semibold"><MarkedText text={item.prompt} /></p>
          {item.kind === "MCQ" ? (
            <ol className="mt-2 grid gap-1 text-sm sm:grid-cols-2">
              {(item.options ?? []).map((o, k) => (
                <li key={k} className={`rounded-xl px-2 py-1 ${k === item.answer.correctIndex ? "bg-emerald-50 font-bold text-emerald-800" : "bg-slate-50"}`}>
                  {String.fromCharCode(65 + k)}. <MarkedText text={o} /> {k === item.answer.correctIndex && "✓"}
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-2 text-sm">Đáp án chấp nhận: <b>{(item.answer.accepted ?? []).join(" / ")}</b></p>
          )}
          <p className="mt-2 text-xs text-ink-muted">Lời giải: {item.explanationVi}</p>
        </>
      ) : (
        <div className="flex flex-col gap-2">
          <label className="flex flex-col gap-1"><span className="label">Đề</span><textarea className="field min-h-16" value={prompt} onChange={(e) => setPrompt(e.target.value)} /></label>
          {item.kind === "MCQ" ? (
            options.map((o, k) => (
              <div key={k} className="flex items-center gap-2">
                <input type="radio" name={`ci-${item.id}`} checked={ci === k} onChange={() => setCi(k)} aria-label={`Phương án ${k + 1} đúng`} />
                <input className="field" value={o} onChange={(e) => setOptions(options.map((x, j) => (j === k ? e.target.value : x)))} aria-label={`Phương án ${k + 1}`} />
              </div>
            ))
          ) : (
            <label className="flex flex-col gap-1"><span className="label">Đáp án chấp nhận (cách nhau bằng |)</span><input className="field" value={accepted} onChange={(e) => setAccepted(e.target.value)} /></label>
          )}
          <label className="flex flex-col gap-1"><span className="label">Lời giải</span><input className="field" value={expl} onChange={(e) => setExpl(e.target.value)} /></label>
          <label className="flex w-40 flex-col gap-1"><span className="label">Độ khó</span>
            <select className="field" value={diff} onChange={(e) => setDiff(Number(e.target.value))}><option value={1}>1 – dễ</option><option value={2}>2 – vừa</option><option value={3}>3 – khó</option></select>
          </label>
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {edit ? (
          <>
            <button type="button" className="btn-primary py-2" onClick={saveEdits} disabled={busy}><Save className="h-4 w-4" aria-hidden /> Lưu</button>
            <button type="button" className="btn-ghost" onClick={() => setEdit(false)} disabled={busy}>Hủy</button>
          </>
        ) : (
          <>
            {item.status !== "PUBLISHED" && <button type="button" className="btn-primary py-2" onClick={() => send({ status: "PUBLISHED" }, "Đã duyệt – câu sẽ dùng trong bài kiểm tra mới.")} disabled={busy} data-testid="bank-approve"><Check className="h-4 w-4" aria-hidden /> Duyệt</button>}
            <button type="button" className="btn-ghost" onClick={() => setEdit(true)} disabled={busy}>Sửa</button>
            {item.status === "PUBLISHED" && <button type="button" className="btn-ghost" onClick={() => send({ status: "IN_REVIEW" }, "Đã chuyển về chờ duyệt.")} disabled={busy}><Undo2 className="h-4 w-4" aria-hidden /> Bỏ duyệt</button>}
            {item.status !== "ARCHIVED" && <ConfirmAction question="Bỏ câu này khỏi ngân hàng đề?" confirmLabel="Bỏ câu" onConfirm={() => send({ status: "ARCHIVED" }, "Đã bỏ câu này.")} disabled={busy} className="btn-ghost"><Archive className="h-4 w-4" aria-hidden /> Bỏ câu</ConfirmAction>}
          </>
        )}
        {msg && <span className={`text-xs font-bold ${msg.ok ? "text-emerald-700" : "text-red-700"}`}>{msg.text}</span>}
      </div>
    </li>
  );
}
