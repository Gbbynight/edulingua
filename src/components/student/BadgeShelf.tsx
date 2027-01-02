import { Check, Compass, Flame, MountainSnow, Star, Target, Trophy, type LucideIcon } from "lucide-react";
import { starPath } from "@/lib/star-anise";
import type { Badge, BadgeId } from "@/lib/badges";

const STAR = starPath(60, 62, 56, 42);
const LOOK: Record<BadgeId, { Icon: LucideIcon; coin: string; edge: string; card: string }> = {
  TRY: { Icon: Trophy, coin: "#0369a1", edge: "#024a72", card: "bg-[#d9effc]" },
  STEADY: { Icon: Star, coin: "#b4500f", edge: "#7d360a", card: "bg-[#ffe8cf]" },
  PERSIST: { Icon: Flame, coin: "#be123c", edge: "#870c2b", card: "bg-[#ffe1e7]" },
  ACCURATE: { Icon: Target, coin: "#6d28d9", edge: "#4b1b98", card: "bg-[#e9e0fd]" },
  EXPLORE: { Icon: Compass, coin: "#047857", edge: "#03513b", card: "bg-[#d5f5e5]" },
  SUMMIT: { Icon: MountainSnow, coin: "#0e6b62", edge: "#084a43", card: "bg-[#fff0c9]" },
};

/** Sáu huy hiệu hình hoa hồi: đã nhận thì có màu và viền vàng, chưa nhận thì xám kèm số đã làm được. */
export function BadgeShelf({ badges }: { badges: Badge[] }) {
  return (
    <section aria-labelledby="badges-h" className="flex flex-col gap-3" data-testid="badges">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="badges-h" className="font-headline text-2xl font-semibold">Bộ sưu tập huy hiệu</h2>
        <p className="text-base font-bold text-ngoc-dam" data-testid="badge-count">Đã nhận {badges.filter((b) => b.earned).length}/{badges.length}</p>
      </div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6 xl:gap-4">
        {badges.map((b) => {
          const { Icon, coin, edge, card } = LOOK[b.id];
          return (
            <li key={b.id} className={`flex flex-col items-center gap-1.5 rounded-3xl p-4 text-center ${b.earned ? card : "bg-white"}`} data-testid={`badge-${b.id}`} data-earned={b.earned}>
              <span className="relative block h-20 w-20">
                <svg viewBox="0 0 120 130" aria-hidden className="h-full w-full">
                  <path d={STAR} transform="translate(0 6)" fill={b.earned ? edge : "#a9b4c3"} />
                  <path d={STAR} fill={b.earned ? coin : "#d3dae4"} stroke={b.earned ? "#f2c14e" : "#eef1f5"} strokeWidth="5" />
                </svg>
                <Icon className={`absolute left-1/2 top-[47.5%] h-9 w-9 -translate-x-1/2 -translate-y-1/2 ${b.earned ? "text-white" : "text-[#5b6880]"}`} aria-hidden />
              </span>
              <h3 className="font-headline text-lg font-semibold leading-tight">{b.name}</h3>
              <p className="text-[15px] leading-snug">{b.rule}</p>
              {b.earned ? (
                <p className="mt-auto inline-flex items-center gap-1 pt-1 text-[15px] font-bold text-[#0a5a50]"><Check className="h-4 w-4" strokeWidth={3} aria-hidden /> Đã nhận</p>
              ) : (
                <div className="mt-auto flex w-full flex-col gap-1 pt-1">
                  <span className="h-2 overflow-hidden rounded-full bg-[#dfe6ef]" aria-hidden><span className="block h-full rounded-full bg-[#5b6880]" style={{ width: `${(b.value / b.goal) * 100}%` }} /></span>
                  <p className="text-[15px] font-bold text-ink-muted tabular">{b.value}/{b.goal} {b.unit}</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-ink-muted">Ngày học được tính khi em làm bài, ôn từ, ôn câu sai hoặc đọc xong truyện. Chỉ mở xem hay tra từ thì chưa tính. Huy hiệu đã nhận sẽ không mất.</p>
    </section>
  );
}
