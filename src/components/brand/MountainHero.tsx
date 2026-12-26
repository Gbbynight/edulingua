import type { LucideIcon } from "lucide-react";
import type { MascotState } from "@/lib/mascot";
import { Hoi } from "./Hoi";
import { BackLink } from "@/components/ui/BackLink";

/** Dãy núi Xứ Lạng ở chân đầu trang (thiết kế D). Chỉ để trang trí. */
export function Mountains({ className = "h-20" }: { className?: string }) {
  return (
    <svg className={`absolute inset-x-0 bottom-0 w-full ${className}`} viewBox="0 0 390 100" preserveAspectRatio="none" aria-hidden>
      <path d="M0 62 L70 26 L130 54 L200 12 L270 50 L330 26 L390 44 V100 H0Z" fill="#24406A" />
      <path d="M0 82 L90 54 L170 78 L250 50 L330 78 L390 64 V100 H0Z" fill="#0E6B62" />
      <path d="M0 96 L120 82 L240 94 L390 80 V100 H0Z" fill="#12857A" />
    </svg>
  );
}

export type HeroStat = { label: string; value: string | number };

/**
 * Đầu trang chuẩn thiết kế D: nền chàm, dãy núi, nhãn nhỏ màu lửa, tiêu đề lớn, mô tả, số liệu thật, linh vật Hồi.
 * `overlap`: chừa khoảng dưới để thẻ đầu tiên của trang nổi lên đè chân núi (dùng `-mt-16` ở thẻ đó).
 */
export function MountainHero({
  id,
  eyebrow,
  Icon,
  title,
  subtitle,
  stats,
  mascot,
  overlap = false,
  maxWidth = "max-w-6xl",
  back,
  children,
}: {
  id: string;
  eyebrow?: string;
  Icon?: LucideIcon;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  stats?: HeroStat[];
  mascot?: MascotState;
  overlap?: boolean;
  maxWidth?: string;
  /** Đường quay lại trang mẹ, ví dụ { href: "/student/practice", label: "Luyện" }. */
  back?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-cham text-white" aria-labelledby={id}>
      <Mountains />
      <div className={`relative mx-auto flex ${maxWidth} flex-col gap-5 px-4 sm:px-6 ${back ? "pt-3" : "pt-7"} ${overlap ? "pb-24" : "pb-16"}`}>
        {back && <BackLink href={back.href} label={back.label} tone="dark" />}
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-2">
            {eyebrow && (
              <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-lua">
                {Icon && <Icon className="h-4 w-4" aria-hidden />} {eyebrow}
              </span>
            )}
            <h1 id={id} className="text-balance font-headline text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
            {subtitle && <p className="max-w-2xl text-base text-[#D3DCEC]">{subtitle}</p>}
          </div>
          {mascot && <Hoi state={mascot} size={64} className="hidden shrink-0 sm:block sm:h-24 sm:w-24" />}
        </div>
        {stats && stats.length > 0 && (
          <dl className={`grid max-w-xl gap-3 ${stats.length >= 3 ? "grid-cols-3" : "grid-cols-2"}`}>
            {stats.map((x) => (
              <div key={x.label} className="rounded-2xl bg-cham-2 px-3 py-2.5">
                <dt className="text-xs font-semibold text-[#D3DCEC] sm:text-sm">{x.label}</dt>
                <dd className="font-headline text-2xl font-bold tabular">{x.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {children}
      </div>
    </section>
  );
}
