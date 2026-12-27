"use client";
import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * v0.12.1 – Thanh tiến trình mảnh ở đầu trang khi học sinh bấm sang trang khác trong ứng dụng.
 * Thay cho khung chờ (loading.tsx) của khu học sinh: khung chờ làm nội dung chính của lần mở đầu tiên hiện muộn
 * (React chờ thêm rồi mới thay khung chờ bằng nội dung). Không có khung chờ, nội dung hiện cùng lúc với trang;
 * khi chuyển trang trên mạng chậm, thanh này cho biết ứng dụng đang tải, tránh bấm lặp.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const search = useSearchParams();
  const here = `${pathname}?${search.toString()}`;
  // Trang đang mở lúc bấm; khi đã sang trang khác (here đổi) thanh tự tắt
  const [from, setFrom] = useState<string | null>(null);
  // Đã sang trang khác → xóa mốc (cập nhật trạng thái ngay trong lúc hiển thị, theo hướng dẫn của React),
  // để bấm "Quay lại" về đúng trang cũ không làm thanh hiện lại
  const [prevHere, setPrevHere] = useState(here);
  if (prevHere !== here) {
    setPrevHere(here);
    if (from !== null) setFrom(null);
  }
  const busy = from !== null && from === here;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onClick = (e: MouseEvent) => {
      // Nghe ở pha bắt (capture): next/link gọi preventDefault() trước khi sự kiện tới document, nên không dựa vào defaultPrevented
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // cùng trang (hoặc chỉ đổi #mục)
      setFrom(`${location.pathname}?${new URLSearchParams(location.search).toString()}`);
      clearTimeout(timer);
      timer = setTimeout(() => setFrom(null), 10_000); // phòng khi trang không chuyển được (mất mạng) hoặc liên kết không chuyển trang
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(timer);
    };
  }, []);

  if (!busy) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 overflow-hidden bg-lua/30" role="progressbar" aria-label="Đang chuyển trang" data-testid="nav-progress">
      <div className="nav-progress-bar h-full w-1/3 bg-lua" />
    </div>
  );
}
