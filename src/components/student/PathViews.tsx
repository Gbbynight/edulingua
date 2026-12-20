/** Trang chủ học sinh v0.10.1: nhiệm vụ hôm nay, tiến độ kỹ năng, lộ trình có lý do đề xuất. Số liệu từ lib/path.ts (dữ liệu thật). */
import Link from "next/link";
import { BookOpen, CalendarClock, CheckCircle2, ClipboardCheck, Mic, NotebookPen, Repeat, RotateCcw, Trophy, TrendingDown, TrendingUp, ArrowRight } from "lucide-react";
import type { Recommendation, RecKind, SkillNow } from "@/lib/path";
import { BAND_VI, PLACEMENT_SKILL_VI } from "@/lib/placement";

const KIND: Record<RecKind, { Icon: typeof BookOpen; label: string; cls: string }> = {
  ASSIGNMENT: { Icon: CalendarClock, label: "Bài được giao", cls: "bg-rose-50 text-rose-700" },
  PLACEMENT: { Icon: ClipboardCheck, label: "Kiểm tra đầu vào", cls: "bg-blue-50 text-aurora-blue" },
  REVIEW_WORDS: { Icon: Repeat, label: "Ôn từ vựng", cls: "bg-orange-50 text-accent-orange" },
  LESSON: { Icon: NotebookPen, label: "Bài học", cls: "bg-violet-50 text-aurora-violet" },
  STORY: { Icon: BookOpen, label: "Đọc truyện", cls: "bg-teal-50 text-aurora-teal" },
  MISTAKES: { Icon: RotateCcw, label: "Ôn câu sai", cls: "bg-amber-50 text-amber-800" },
  PRONUNCIATION: { Icon: Mic, label: "Phát âm", cls: "bg-fuchsia-50 text-fuchsia-700" },
  CHALLENGE: { Icon: Trophy, label: "Thử thách", cls: "bg-emerald-50 text-emerald-700" },
};
const BAR: Record<string, string> = { WEAK: "bg-amber-500", OK: "bg-aurora-blue", STRONG: "bg-emerald-500" };

export function MissionCards({ missions }: { missions: Recommendation[] }) {
  return (
    <ol className="grid gap-3 md:grid-cols-3" data-testid="missions">
      {missions.map((m, i) => {
        const k = KIND[m.kind];
        return (
          <li key={m.id}>
            <Link href={m.href} className={`hover-lift flex h-full flex-col gap-2 rounded-2xl border p-4 ${m.doneToday ? "border-emerald-200 bg-emerald-50/70" : "border-slate-200 bg-white"}`} data-testid="mission">
              <div className="flex items-center gap-2">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${k.cls}`}><k.Icon className="h-5 w-5" aria-hidden /></span>
                <span className="text-[11px] font-bold uppercase tracking-wide text-ink-muted">Nhiệm vụ {i + 1} • {k.label}</span>
                {m.doneToday && <CheckCircle2 className="ml-auto h-5 w-5 shrink-0 text-accent-green" aria-label="Hôm nay đã làm" />}
              </div>
              <p className={`font-headline text-sm font-bold ${m.doneToday ? "line-through opacity-75" : ""}`}>{m.title}</p>
              <p className="line-clamp-3 text-xs text-ink-muted">{m.reason}</p>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

export function SkillProgress({ skills }: { skills: SkillNow[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2" data-testid="skill-progress">
      {skills.map((s) => (
        <li key={s.skill} className="rounded-2xl bg-slate-50 p-3" data-testid={`progress-${s.skill}`}>
          <div className="mb-1.5 flex items-center gap-2 text-sm">
            <span className="font-bold">{PLACEMENT_SKILL_VI[s.skill]}</span>
            {s.trend === "up" && <TrendingUp className="h-4 w-4 text-emerald-600" aria-label="Tiến bộ so với đầu vào" />}
            {s.trend === "down" && <TrendingDown className="h-4 w-4 text-amber-600" aria-label="Giảm so với đầu vào" />}
            <span className="ml-auto font-mono text-xs font-bold tabular">{s.current}%</span>
          </div>
          <div className="relative h-3 overflow-hidden rounded-full bg-white ring-1 ring-slate-200" role="img" aria-label={`${PLACEMENT_SKILL_VI[s.skill]}: hiện ${s.current}%${s.baseline !== null ? `, đầu vào ${s.baseline}%` : ""}`}>
            <div className={`h-full rounded-full ${BAR[s.band]}`} style={{ width: `${Math.max(s.current, 2)}%` }} />
            {s.baseline !== null && <span className="absolute inset-y-0 w-0.5 bg-ink/60" style={{ left: `${s.baseline}%` }} aria-hidden />}
          </div>
          <p className="mt-1 text-[11px] text-ink-muted">
            {BAND_VI[s.band]}
            {s.baseline !== null ? ` • đầu vào ${s.baseline}% (vạch đen)` : ""}
            {s.recentItems ? ` • thêm ${s.recentItems} câu làm gần đây` : ""}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function RecommendationList({ recs }: { recs: Recommendation[] }) {
  return (
    <ol className="flex flex-col gap-2" data-testid="recommendations">
      {recs.map((r) => {
        const k = KIND[r.kind];
        return (
          <li key={r.id} className="rounded-2xl border border-slate-200 bg-white p-3" data-testid="recommendation">
            <div className="flex items-center gap-3">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${k.cls}`}><k.Icon className="h-5 w-5" aria-hidden /></span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase text-ink-muted">{k.label}{r.skill ? ` • ${PLACEMENT_SKILL_VI[r.skill]}` : ""}</p>
                <p className="font-headline text-sm font-bold">{r.title}</p>
              </div>
              <Link href={r.href} className="flex shrink-0 items-center gap-1 rounded-xl bg-aurora-blue px-3 py-2 text-xs font-bold text-white">Học <ArrowRight className="h-3.5 w-3.5" aria-hidden /></Link>
            </div>
            <details className="mt-2">
              <summary className="cursor-pointer text-xs font-bold text-aurora-blue">Vì sao em nên làm bài này?</summary>
              <p className="mt-1 text-xs text-ink">{r.reason}</p>
            </details>
          </li>
        );
      })}
    </ol>
  );
}
