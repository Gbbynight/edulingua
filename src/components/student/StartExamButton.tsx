"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlayCircle } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

export function StartExamButton({ code, resume }: { code: string; resume: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function start() {
    setBusy(true);
    setError(null);
    try {
      const r = await apiFetch<{ attemptId: string }>(`/api/v1/exams/${encodeURIComponent(code)}/attempts`, { method: "POST" });
      router.push(`/exam/${r.attemptId}`);
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Không bắt đầu được, thử lại.");
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-col gap-2">
      <button type="button" onClick={start} disabled={busy} className="btn-quest self-start px-6">
        <PlayCircle className="h-5 w-5" aria-hidden /> {busy ? "Đang mở phòng thi…" : resume ? "Tiếp tục bài đang làm" : "Bắt đầu làm bài"}
      </button>
      {error && <p role="alert" className="text-sm font-semibold text-error">{error}</p>}
    </div>
  );
}
