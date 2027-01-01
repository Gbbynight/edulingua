"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { apiFetch, ClientApiError, isOutcomeUnknown } from "@/lib/client-api";
import { classifyBulkPreview, type BulkPreview } from "@/lib/exam-bulk";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { useExamSelection } from "./ExamSelection";

type State = "waiting" | "checking" | "ready" | "skipped" | "invalid" | "importing" | "done" | "failed";
type Row = { file: File; state: State; code?: string; note: string; kept?: number; complete?: boolean; /** Đề đã có, chỉ thêm phần Nghe. */ addListening?: boolean; /** Lượt nhập trước mất phản hồi: có thể đề đã được lưu. */ maybeSaved?: boolean };

const LABEL: Record<State, string> = { waiting: "Chờ kiểm tra", checking: "Đang kiểm tra…", ready: "Sẵn sàng", skipped: "Bỏ qua", invalid: "File lỗi", importing: "Đang nhập…", done: "Đã nhập", failed: "Chưa xong" };
const TONE: Record<State, string> = { waiting: "text-ink-muted", checking: "text-ink-muted", ready: "text-[#0A524B]", skipped: "text-ink-muted", invalid: "text-[#8F2A0B]", importing: "text-ink-muted", done: "text-[#0A524B]", failed: "text-[#8F2A0B]" };

/** Mất mạng, hết phiên, không đủ quyền: các file sau cũng sẽ lỗi → dừng lại thay vì thử hết. */
const isFatal = (e: unknown) => e instanceof ClientApiError && [0, 401, 403].includes(e.status);
const messageOf = (e: unknown) => (e instanceof ClientApiError ? e.message : "Có lỗi xảy ra.");

async function checkFile(data: unknown): Promise<{ ok: true; preview: BulkPreview } | { ok: false; errors: string[] }> {
  let res: Response;
  try {
    res = await fetch("/api/v1/admin/exams/import", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  } catch {
    throw new ClientApiError(0, "NETWORK", "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.");
  }
  const body = await res.json().catch(() => null);
  if (res.ok && body) return { ok: true, preview: body as BulkPreview };
  if (res.status === 422 && Array.isArray(body?.errors)) return { ok: false, errors: body.errors };
  throw new ClientApiError(res.status, body?.error?.code ?? `HTTP_${res.status}`, body?.error?.message ?? "Không kiểm tra được file.");
}

/** Nhập nhiều file: kiểm tra lần lượt từng file (chưa ghi gì), rồi nhập các đề mới ở trạng thái Bản nháp và thêm phần Nghe cho các đề đã có. */
export function BulkExamImport({ files, onBusy }: { files: File[]; onBusy: (busy: boolean) => void }) {
  const router = useRouter();
  const { publishable, replace } = useExamSelection();
  const [rows, setRows] = useState<Row[]>(() => files.map((file) => ({ file, state: "waiting", note: "" })));
  const [running, setRunning] = useState<"check" | "import" | null>(null);
  const [stopped, setStopped] = useState<string | null>(null);
  const turn = useRef(0); // rời trang hoặc chọn file khác → vòng lặp cũ dừng, không nhập tiếp ngầm

  const patch = useCallback((i: number, p: Partial<Row>) => setRows((rs) => rs.map((r, k) => (k === i ? { ...r, ...p } : r))), []);

  const check = useCallback(async (current: Row[]) => {
    const mine = ++turn.current;
    setRunning("check"); setStopped(null); onBusy(true);
    // Hai file cùng mã đề trong một lượt: chỉ file đầu được nhập
    const owner = new Map(current.filter((r) => r.code && (r.state === "ready" || r.state === "done")).map((r) => [r.code!, r.file.name]));
    for (const [i, r] of current.entries()) {
      if (r.state !== "waiting" && r.state !== "failed") continue;
      patch(i, { state: "checking", note: "" });
      try {
        let text: string;
        try { text = await r.file.text(); } catch { patch(i, { state: "invalid", note: "Không đọc được file. File có thể đã bị sửa, xóa hoặc chuyển chỗ; hãy chọn lại." }); continue; }
        let data: unknown;
        try { data = JSON.parse(text); } catch { patch(i, { state: "invalid", note: "File không phải JSON hợp lệ." }); continue; }
        const c = await checkFile(data);
        if (mine !== turn.current) return;
        if (!c.ok) { patch(i, { state: "invalid", note: `${c.errors[0]}${c.errors.length > 1 ? ` (và ${c.errors.length - 1} lỗi khác – chọn riêng file này để xem đủ)` : ""}` }); continue; }
        const { code } = c.preview;
        const first = owner.get(code);
        if (first) { patch(i, { state: "skipped", code, note: `Trùng mã đề với file ${first}.` }); continue; }
        const v = classifyBulkPreview(c.preview);
        if (r.maybeSaved && c.preview.codeExists && !v.addListening) {
          const same = v.same;
          owner.set(code, r.file.name);
          router.refresh(); // đề đã có trong bảng nhưng lần tải trước có thể lỗi mạng
          patch(i, { state: "done", code, complete: same && !r.addListening, maybeSaved: false, note: same ? "Đã lưu ở lần nhập trước." : "Có thể đã lưu ở lần nhập trước nhưng khác file này. Xem lại đề trước khi phát hành." });
          continue;
        }
        if (v.ready) owner.set(code, r.file.name);
        patch(i, { state: v.ready ? "ready" : "skipped", code, kept: c.preview.kept, addListening: v.addListening, note: v.note });
      } catch (e) {
        if (mine !== turn.current) return;
        patch(i, { state: "failed", note: messageOf(e) });
        if (isFatal(e)) { setStopped(messageOf(e)); break; }
      }
    }
    if (mine !== turn.current) return;
    setRunning(null); onBusy(false);
  }, [onBusy, patch, router]);

  const importAll = async () => {
    const mine = ++turn.current;
    setRunning("import"); setStopped(null); onBusy(true);
    for (const [i, r] of rows.entries()) {
      if (r.state !== "ready") continue;
      patch(i, { state: "importing" });
      try {
        if (r.addListening) {
          const res = await apiFetch<{ code: string; added: number }>("/api/v1/admin/exams/import?update=1&only=listening", { method: "POST", json: JSON.parse(await r.file.text()) });
          if (mine !== turn.current) return;
          patch(i, { state: "done", note: `Đã thêm ${res.added} câu nghe.` });
          continue;
        }
        const res = await apiFetch<{ code: string; imported: number; duplicates: unknown[] }>(`/api/v1/admin/exams/import?commit=1&expect=${r.kept}`, { method: "POST", json: JSON.parse(await r.file.text()) });
        if (mine !== turn.current) return;
        const dup = res.duplicates.length;
        patch(i, { state: "done", complete: dup === 0, note: dup > 0 ? `${res.imported} câu, đã bỏ ${dup} câu trùng. Xem lại đề này trước khi phát hành.` : `${res.imported} câu.` });
      } catch (e) {
        if (mine !== turn.current) return;
        // Lần trước mất phản hồi nhưng máy chủ vẫn ghi xong
        if (r.addListening && e instanceof ClientApiError && e.code === "NO_CHANGES") { patch(i, { state: "done", note: "Đề đã có phần Nghe này." }); continue; }
        patch(i, { state: "failed", maybeSaved: isOutcomeUnknown(e), note: messageOf(e) });
        if (isFatal(e)) { setStopped(messageOf(e)); break; }
      }
    }
    if (mine !== turn.current) return;
    setRunning(null); onBusy(false);
    router.refresh();
  };

  const initial = useRef(rows);
  useEffect(() => {
    // hoãn một nhịp: cập nhật trạng thái không chạy ngay trong effect
    const t = setTimeout(() => void check(initial.current), 0);
    const counter = turn;
    return () => { clearTimeout(t); counter.current++; onBusy(false); };
  }, [check, onBusy]);

  useEffect(() => {
    if (running !== "import") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [running]);

  const n = (...s: State[]) => rows.filter((r) => s.includes(r.state)).length;
  const settled = rows.length - n("waiting", "checking");
  const ready = n("ready");
  const adding = rows.filter((r) => r.state === "ready" && r.addListening).length;
  const retry = n("waiting", "failed");
  const imported = rows.filter((r) => r.state === "done");
  // Chỉ tính đề đủ câu và còn phát hành được
  const open = new Set(publishable.map((p) => p.code));
  const complete = imported.filter((r) => r.complete && open.has(r.code!)).map((r) => r.code!);

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-nen p-3 text-sm" data-testid="bulk-import">
      <p role="status" data-testid="bulk-import-summary">
        {running === "check" ? <>Đang kiểm tra <strong>{settled}/{rows.length}</strong> file…</>
          : running === "import" ? <>Đang nhập, đã xong <strong>{imported.length}/{imported.length + n("ready", "importing")}</strong> đề. Giữ trang này mở cho đến khi xong.</>
          : <>{rows.length} file · sẵn sàng <strong>{ready}</strong> · đã nhập <strong>{imported.length}</strong> · bỏ qua <strong>{n("skipped")}</strong> · lỗi <strong>{n("invalid", "failed")}</strong></>}
      </p>
      {stopped && <p role="alert" className="flex items-center gap-1 rounded-xl bg-[#FDF0E6] p-3 font-semibold text-[#6B2C08]"><AlertTriangle className="h-4 w-4 shrink-0" aria-hidden /> Đã dừng: {stopped}</p>}
      <ul className="max-h-80 overflow-y-auto rounded-xl bg-surface" tabIndex={0} aria-label="Kết quả từng file">
        {rows.map((r, i) => (
          <li key={i} className="border-b border-ke px-3 py-2 last:border-b-0" data-testid="bulk-import-row">
            <span className="break-all font-bold">{r.file.name}</span>{r.code && <span className="break-all"> · {r.code}</span>} <span className={`font-semibold ${TONE[r.state]}`}>{LABEL[r.state]}</span>
            {r.note && <span className="block break-words text-ink-muted">{r.note}</span>}
          </li>
        ))}
      </ul>
      {!running && (
        <div className="flex flex-wrap gap-2">
          {adding > 0 && (
            <ConfirmAction question={`Thêm phần Nghe cho ${adding} bộ đề đã có${ready > adding ? ` và nhập ${ready - adding} đề mới (Bản nháp)` : ""}? Câu hỏi và kết quả cũ giữ nguyên. Đề đã phát hành thì học sinh thấy phần Nghe ngay.`} confirmLabel="Thêm" disabled={false} onConfirm={importAll} className="btn-primary min-h-11" testId="bulk-import-commit">{ready > adding ? `Thêm phần Nghe cho ${adding} đề, nhập ${ready - adding} đề mới` : `Thêm phần Nghe cho ${adding} đề`}</ConfirmAction>
          )}
          {ready > 0 && adding === 0 && <button type="button" onClick={() => void importAll()} className="btn-primary min-h-11" data-testid="bulk-import-commit">Nhập {ready} đề (Bản nháp)</button>}
          {retry > 0 && <button type="button" onClick={() => void check(rows)} className="btn-ghost min-h-11" data-testid="bulk-import-retry">Kiểm tra lại {retry} file</button>}
          {complete.length > 0 && (
            <button type="button" className="btn-ghost min-h-11" data-testid="bulk-import-select" onClick={() => { replace(complete); document.querySelector('[data-testid="bulk-publish"]')?.scrollIntoView({ block: "center" }); }}>Chọn {complete.length} đề vừa nhập để phát hành</button>
          )}
        </div>
      )}
    </div>
  );
}
