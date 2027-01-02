"use client";
import { useState } from "react";
import { Share2, Undo2 } from "lucide-react";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { apiFetch } from "@/lib/client-api";
import { SHARE_VI } from "@/lib/teacher-exam/assign";
import { errorText } from "@/lib/teacher-exam/upload-client";

/** Đề nghị đưa đề lên kho chung, xem góp ý của người duyệt, rút đề đang chờ. */
export function ShareBox({ examId, share, note, getVersion, disabled }: { examId: string; share: string | null; note: string | null; getVersion: () => Promise<number | null>; disabled: boolean }) {
  const [status, setStatus] = useState(share);
  const [err, setErr] = useState<string | null>(null);
  const [same, setSame] = useState(false);
  const url = `/api/v1/teacher/exams/${examId}/share`;
  const run = async (f: () => Promise<void>) => {
    setErr(null);
    setSame(false);
    try {
      await f();
    } catch (e) {
      setErr(errorText(e));
    }
  };
  const s = status ? SHARE_VI[status] : null;
  return (
    <div className="card flex flex-col items-start gap-3 p-4">
      <h3 className="font-headline text-lg font-bold">Kho đề chung</h3>
      <p>Đề được duyệt sẽ để học sinh tự luyện và giáo viên khác nhân bản. Đề gốc vẫn là của thầy cô.</p>
      {s && <p><span className={`chip ${s.cls}`} data-testid="share-status">{s.label}</span></p>}
      {note && (status === "CHANGES" || status === "REJECTED" || status === "WITHDRAWN") && <p className="whitespace-pre-line break-words"><strong>Ý kiến của người duyệt:</strong> {note}</p>}
      {status === "PENDING" ? (
        <button type="button" className="btn-ghost" onClick={() => void run(async () => { setStatus((await apiFetch<{ status: string | null }>(url, { method: "DELETE" })).status); })} data-testid="share-cancel"><Undo2 className="h-4 w-4" aria-hidden /> Rút lại đề nghị</button>
      ) : (
        <ConfirmAction question="Gửi bản đề đang xem cho quản trị viên duyệt?" confirmLabel="Gửi duyệt" className="btn-ghost" disabled={disabled} testId="share-request"
          onConfirm={() => run(async () => {
            const version = await getVersion();
            if (version === null) return setErr("Chưa lưu được đề nên chưa gửi. Hãy thử lại sau ít phút.");
            const next = (await apiFetch<{ status: string }>(url, { method: "POST", json: { version } })).status;
            setSame(next === "PUBLISHED");
            setStatus(next);
          })}><Share2 className="h-4 w-4" aria-hidden /> {status === "PUBLISHED" ? "Gửi duyệt bản mới" : "Đề nghị đưa lên kho chung"}</ConfirmAction>
      )}
      {same && <p role="status" className="font-bold">Đề chưa có thay đổi so với bản đang ở kho chung.</p>}
      {err && <p role="alert" className="font-bold text-error">{err}</p>}
    </div>
  );
}
