import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Đường quay lại trang mẹ (Luyện / Thư viện…). Vùng bấm ≥ 44px. `tone="dark"` dùng trên nền chàm. */
export function BackLink({ href, label, tone = "light" }: { href: string; label: string; tone?: "light" | "dark" }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-1.5 self-start rounded-xl pr-2 text-sm font-bold underline-offset-4 hover:underline ${tone === "dark" ? "text-[#D3DCEC]" : "text-ngoc-dam"}`}
      data-testid="back-link"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden /> {label}
    </Link>
  );
}
