import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { UserMenu } from "./UserMenu";

export type StaffNavItem = { href?: string; label: string; Icon: LucideIcon; soon?: boolean; active?: boolean };

/** Thanh điều hướng cho Giáo viên / Quản trị: phong cách chuyên nghiệp, nền sáng (Stitch Teacher LMS). */
export function StaffHeader({ title, subtitle, Icon, items, user, homeHref }: { title: string; subtitle: string; Icon: LucideIcon; items: StaffNavItem[]; user: { name: string; subtitle: string }; homeHref?: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={homeHref ?? items[0]?.href ?? "/"} className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-aurora-blue text-white">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-base font-bold leading-tight">{title}</span>
            <span className="text-xs leading-tight text-aurora-teal">{subtitle}</span>
          </span>
        </Link>
        {items.length > 0 && <nav aria-label={`Điều hướng ${subtitle}`} className="hidden items-center gap-1 xl:flex">
          {items.map((it) =>
            it.href && !it.soon ? (
              <Link key={it.label} href={it.href} aria-current={it.active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold ${it.active ? "bg-surface-low text-aurora-blue" : "text-ink-muted hover:bg-surface-low"}`}>
                <it.Icon className="h-4 w-4" aria-hidden /> {it.label}
              </Link>
            ) : (
              <span key={it.label} className="inline-flex cursor-default items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold text-slate-500" title="Sẽ triển khai ở Giai đoạn 4">
                <it.Icon className="h-4 w-4" aria-hidden /> {it.label}
                <span className="rounded bg-slate-100 px-1 text-xs font-bold text-slate-600">GĐ4</span>
              </span>
            ),
          )}
        </nav>}
        <UserMenu name={user.name} subtitle={user.subtitle} tone="light" />
      </div>
    </header>
  );
}
