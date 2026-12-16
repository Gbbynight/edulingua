"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CloudOff, RefreshCw } from "lucide-react";
import { createProgressQueue, type QueueStatus } from "@/lib/progress-queue";
import { setOfflineUser } from "@/lib/offline-packs";

/**
 * Đồng bộ tiến độ học ngoại tuyến cho TOÀN BỘ khu học sinh (v0.8.7).
 * Kết quả học ghi lúc mất mạng (tiến độ đọc truyện, thời gian đọc, kết quả ôn thẻ) nằm trong hàng đợi trên máy;
 * thành phần này gửi chúng khi có mạng lại ở BẤT KỲ trang nào – không cần mở lại đúng trang đã học.
 * Hàng đợi dùng Web Locks nên chạy song song với hàng đợi của trang truyện/ôn thẻ không gửi trùng.
 * Chỉ hiện khi có mục chờ hoặc có thông báo cần học sinh biết.
 */
export function OfflineSync({ userId }: { userId: string }) {
  const pathname = usePathname();
  const [status, setStatus] = useState<QueueStatus>({ pending: 0, state: "idle", message: null, notice: null });

  useEffect(() => {
    setOfflineUser(userId); // để trang “Học ngoại tuyến” ghi tiến độ cho đúng tài khoản
    const q = createProgressQueue({ userId });
    const off = q.subscribe(setStatus);
    const retry = () => void q.flush();
    const onVisible = () => document.visibilityState === "visible" && retry();
    retry();
    window.addEventListener("online", retry);
    document.addEventListener("visibilitychange", onVisible);
    const t = setInterval(retry, 30_000);
    return () => {
      off();
      window.removeEventListener("online", retry);
      document.removeEventListener("visibilitychange", onVisible);
      clearInterval(t);
    };
  }, [userId]);

  if (status.pending === 0 && !status.notice) return null;
  // Trang đọc truyện / ôn thẻ đã có ô trạng thái riêng – không hiện trùng (vẫn đồng bộ ngầm)
  if (pathname?.startsWith("/student/stories/") || pathname?.startsWith("/student/notebook/review")) return null;
  return (
    <div
      role="status"
      data-testid="global-sync"
      data-pending={status.pending}
      className="fixed bottom-24 left-1/2 z-40 flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-ink shadow-lg lg:bottom-6"
    >
      {status.state === "offline" ? <CloudOff className="h-4 w-4 text-warning" aria-hidden /> : <RefreshCw className="h-4 w-4 text-aurora-teal" aria-hidden />}
      <span>
        {status.pending > 0
          ? status.state === "offline"
            ? `Mất kết nối – ${status.pending} kết quả học đang lưu trên máy, sẽ tự gửi khi có mạng.`
            : status.state === "syncing" || status.state === "idle"
              ? `Đang đồng bộ ${status.pending} kết quả học…`
              : `${status.message ?? "Chưa đồng bộ được – sẽ thử lại."} (${status.pending} mục chờ)`
          : status.notice}
      </span>
    </div>
  );
}
