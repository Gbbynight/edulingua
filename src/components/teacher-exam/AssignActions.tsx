"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, Eye, Inbox, RefreshCw, RotateCcw, Trash2 } from "lucide-react";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { apiFetch } from "@/lib/client-api";
import { type Mode, type Reveal } from "@/lib/teacher-exam/assign";
import { toLocalInput } from "@/lib/teacher-exam/time";
import { errorText } from "@/lib/teacher-exam/upload-client";
import { LimitsFields, limitsBody, type Limits } from "./LimitsFields";

type A = { id: string; mode: string; durationMinutes: number | null; maxAttempts: number | null; opensAt: string | null; dueAt: string | null; revealWhen: string; instructions: string | null; closed: boolean; revealed: boolean; /** Chưa em nào vào làm: hủy giao được. */ untouched: boolean };

/** Các việc thầy cô làm với bài đã giao: đổi hạn, thu bài, công bố đáp án, dùng bản đề mới. */
export function AssignActions({ a, newVersion }: { a: A; newVersion: number | null }) {
  const router = useRouter();
  const [edit, setEdit] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [l, setL] = useState<Limits>({ duration: a.durationMinutes ? String(a.durationMinutes) : "", attempts: a.maxAttempts ? String(a.maxAttempts) : "", opensAt: toLocalInput(a.opensAt), dueAt: toLocalInput(a.dueAt), revealWhen: a.revealWhen as Reveal, instructions: a.instructions ?? "" });
  async function act(json: unknown) {
    setErr(null);
    setBusy(true);
    try {
      await apiFetch(`/api/v1/teacher/exam-assignments/${a.id}`, { method: "PATCH", json });
      setEdit(false);
      if ((json as { action: string }).action === "cancel") return router.push("/teacher/assigned");
      router.refresh();
    } catch (e) {
      setErr(errorText(e));
    }
    setBusy(false);
  }
  return (
    <div className="flex flex-col gap-4">
      {newVersion !== null && !a.revealed && (
        <div className="flex flex-col items-start gap-2 rounded-2xl bg-info-container p-4 text-on-info-container" data-testid="new-version">
          <p>Thầy cô đã sửa đề sau khi giao. Lớp vẫn đang làm bản cũ. Chuyển sang bản mới thì chỉ các lượt làm bắt đầu từ lúc đó dùng bản mới, bài và điểm đã có giữ nguyên.</p>
          <ConfirmAction question="Các lượt làm mới sẽ dùng bản đề vừa sửa. Tiếp tục?" confirmLabel="Dùng bản mới" className="btn-ghost bg-white" disabled={busy} onConfirm={() => act({ action: "upgrade", version: newVersion })} testId="upgrade"><RefreshCw className="h-4 w-4" aria-hidden /> Dùng bản đề mới nhất</ConfirmAction>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {!a.closed && <button type="button" className="btn-ghost" aria-expanded={edit} onClick={() => setEdit(!edit)} data-testid="edit-limits"><CalendarClock className="h-4 w-4" aria-hidden /> Đổi thời hạn</button>}
        {!a.closed && <ConfirmAction question={`Thu bài ngay? Em nào đang làm sẽ được nộp với các câu đã trả lời.${a.mode === "TEST" && a.revealWhen === "AFTER_SUBMIT" ? " Thu xong, các em đã nộp xem được đáp án ngay." : ""}`} confirmLabel="Thu bài" className="btn-ghost" disabled={busy} onConfirm={() => act({ action: "close" })} testId="close"><Inbox className="h-4 w-4" aria-hidden /> Thu bài</ConfirmAction>}
        {a.closed && !a.revealed && <button type="button" className="btn-ghost" disabled={busy} onClick={() => void act({ action: "reopen" })} data-testid="reopen"><RotateCcw className="h-4 w-4" aria-hidden /> Mở lại bài</button>}
        {a.untouched && <ConfirmAction question="Hủy lần giao này? Bài sẽ biến mất khỏi danh sách của học sinh. Đề của thầy cô vẫn còn." confirmLabel="Hủy giao" className="btn-ghost" disabled={busy} onConfirm={() => act({ action: "cancel" })} testId="cancel-assign"><Trash2 className="h-4 w-4" aria-hidden /> Hủy giao</ConfirmAction>}
        {!a.revealed && <ConfirmAction question="Công bố đáp án cho cả lớp? Bài sẽ được thu và không mở lại được." confirmLabel="Công bố" className="btn-ghost" disabled={busy} onConfirm={() => act({ action: "reveal" })} testId="reveal"><Eye className="h-4 w-4" aria-hidden /> Công bố đáp án</ConfirmAction>}
      </div>
      {err && <p role="alert" className="rounded-2xl bg-error-container p-3 font-bold text-on-error-container">{err}</p>}
      {edit && !a.closed && (
        <form className="card flex flex-col gap-4 p-4" onSubmit={(e) => { e.preventDefault(); void act({ action: "edit", limits: limitsBody(l) }); }}>
          <LimitsFields value={l} mode={a.mode as Mode} onChange={(p) => setL((x) => ({ ...x, ...p }))} />
          <p className="text-sm text-ink-muted">Em nào đang làm cũng theo thời hạn mới ngay khi lưu.</p>
          <div className="flex gap-2"><button className="btn-primary" disabled={busy} data-testid="save-limits">{busy ? "Đang lưu…" : "Lưu thời hạn"}</button><button type="button" className="btn-ghost" onClick={() => setEdit(false)}>Hủy</button></div>
        </form>
      )}
    </div>
  );
}
