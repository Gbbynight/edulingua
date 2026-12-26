"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { ConfirmAction } from "@/components/ui/ConfirmAction";

export function StoryStatusButtons({
  storyId, status, title, rightsConfirmed = true, source = null,
}: { storyId: string; status: string; title: string; rightsConfirmed?: boolean; source?: string | null }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);
  const needRights = !rightsConfirmed && status !== "PUBLISHED";
  async function set(next: "PUBLISHED" | "IN_REVIEW" | "ARCHIVED") {
    if (next === "PUBLISHED" && needRights && !confirm) {
      setErr("Hãy đánh dấu xác nhận quyền sử dụng trước khi xuất bản.");
      return;
    }
    setBusy(true);
    setErr(null);
    try {
      await apiFetch(`/api/v1/stories/by-id/${storyId}/status`, { method: "PATCH", json: { status: next, ...(next === "PUBLISHED" && needRights ? { confirmRights: true } : {}) } });
      router.refresh();
    } catch (e) {
      setErr(e instanceof ClientApiError ? e.message : "Không cập nhật được.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {needRights && (
        <label className="flex w-full items-start gap-1.5 text-xs text-ink-muted" data-testid="confirm-rights">
          <input type="checkbox" className="mt-0.5" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} aria-label={`Xác nhận quyền sử dụng ${title}`} />
          <span>Tôi xác nhận nhà trường có quyền sử dụng nội dung này cho học sinh{source ? ` (nguồn: ${source})` : ""}.</span>
        </label>
      )}
      {status !== "PUBLISHED" && <button type="button" disabled={busy} onClick={() => set("PUBLISHED")} className="btn-primary px-3 py-1.5 text-xs" aria-label={`Xuất bản ${title}`}>Xuất bản</button>}
      {status === "PUBLISHED" && <ConfirmAction question="Gỡ xuất bản? Học sinh sẽ không còn thấy truyện." confirmLabel="Gỡ xuất bản" disabled={busy} onConfirm={() => set("IN_REVIEW")} className="btn-ghost px-3 py-1.5 text-xs" ariaLabel={`Gỡ xuất bản ${title}`}>Gỡ xuất bản</ConfirmAction>}
      {status !== "ARCHIVED" && <ConfirmAction question="Lưu trữ truyện này? Học sinh sẽ không còn thấy." confirmLabel="Lưu trữ" disabled={busy} onConfirm={() => set("ARCHIVED")} className="btn-ghost px-3 py-1.5 text-xs text-error" ariaLabel={`Lưu trữ ${title}`}>Lưu trữ</ConfirmAction>}
      {err && <span className="text-xs text-error">{err}</span>}
    </div>
  );
}
