"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { apiFetch } from "@/lib/client-api";
import { errorText } from "@/lib/teacher-exam/upload-client";

/** Nút duyệt đề vào kho chung. Trả lại, từ chối, thu hồi đều phải ghi lý do. */
export function ShareReview({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [err, setErr] = useState<string | null>(null);
  async function act(decision: string) {
    setErr(null);
    try {
      await apiFetch(`/api/v1/admin/teacher-exams/${id}`, { method: "POST", json: { decision, note } });
      setNote("");
      router.refresh();
    } catch (e) {
      setErr(errorText(e));
    }
  }
  if (status !== "PENDING" && status !== "PUBLISHED") return null;
  return (
    <section className="card flex flex-col gap-3 p-4" aria-label="Duyệt đề">
      <label className="flex flex-col gap-1"><span className="label">{status === "PENDING" ? "Góp ý hoặc lý do (bắt buộc khi trả lại hay từ chối)" : "Lý do thu hồi"}</span><textarea className="field" rows={3} maxLength={2000} value={note} onChange={(e) => setNote(e.target.value)} data-testid="rv-note" /></label>
      <div className="flex flex-wrap gap-2">
        {status === "PENDING" ? (
          <>
            <ConfirmAction question="Đưa đề vào kho chung? Mọi học sinh sẽ làm được đề này." confirmLabel="Duyệt" className="btn-primary" onConfirm={() => act("PUBLISH")} testId="rv-publish">Duyệt, đưa vào kho chung</ConfirmAction>
            <button type="button" className="btn-ghost" onClick={() => void act("CHANGES")} data-testid="rv-changes">Yêu cầu chỉnh sửa</button>
            <button type="button" className="btn-ghost" onClick={() => void act("REJECT")} data-testid="rv-reject">Từ chối</button>
          </>
        ) : <ConfirmAction question="Thu hồi đề khỏi kho chung? Bài học sinh đã làm vẫn giữ." confirmLabel="Thu hồi" className="btn-ghost" onConfirm={() => act("WITHDRAW")} testId="rv-withdraw">Thu hồi khỏi kho chung</ConfirmAction>}
      </div>
      {err && <p role="alert" className="font-bold text-error">{err}</p>}
    </section>
  );
}
