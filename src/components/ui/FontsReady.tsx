"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * v0.12.1 – Lần đầu mở ứng dụng (phông chưa có trên máy), trang đầu tiên hiển thị bằng phông của máy (html.fonts-pending,
 * xem layout.tsx). Phông thiết kế D được tải ngầm sau sự kiện "load". Khi học sinh chuyển sang trang khác,
 * bỏ fonts-pending (nếu phông đã tải xong) để trang mới dùng đúng phông – không đổi phông giữa lúc đang xem một trang.
 */
const FACES: [string, string][] = [["Be Vietnam Pro", "400"], ["Be Vietnam Pro", "600"], ["Be Vietnam Pro", "700"], ["Lexend", "600"], ["Lexend", "700"]];

/**
 * Mọi tệp (Latin, tiếng Việt) của một độ đậm đều đã tải xong. Không dùng document.fonts.check(): Chrome trả true cả khi
 * tệp phông tải lỗi (mất mạng).
 */
function faceLoaded(family: string, weight: string) {
  let found = false;
  let ok = true;
  document.fonts.forEach((f) => {
    if (f.family.replace(/["']/g, "") !== family || String(f.weight) !== weight) return;
    found = true;
    if (f.status !== "loaded") ok = false;
  });
  return found && ok;
}

export function FontsReady() {
  const pathname = usePathname();
  const first = useRef(pathname);
  useEffect(() => {
    if (pathname === first.current) return;
    const root = document.documentElement;
    if (!root.classList.contains("fonts-pending")) return;
    // Chỉ đổi phông khi phông thiết kế D đã có trên máy (font-display: optional không đổi phông giữa chừng: đổi khi chưa tải
    // xong sẽ để trang mới dùng phông của máy tới khi tải lại). Chưa xong → giữ phông của máy, thử lại ở lần chuyển trang sau.
    let ready = false;
    try {
      ready = localStorage.getItem("edulingua:fonts") === "1";
    } catch {
      /* chế độ riêng tư chặn localStorage */
    }
    if (!ready && document.fonts) ready = FACES.every(([family, weight]) => faceLoaded(family, weight));
    if (ready) root.classList.remove("fonts-pending");
  }, [pathname]);
  return null;
}
