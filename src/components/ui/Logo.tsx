import Link from "next/link";
import { Compass } from "lucide-react";

/** narrowIconOnly (v0.8.11): màn hình hẹp (< 420px) chỉ hiện biểu tượng để nhường chỗ cho các nút bên cạnh. */
/** tinyIconOnly (v0.12.0): chỉ ẩn chữ ở màn hình rất hẹp (< 360px, ví dụ 320px) để thanh trên không tràn ngang. */
/** v0.12.1: chữ logo co lại (…) thay vì đẩy thanh trên tràn ngang khi máy dùng phông dự phòng rộng hơn (lần đầu mở, phông chưa tải). */
export function Logo({ href = "/", compact = false, narrowIconOnly = false, tinyIconOnly = false }: { href?: string; compact?: boolean; narrowIconOnly?: boolean; tinyIconOnly?: boolean }) {
  return (
    <Link href={href} className="flex min-w-0 items-center gap-2.5" aria-label="EduLingua 6–9 – về trang chủ">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-aurora-teal to-aurora-blue shadow-md">
        <Compass className="h-5 w-5 text-white" aria-hidden strokeWidth={2.4} />
      </span>
      {!compact && <span className={`truncate font-headline text-base font-extrabold tracking-tight text-white ${narrowIconOnly ? "max-[419px]:hidden" : tinyIconOnly ? "max-[359px]:hidden" : ""}`}>EduLingua 6–9</span>}
    </Link>
  );
}
