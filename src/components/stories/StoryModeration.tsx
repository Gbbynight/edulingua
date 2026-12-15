"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, ClientApiError } from "@/lib/client-api";

export function StoryStatusButtons({ storyId, status, title }: { storyId: string; status: string; title: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  async function set(next: "PUBLISHED" | "IN_REVIEW" | "ARCHIVED") {
    setBusy(true);
    setErr(null);
    try {
      await apiFetch(`/api/v1/stories/by-id/${storyId}/status`, { method: "PATCH", json: { status: next } });
      router.refresh();
    } catch (e) {
      setErr(e instanceof ClientApiError ? e.message : "Không cập nhật được.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {status !== "PUBLISHED" && <button type="button" disabled={busy} onClick={() => set("PUBLISHED")} className="btn-primary px-3 py-1.5 text-xs" aria-label={`Xuất bản ${title}`}>Xuất bản</button>}
      {status === "PUBLISHED" && <button type="button" disabled={busy} onClick={() => set("IN_REVIEW")} className="btn-ghost px-3 py-1.5 text-xs" aria-label={`Gỡ xuất bản ${title}`}>Gỡ xuất bản</button>}
      {status !== "ARCHIVED" && <button type="button" disabled={busy} onClick={() => set("ARCHIVED")} className="btn-ghost px-3 py-1.5 text-xs text-error" aria-label={`Lưu trữ ${title}`}>Lưu trữ</button>}
      {err && <span className="text-xs text-error">{err}</span>}
    </div>
  );
}
