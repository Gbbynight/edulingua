"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { STUDENT_NAV, isActive, type LangMode } from "@/lib/nav";

/** Thuộc tính cho liên kết sang ứng dụng khác: mở tab mới, không gửi thông tin trang nguồn. */
const ext = (external?: boolean) => (external ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function DesktopNav({ lang }: { lang: LangMode }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
      {STUDENT_NAV.map((item) => {
        const active = isActive(pathname, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            title={lang === "bi" ? item.bi : undefined}
            {...ext(item.external)}
            className={`flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm transition-colors duration-150 ${
              active ? "bg-lua font-bold text-cham" : "font-medium text-slate-200 hover:bg-white/10 hover:text-white"
            }`}
          >
            {active && <item.Icon className="h-4 w-4" aria-hidden />}
            {/* v0.12.0: nhãn ngắn tiếng Việt ở mọi độ rộng (5 mục vừa 1 dòng); nhãn song ngữ nằm ở tooltip */}
            {item.short}
            {item.external && <><ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden /><span className="sr-only"> (mở ứng dụng ở tab mới)</span></>}
          </Link>
        );
      })}
    </nav>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Điều hướng di động" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 items-center border-t border-ke bg-surface px-1 pb-[max(env(safe-area-inset-bottom),6px)] pt-1.5 lg:hidden print:hidden">
      {STUDENT_NAV.map((item) => {
        const active = isActive(pathname, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            {...ext(item.external)}
            className={`flex min-h-14 flex-col items-center justify-center gap-1 ${active ? "text-cham" : "text-ink-muted"}`}
          >
            <span className={`flex h-7 w-11 items-center justify-center rounded-full ${active ? "bg-lua" : ""}`}>
              <item.Icon className="h-[22px] w-[22px]" aria-hidden strokeWidth={active ? 2.4 : 2} />
            </span>
            <span className="text-xs font-bold">{item.short}{item.external && <span className="sr-only"> (mở ứng dụng ở tab mới)</span>}</span>
          </Link>
        );
      })}
    </nav>
  );
}
