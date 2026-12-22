import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";

export type HubItem = { href: string; title: string; note: string; Icon: LucideIcon; tint: string; testId?: string };

/** Danh sách gọn (thiết kế chốt D, bố cục B): mỗi dòng một lối vào, vùng bấm ≥ 64 px. */
export function HubList({ items, label }: { items: HubItem[]; label: string }) {
  return (
    <ul className="overflow-hidden rounded-[22px] bg-surface shadow-[0_1px_3px_rgb(27_42_74/0.12)]" aria-label={label}>
      {items.map((it) => (
        <li key={it.href} className="border-b border-ke last:border-b-0">
          <Link href={it.href} className="flex min-h-16 items-center gap-3 px-4 py-3 hover:bg-nen" data-testid={it.testId ?? "hub-item"}>
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${it.tint}`}>
              <it.Icon className="h-6 w-6" aria-hidden />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-headline text-base font-semibold">{it.title}</span>
              <span className="text-sm text-ink-muted">{it.note}</span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0 text-thocam" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function HubHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="font-headline text-2xl font-bold sm:text-3xl">{title}</h1>
      <p className="text-sm text-ink-muted sm:text-base">{intro}</p>
    </div>
  );
}
