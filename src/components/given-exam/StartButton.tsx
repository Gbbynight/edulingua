"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PlayCircle } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

export function StartButton({ id, label }: { id: string; label: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function go() {
    if (busy) return;
    setBusy(true);
    setErr(null);
    try {
      router.push(`/exam/giao/${(await apiFetch<{ submissionId: string }>(`/api/v1/student/exams/${id}/start`, { method: "POST" })).submissionId}`);
    } catch (e) {
      setErr(e instanceof ClientApiError ? e.message : "Chưa vào được bài. Em thử lại nhé.");
      setBusy(false);
      router.refresh();
    }
  }
  return (
    <div className="flex flex-col items-start gap-2">
      <button type="button" className="btn-quest" disabled={busy} onClick={() => void go()} data-testid="start"><PlayCircle className="h-5 w-5" aria-hidden /> {busy ? "Đang mở bài…" : label}</button>
      {err && <p role="alert" className="font-bold text-error">{err}</p>}
    </div>
  );
}
