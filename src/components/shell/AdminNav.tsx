"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, ScrollText, BookOpen, SpellCheck, Settings2, ClipboardCheck, Compass, Trophy, FileCheck2 } from "lucide-react";

const ITEMS = [
  { href: "/admin", label: "Tổng quan", Icon: LayoutDashboard, exact: true },
  { href: "/admin/users", label: "Tài khoản & RBAC", Icon: Users },
  { href: "/admin/stories", label: "Kho truyện", Icon: BookOpen },
  { href: "/admin/vocabulary", label: "Từ vựng", Icon: SpellCheck },
  { href: "/admin/placement-bank", label: "Đề đầu vào", Icon: ClipboardCheck },
  { href: "/admin/hsg", label: "Đề HSG", Icon: Trophy },
  { href: "/admin/teacher-exams", label: "Duyệt đề", Icon: FileCheck2 },
  { href: "/admin/discover-lang-son", label: "Xứ Lạng", Icon: Compass },
  { href: "/admin/audit", label: "Nhật ký hệ thống", Icon: ScrollText },
  { href: "/admin/system", label: "Kiểm tra cấu hình", Icon: Settings2 },
];

export function AdminNav() {
  const p = usePathname();
  return (
    <nav aria-label="Điều hướng quản trị" className="flex gap-1 overflow-x-auto border-b border-outline-variant bg-surface px-4 sm:px-6">
      {ITEMS.map((it) => {
        const active = it.exact ? p === it.href : p.startsWith(it.href);
        return (
          <Link key={it.href} href={it.href} aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm font-semibold ${active ? "border-aurora-blue text-aurora-blue" : "border-transparent text-ink-muted hover:text-ink"}`}>
            <it.Icon className="h-4 w-4" aria-hidden /> {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
