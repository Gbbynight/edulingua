"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/client-api";
import { givenExamDraftKey } from "@/lib/local-drafts";

/** Còn câu trả lời trên máy này mà máy chủ không nhận vì bài đã khóa: báo thật, để em biết vì sao thiếu câu. */
export function LateNotice({ userId, id }: { userId: string; id: string }) {
  const key = givenExamDraftKey(userId, id);
  const [missed, setMissed] = useState(0);
  useEffect(() => {
    void (async () => {
      try {
        const draft = JSON.parse(localStorage.getItem(key) ?? "null") as Record<string, unknown> | null;
        if (!draft) return;
        const r = await apiFetch<{ missed: number }>(`/api/v1/student/exams/submissions/${id}/submit`, { method: "POST", json: { answers: draft } });
        if (r.missed) setMissed(r.missed);
        else localStorage.removeItem(key);
      } catch { /* mất mạng hoặc trình duyệt chặn bộ nhớ: lần mở sau thử lại */ }
    })();
  }, [id, key]);
  if (!missed) return null;
  return (
    <div role="alert" className="flex flex-col items-start gap-3 rounded-2xl bg-warning-container p-4 text-on-warning-container" data-testid="late-notice">
      <p>Có {missed} câu em làm hoặc sửa lúc mất mạng, gửi tới sau khi bài đã khóa nên không được tính điểm. Em báo thầy cô nếu cần.</p>
      <button type="button" className="btn-ghost bg-white" onClick={() => { try { localStorage.removeItem(key); } catch { /* bỏ qua */ } setMissed(0); }}>Em đã hiểu</button>
    </div>
  );
}
