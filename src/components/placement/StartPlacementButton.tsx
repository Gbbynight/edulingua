"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ClipboardCheck } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

export function StartPlacementButton({ label }: { label: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function go() {
    setBusy(true);
    setErr(null);
    try {
      const r = await apiFetch<{ id: string }>("/api/v1/placement", { method: "POST" });
      router.push(`/student/placement/${r.id}`);
    } catch (e) {
      setErr(e instanceof ClientApiError ? e.message : "Chưa bắt đầu được, em thử lại nhé.");
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-col gap-2">
      <button type="button" className="btn-primary self-start" onClick={go} disabled={busy} data-testid="placement-start">
        <ClipboardCheck className="h-4 w-4" aria-hidden /> {busy ? "Đang tạo bài…" : label}
      </button>
      {err && <p role="alert" className="text-xs font-bold text-red-700">{err}</p>}
    </div>
  );
}
