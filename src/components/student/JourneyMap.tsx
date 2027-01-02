import Link from "next/link";
import { ArrowRight, Check, ClipboardCheck, BookOpen, Flame, Play, RotateCcw, Trophy, type LucideIcon } from "lucide-react";
import { Fox } from "@/components/brand/Fox";
import { starPath } from "@/lib/star-anise";
import type { Journey, JourneyStage } from "@/lib/journey";

/**
 * Bản đồ "Bốn chặng lên đỉnh Mẫu Sơn" trên tranh bình minh (public/images/student, ảnh AI do chủ dự án cung cấp).
 * Hai bố cục: điện thoại (khung 390×430, dưới 768 px) và màn hình rộng (khung 1350×450, giãn cùng tranh).
 * Hình chỉ để trang trí; trạng thái từng chặng luôn có chữ ở nhãn và ở danh sách "Bốn chặng của em".
 */
const STAR = starPath(60, 62, 54, 30);
const ICONS: LucideIcon[] = [ClipboardCheck, RotateCcw, BookOpen, Trophy];

type Spot = { x: number; y: number; /** Nhãn so với tâm nút. */ dx: number; dy: number; side: "below" | "right"; /** Chỗ chân chú cáo đứng so với tâm nút. */ hx: number; hy: number };
const WIDE: Spot[] = [
  { x: 675, y: 360, dx: 6, dy: 34, side: "below", hx: 0, hy: -32 },
  { x: 810, y: 275, dx: 0, dy: 34, side: "below", hx: 0, hy: -32 },
  { x: 945, y: 185, dx: 0, dy: 34, side: "below", hx: 0, hy: -32 },
  { x: 1141, y: 141, dx: -12, dy: 34, side: "below", hx: 98, hy: 36 },
];
const PHONE: Spot[] = [
  { x: 110, y: 322, dx: 31, dy: 0, side: "right", hx: -60, hy: 51 },
  { x: 226, y: 258, dx: 26, dy: 0, side: "right", hx: -50, hy: 42 },
  { x: 130, y: 209, dx: 26, dy: 0, side: "right", hx: -59, hy: 25 },
  { x: 280, y: 118, dx: 20, dy: 27, side: "below", hx: -60, hy: 27 },
];

function Nodes({ stages, at, spots, width, height, size, mascot }: { stages: JourneyStage[]; at: number; spots: Spot[]; width: number; height: number; size: number; /** Lớp chiều cao của chú cáo. */ mascot: string }) {
  const here = spots[Math.min(at, 3)];
  const pos = (s: Spot, dx = 0) => `calc(${(s.x / width) * 100}% + ${dx}px)`;
  const posY = (s: Spot, dy = 0) => `calc(${(s.y / height) * 100}% + ${dy}px)`;
  return (
    <>
      {stages.map((s, i) => {
        const p = spots[i];
        const Icon = s.done ? Check : ICONS[i];
        return (
          <Link key={s.n} href={s.href} className="group" aria-label={`Chặng ${s.n}: ${s.name}, ${s.done ? "đã xong" : s.current ? "em đang ở đây" : "chưa xong"}`}>
            <span
              className={`absolute grid place-items-center rounded-full border-4 text-cham outline-offset-4 outline-lua group-focus-visible:outline-3 ${s.done ? "border-white bg-lua" : s.current ? "border-white bg-hoi ring-[7px] ring-white/50" : "border-[#9db8d6] bg-white"}`}
              style={{ left: pos(p, -size / 2), top: posY(p, -size / 2), width: size, height: size }}
            >
              <Icon width={size * 0.48} height={size * 0.48} strokeWidth={2.4} aria-hidden />
            </span>
            <span
              className={`absolute whitespace-nowrap rounded-xl bg-white px-1.5 shadow-[0_2px_6px_rgb(10_40_60/0.25)] py-1 text-center text-[13px] font-bold leading-snug text-cham min-[360px]:px-2 min-[360px]:text-sm md:px-3 md:text-[15px] ${p.side === "below" ? "-translate-x-1/2" : "-translate-y-1/2"}`}
              style={{ left: pos(p, p.dx), top: posY(p, p.dy) }}
            >
              {s.n}. {s.name}
              {s.current && <span className="block text-xs text-[#a3470f] min-[360px]:text-[13px]">Em đang ở đây</span>}
            </span>
          </Link>
        );
      })}
      <span className="absolute -translate-x-1/2 -translate-y-full" style={{ left: pos(here, here.hx), top: posY(here, here.hy) }}>
        <span aria-hidden className="absolute -bottom-1 left-[22%] right-[8%] h-2.5 rounded-[50%] bg-[#08323c]/45" />
        <Fox className={`relative ${mascot}`} />
      </span>
    </>
  );
}

const TRAIL_WIDE = "M560 462C590 400 620 372 675 360S770 320 810 275S880 205 945 185S1080 190 1141 141";
const TRAIL_PHONE = "M-10 392C30 380 60 330 110 322S202 314 226 258S170 246 130 209S230 166 280 118";

/** Đường mòn nối bốn chặng, vẽ đè lên tranh: viền xanh đậm để nét trắng rõ trên cả sương mù và cây rừng. */
function Trail({ d, w, h }: { d: string; w: number; h: number }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden className="absolute inset-0 h-full w-full" fill="none" strokeLinecap="round">
      <path d={d} stroke="#0c4f5c" strokeOpacity=".55" strokeWidth="11" vectorEffect="non-scaling-stroke" />
      <path d={d} stroke="#fff" strokeWidth="5" strokeDasharray="1 11" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function StageCount({ done }: { done: number }) {
  // Mỗi chặng xong làm sáng hai cánh hoa hồi
  const lit = Array.from({ length: done * 2 }, (_, k) => {
    const at = (r: number, a: number) => `${(60 + r * Math.sin(a)).toFixed(1)} ${(62 - r * Math.cos(a)).toFixed(1)}`;
    const a = (k * Math.PI) / 4, b = Math.PI / 8;
    return `M60 62L${at(30, a - b)}L${at(54, a)}L${at(30, a + b)}Z`;
  }).join("");
  return (
    <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-white px-2 text-[13px] font-bold md:px-3 md:text-sm" data-testid="journey-count">
      <svg width="20" height="20" viewBox="0 0 120 124" aria-hidden><path d={STAR} fill="#c3cede" />{lit && <path d={lit} fill="#f2c14e" />}<circle cx="60" cy="62" r="15" fill="#fff" /></svg>
      {done}/4 chặng
    </span>
  );
}

export function JourneyMap({ journey, streakDays }: { journey: Journey; streakDays: number }) {
  const { stages, at, task, doneCount } = journey;
  return (
    <>
      <section aria-labelledby="journey-title" className="relative h-[430px] overflow-hidden bg-[#a9d9ea] text-cham md:h-[clamp(450px,33.34vw,620px)]">
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/student/mau-son.webp" />
          <img src="/images/student/mau-son-phone.webp" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[60%_50%] md:inset-auto md:right-0 md:top-[27%] md:h-auto md:w-[max(100%,1350px)] md:max-w-none md:-translate-y-[27%]" />
        </picture>
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/70 to-transparent md:inset-y-0 md:right-auto md:h-full md:w-[520px] md:bg-gradient-to-r md:from-white/45" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-1 px-5 pt-3 sm:px-6 md:gap-2 md:pt-6 xl:px-8">
            <h1 id="journey-title" className="font-headline text-[26px] font-bold leading-tight sm:text-4xl">Hành trình của em</h1>
            <p className="text-[15px] font-semibold md:text-base">Bốn chặng lên đỉnh Mẫu Sơn</p>
            <div className="mt-1 flex flex-wrap gap-2 md:max-w-[290px] xl:max-w-none">
              <span className="hidden min-h-8 items-center gap-1.5 rounded-full bg-white px-3 text-sm font-bold xl:inline-flex">
                <Flame className="h-4 w-4 text-hoi-press" fill="currentColor" aria-hidden /> {streakDays > 0 ? `${streakDays} ngày học liên tiếp` : "Học hôm nay để bắt đầu chuỗi ngày"}
              </span>
              <StageCount done={doneCount} />
            </div>
          </div>
        </div>
        <nav aria-label="Bản đồ bốn chặng" className="relative mx-auto h-[430px] w-full max-w-[430px] md:hidden" data-testid="journey-map-phone">
          <Trail d={TRAIL_PHONE} w={390} h={430} />
          <Nodes stages={stages} at={at} spots={PHONE} width={390} height={430} size={48} mascot="h-16" />
        </nav>
        <nav aria-label="Bản đồ bốn chặng" className="absolute right-0 top-[27%] hidden aspect-[3/1] w-[max(100%,1350px)] -translate-y-[27%] md:block" data-testid="journey-map-wide">
          <Trail d={TRAIL_WIDE} w={1350} h={450} />
          <Nodes stages={stages} at={at} spots={WIDE} width={1350} height={450} size={56} mascot="h-[84px] xl:h-32" />
        </nav>
      </section>

      {/* Việc nên làm trước: điện thoại nổi lên chân núi, màn hình lớn nằm bên trái bản đồ */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 xl:h-0 xl:px-8">
        <section aria-labelledby="journey-task" className="relative -mt-[52px] flex md:-mt-1 flex-col items-start gap-1.5 rounded-3xl bg-white p-5 pb-6 shadow-[0_8px_20px_rgb(10_30_50/0.2)] xl:absolute xl:-top-[276px] xl:mt-0 xl:w-[410px]" data-testid="journey-task">
          <span className="text-sm font-bold text-ngoc-dam">Việc nên làm trước</span>
          <h2 id="journey-task" className="font-headline text-xl font-bold leading-snug xl:text-2xl">{task.title}</h2>
          <p className="mb-2 text-pretty text-base">{task.text}</p>
          <Link href={task.href} className="btn-quest w-full text-lg sm:w-auto sm:px-7" data-testid="journey-cta">
            <Play className="h-5 w-5" fill="currentColor" aria-hidden /> {task.cta}
          </Link>
        </section>
      </div>
    </>
  );
}

/** Màu riêng từng chặng; chữ màu trên nền trắng tương phản ≥ 4,5:1. */
const TONE = [
  { coin: "bg-[#b4500f]", ink: "text-[#a3470f]", bar: "bg-[#b4500f]", wash: "to-[#fdeadb]" },
  { coin: "bg-[#7a3fbf]", ink: "text-[#6d33b3]", bar: "bg-[#7a3fbf]", wash: "to-[#efe6fb]" },
  { coin: "bg-[#1f63b5]", ink: "text-[#1a589f]", bar: "bg-[#1f63b5]", wash: "to-[#e0edfc]" },
  { coin: "bg-[#0b7a66]", ink: "text-[#0a6a59]", bar: "bg-[#0b7a66]", wash: "to-[#dcf4ec]" },
];

/** Bốn thẻ chặng: điều kiện, số đã làm được, thanh tiến độ và lối vào. Chặng đang học có viền cam. */
export function StageList({ stages }: { stages: JourneyStage[] }) {
  return (
    <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4 xl:gap-4" data-testid="journey-stages">
      {stages.map((s, i) => {
        const t = TONE[i];
        const Icon = s.done ? Check : ICONS[i];
        return (
          <li key={s.n} data-testid={`stage-${s.n}`} data-done={s.done}>
            <Link href={s.href} className={`hover-lift flex h-full flex-col gap-2 rounded-3xl border-[3px] bg-white bg-gradient-to-br from-white from-40% p-4 shadow-sm xl:p-5 ${t.wash} ${s.current ? "border-hoi" : "border-white"}`}>
              <span className="flex items-center gap-3">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-white shadow-[inset_0_0_0_3px_rgb(255_255_255/0.35),0_3px_0_rgb(27_42_74/0.35)] ${t.coin}`}><Icon className="h-6 w-6" strokeWidth={2.4} aria-hidden /></span>
                <span className="flex min-w-0 flex-col">
                  <span className={`text-sm font-bold ${t.ink}`}>Chặng {s.n}{s.done ? " · Đã xong" : s.current ? " · Đang ở đây" : ""}</span>
                  <span className="font-headline text-lg font-semibold leading-tight xl:text-[17px]">{s.name}</span>
                </span>
              </span>
              <span className="text-[15px] text-ink-muted">{s.rule}</span>
              <span className="mt-auto h-2.5 overflow-hidden rounded-full bg-[#dfe6ef]" aria-hidden><span className={`block h-full rounded-full ${t.bar}`} style={{ width: `${s.percent}%` }} /></span>
              <span className="flex items-center justify-between gap-2 text-[15px] font-bold">
                <span className="text-ink-muted">{s.done ? "Hoàn thành" : s.state}</span>
                <span className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap ${t.ink}`}>{s.action} <ArrowRight className="h-4 w-4" aria-hidden /></span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
