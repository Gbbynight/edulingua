"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { WifiOff, Wifi } from "lucide-react";

function subscribe(cb: () => void) {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
}

/** Trạng thái bắt buộc "Mất mạng" / "Đã kết nối lại" (Design System – 6 trạng thái). */
export function NetworkStatus() {
  const path = usePathname();
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
  const [justReconnected, setJustReconnected] = useState(false);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const on = () => {
      setJustReconnected(true);
      t = setTimeout(() => setJustReconnected(false), 4000);
    };
    window.addEventListener("online", on);
    return () => {
      window.removeEventListener("online", on);
      if (t) clearTimeout(t);
    };
  }, []);
  // Phòng làm bài tự báo mất mạng ở đầu trang; dải này sẽ che đồng hồ và nút Nộp bài
  if ((online && !justReconnected) || path.startsWith("/exam/giao/")) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold ${online ? "bg-success text-white" : "bg-warning text-white"}`}
    >
      {online ? <Wifi className="h-4 w-4" aria-hidden /> : <WifiOff className="h-4 w-4" aria-hidden />}
      {online ? "Đã kết nối mạng trở lại." : "Mất kết nối mạng – chưa thể lưu dữ liệu lên máy chủ. Hãy kiểm tra Wi-Fi/4G."}
    </div>
  );
}
