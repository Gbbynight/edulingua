"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, CheckCircle2, AlertTriangle } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { ConfirmAction } from "@/components/ui/ConfirmAction";

type Dup = { position: number; prompt: string; reason: "IN_FILE" | "IN_DATABASE"; otherRef: string };
type Preview = { ok: true; code: string; title: string; codeExists: boolean; replaceable: boolean; total: number; kept: number; duplicates: Dup[] } | { ok: false; errors: string[] };

/** Nhập bộ đề từ file JSON: xem trước (lỗi, câu trùng) rồi mới ghi – luôn ở trạng thái Bản nháp. */
export function AdminExamImport() {
  const router = useRouter();
  const [raw, setRaw] = useState<unknown>(null);
  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState<Preview | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const onFile = async (f: File | undefined) => {
    setPreview(null); setMsg(null); setRaw(null);
    if (!f) return;
    setFileName(f.name);
    let data: unknown;
    try { data = JSON.parse(await f.text()); } catch { setPreview({ ok: false, errors: ["File không phải JSON hợp lệ."] }); return; }
    setRaw(data);
    setBusy(true);
    try {
      setPreview(await apiFetch<Preview>("/api/v1/admin/exams/import", { method: "POST", json: data }));
    } catch (e) {
      if (e instanceof ClientApiError && e.status === 422) {
        try { setPreview(await (await fetch("/api/v1/admin/exams/import", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })).json()); } catch { setMsg({ ok: false, text: e.message }); }
      } else setMsg({ ok: false, text: e instanceof ClientApiError ? e.message : "Không kiểm tra được file." });
    } finally { setBusy(false); }
  };

  const commit = async (replace = false) => {
    setBusy(true); setMsg(null);
    try {
      const r = await apiFetch<{ code: string; imported: number }>(`/api/v1/admin/exams/import?commit=1${replace ? "&replace=1" : ""}`, { method: "POST", json: raw });
      setMsg({ ok: true, text: `${replace ? `Đã thay bản nháp ${r.code} bằng ${r.imported} câu mới.` : `Đã nhập ${r.imported} câu vào bộ đề ${r.code} (Bản nháp).`} Hãy trình chiếu để rà soát trước khi phát hành.` });
      setPreview(null); setRaw(null);
      router.refresh();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? e.message : "Nhập không thành công." });
    } finally { setBusy(false); }
  };

  return (
    <section className="flex flex-col gap-3 rounded-2xl bg-surface p-5 shadow-[0_1px_3px_rgb(27_42_74/0.12)]" data-testid="exam-import">
      <h2 className="font-headline text-lg font-semibold">Nhập bộ đề từ file JSON</h2>
      <p className="text-sm text-ink-muted">Theo khuôn trong <code>docs/HSG-IMPORT-FORMAT.md</code>. Hệ thống kiểm tra đủ đáp án, giải thích, lý do sai của từng phương án và bỏ câu trùng (trong file và với đề đã có). Đề mới luôn ở trạng thái Bản nháp.</p>
      <label className="btn-ghost min-h-11 w-fit cursor-pointer">
        <Upload className="h-4 w-4" aria-hidden /> Chọn file .json
        <input type="file" accept="application/json,.json" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; void onFile(f); }} data-testid="exam-import-file" />
      </label>
      {fileName && <p className="text-sm">File: <strong>{fileName}</strong>{busy ? " – đang kiểm tra…" : ""}</p>}
      {preview && !preview.ok && (
        <div role="alert" className="rounded-xl bg-[#FDF0E6] p-3 text-sm text-[#6B2C08]" data-testid="import-errors">
          <p className="flex items-center gap-1 font-bold"><AlertTriangle className="h-4 w-4" aria-hidden /> File chưa đúng khuôn – chưa nhập gì:</p>
          <ul className="mt-1 list-disc pl-5">{preview.errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
        </div>
      )}
      {preview && preview.ok && (
        <div className="flex flex-col gap-2 rounded-xl bg-nen p-3 text-sm" data-testid="import-preview">
          <p><strong>{preview.code}</strong> – {preview.title}</p>
          <p>Tổng {preview.total} câu · sẽ nhập <strong>{preview.kept}</strong> · bỏ <strong>{preview.duplicates.length}</strong> câu trùng</p>
          {preview.duplicates.length > 0 && (
            <ul className="list-disc pl-5" data-testid="import-duplicates">
              {preview.duplicates.map((d) => <li key={d.position}>Câu {d.position} trùng {d.reason === "IN_DATABASE" ? d.otherRef : d.otherRef}: “{d.prompt}”</li>)}
            </ul>
          )}
          {preview.kept === 0 ? (
            <p className="font-bold text-[#6B2C08]">Mọi câu trong file đều trùng với câu đã có – không có gì để nhập.</p>
          ) : preview.codeExists && preview.replaceable ? (
            <>
              <p>Mã đề {preview.code} đang là bản nháp, chưa có dữ liệu của học sinh. Có thể thay bằng file này.</p>
              <ConfirmAction question={`Thay toàn bộ bản nháp ${preview.code}? Bản nháp cũ và nhãn kiến thức đã gắn sẽ bị xóa.`} confirmLabel="Thay bản nháp" disabled={busy} onConfirm={() => commit(true)} className="btn-ghost min-h-11 w-fit" testId="import-replace">Thay bản nháp bằng {preview.kept} câu mới</ConfirmAction>
            </>
          ) : preview.codeExists ? (
            <p className="font-bold text-[#6B2C08]">Mã đề {preview.code} đã có – đổi mã trong file rồi chọn lại (không ghi đè đề cũ).</p>
          ) : (
            <button type="button" onClick={() => commit()} disabled={busy} className="btn-primary min-h-11 w-fit" data-testid="import-commit">Nhập {preview.kept} câu (Bản nháp)</button>
          )}
        </div>
      )}
      {msg && (
        <p role="status" className={`flex items-center gap-1 rounded-xl p-3 text-sm font-semibold ${msg.ok ? "bg-[#DDEFEC] text-[#0A524B]" : "bg-[#FDF0E6] text-[#6B2C08]"}`}>
          {msg.ok ? <CheckCircle2 className="h-4 w-4" aria-hidden /> : <AlertTriangle className="h-4 w-4" aria-hidden />} {msg.text}
        </p>
      )}
    </section>
  );
}

const NEXT: Record<string, { to: string; label: string }[]> = {
  DRAFT: [{ to: "PUBLISHED", label: "Phát hành" }, { to: "ARCHIVED", label: "Lưu trữ" }],
  IN_REVIEW: [{ to: "PUBLISHED", label: "Phát hành" }, { to: "DRAFT", label: "Về bản nháp" }],
  PUBLISHED: [{ to: "DRAFT", label: "Ngừng phát hành" }],
  ARCHIVED: [{ to: "DRAFT", label: "Khôi phục" }],
};

export function ExamStatusActions({ code, status, questions }: { code: string; status: string; questions: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  // rethrow: gọi từ ConfirmAction → ném lỗi tiếp để khung xác nhận giữ nguyên, báo lỗi và cho bấm lại
  const set = async (to: string, rethrow = false) => {
    setBusy(true); setErr(null);
    try { await apiFetch(`/api/v1/admin/exams/${encodeURIComponent(code)}/status`, { method: "PUT", json: { status: to } }); router.refresh(); }
    catch (e) { setErr(e instanceof ClientApiError ? e.message : "Không đổi được trạng thái"); if (rethrow) throw e; }
    finally { setBusy(false); }
  };
  return (
    <>
      {(NEXT[status] ?? []).filter((a) => a.to !== "PUBLISHED" || questions > 0).map((a) =>
        // Lưu trữ / ngừng phát hành ảnh hưởng tới học sinh → hỏi xác nhận trước
        a.to === "ARCHIVED" || (status === "PUBLISHED" && a.to === "DRAFT") ? (
          <ConfirmAction key={a.to} question={a.to === "ARCHIVED" ? "Lưu trữ bộ đề này?" : "Ngừng phát hành? Học sinh sẽ không thấy bộ đề."} confirmLabel={a.label} disabled={busy} onConfirm={() => set(a.to, true)} className="btn-ghost min-h-11" testId={`exam-set-${a.to}`}>{a.label}</ConfirmAction>
        ) : (
          <button key={a.to} type="button" disabled={busy} onClick={() => set(a.to)} className="btn-ghost min-h-11" data-testid={`exam-set-${a.to}`}>{a.label}</button>
        ),
      )}
      {err && <span role="alert" className="text-xs text-error">{err}</span>}
    </>
  );
}
