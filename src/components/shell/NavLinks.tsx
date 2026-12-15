"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { STUDENT_NAV, isActive, type LangMode } from "@/lib/nav";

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
            title={item.bi}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors duration-150 xl:px-3.5 ${
              active ? "bg-white/15 font-semibold text-white" : "font-medium text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            {active && <item.Icon className="h-4 w-4" aria-hidden />}
            {/* Màn hình vừa (lg): nhãn ngắn 1 dòng; rộng (xl): nhãn đầy đủ theo chế độ ngôn ngữ */}
            <span className="xl:hidden">{item.short}</span>
            <span className="hidden xl:inline">{lang === "bi" ? item.bi : item.vi}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Điều hướng di động" className="fixed inset-x-0 bottom-0 z-30 grid h-16 grid-cols-5 items-center border-t border-slate-200 bg-surface px-1 pb-[env(safe-area-inset-bottom)] lg:hidden">
      {STUDENT_NAV.map((item) => {
        const active = isActive(pathname, item);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 ${active ? "text-aurora-blue" : "text-ink-muted"}`}
          >
            <item.Icon className="h-[22px] w-[22px]" aria-hidden strokeWidth={active ? 2.5 : 2} />
            <span className={`text-[11px] ${active ? "font-bold" : "font-medium"}`}>{item.short}</span>
          </Link>
        );
      })}
    </nav>
  );
}
