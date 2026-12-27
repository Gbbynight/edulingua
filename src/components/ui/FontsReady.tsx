"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * v0.12.1 – Lần đầu mở ứng dụng (phông chưa có trên máy), trang đầu tiên hiển thị bằng phông của máy (html.fonts-pending,
 * xem layout.tsx). Phông thiết kế D được tải ngầm sau sự kiện "load". Khi học sinh chuyển sang trang khác,
 * bỏ fonts-pending để trang mới dùng đúng phông – không đổi phông giữa lúc đang xem một trang (tránh vẽ lại, giật chữ).
 */
export function FontsReady() {
  const pathname = usePathname();
  const first = useRef(pathname);
  useEffect(() => {
    if (pathname !== first.current) document.documentElement.classList.remove("fonts-pending");
  }, [pathname]);
  return null;
}
