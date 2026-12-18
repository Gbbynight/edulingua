import Link from "next/link";
import { Compass } from "lucide-react";

/** narrowIconOnly (v0.8.11): màn hình hẹp (< 420px) chỉ hiện biểu tượng để nhường chỗ cho các nút bên cạnh. */
export function Logo({ href = "/", compact = false, narrowIconOnly = false }: { href?: string; compact?: boolean; narrowIconOnly?: boolean }) {
  return (
    <Link href={href} className="flex shrink-0 items-center gap-2.5" aria-label="EduLingua 6–9 – về trang chủ">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-aurora-teal to-aurora-blue shadow-md">
        <Compass className="h-5 w-5 text-white" aria-hidden strokeWidth={2.4} />
      </span>
      {!compact && <span className={`font-headline text-base font-extrabold tracking-tight text-white ${narrowIconOnly ? "max-[419px]:hidden" : ""}`}>EduLingua 6–9</span>}
    </Link>
  );
}
