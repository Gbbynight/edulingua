import Link from "next/link";
import { Check, ClipboardCheck, BookOpen, Flame, Play, RotateCcw, Trophy, type LucideIcon } from "lucide-react";
import { Hoi } from "@/components/brand/Hoi";
import { starPath } from "@/lib/mascot";
import type { Journey, JourneyStage } from "@/lib/journey";

/**
 * Bản đồ "Bốn chặng lên đỉnh Mẫu Sơn". Hai bản vẽ: điện thoại (khung 390, dưới 768 px) và màn hình rộng (khung 1280).
 * Hình chỉ để trang trí; trạng thái từng chặng luôn có chữ ở nhãn và ở danh sách "Bốn chặng của em".
 */
const STAR = starPath(60, 62, 54, 30);
const ICONS: LucideIcon[] = [ClipboardCheck, RotateCcw, BookOpen, Trophy];

const FLOWER = starPath(0, 0, 9, 4);
function Tree({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-5 0h10v-34h-10z" fill="#6b4a2e" />
      <path d="M0 -128C22 -116 30 -96 27 -84C42 -74 44 -54 36 -44C32 -28 16 -24 0 -24S-32 -28 -36 -44C-44 -54 -42 -74 -27 -84C-30 -96 -22 -116 0 -128Z" fill="#0a4a43" />
      <path d="M0 -128C-22 -116 -30 -96 -27 -84C-42 -74 -44 -54 -36 -44C-30 -50 -10 -60 -8 -84C-8 -104 -6 -118 0 -128Z" fill="#136257" />
      <g fill="#f6d58a">
        {[[-14, -64], [14, -48], [8, -88], [-16, -40]].map(([a, b]) => <path key={a} transform={`translate(${a} ${b})`} d={FLOWER} />)}
      </g>
    </g>
  );
}
function House({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M-44 0h12v-46h-12zM32 0h12v-46h-12zM-6 0h10v-46h-10z" fill="#4a3220" />
      <path d="M-56 -92h112v48h-112z" fill="#a8794a" />
      <path d="M-56 -60h112M-56 -76h112" stroke="#8a5f37" strokeWidth="2" />
      <path d="M-76 -88L-38 -136H38L76 -88Z" fill="#5e4028" />
      <path d="M-13 -80h26v36h-26z" fill="#33251a" />
      <path d="M-44 -80h18v18h-18zM26 -80h18v18h-18z" fill="#f6d58a" />
    </g>
  );
}
function Flag({ x, y }: { x: number; y: number }) {
  return (
    <>
      <path d={`M${x} ${y}V${y - 44}`} stroke="#ffe9c7" strokeWidth="5" strokeLinecap="round" />
      <path d={`M${x + 2} ${y - 44}l40 11l-40 13z`} fill="#f2c14e" />
    </>
  );
}
function Road({ d, w }: { d: string; w: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} transform="translate(0 5)" stroke="#08423c" strokeWidth={w + 5} opacity=".4" />
      <path d={d} stroke="#ffe9c7" strokeWidth={w} />
      <path d={d} stroke="#b98a55" strokeWidth="3" strokeDasharray="1 13" />
    </g>
  );
}

type Spot = { x: number; y: number; /** Nhãn so với tâm nút. */ dx: number; dy: number; side: "below" | "right"; /** Góc trên trái của linh vật so với tâm nút. */ hx: number; hy: number };
const WIDE: Spot[] = [
  { x: 640, y: 345, dx: 6, dy: 38, side: "below", hx: -134, hy: -42 },
  { x: 800, y: 318, dx: 0, dy: 34, side: "below", hx: -118, hy: -58 },
  { x: 940, y: 232, dx: 0, dy: 34, side: "below", hx: -116, hy: -54 },
  { x: 1088, y: 118, dx: 36, dy: 0, side: "right", hx: -114, hy: -24 },
];
const PHONE: Spot[] = [
  { x: 110, y: 322, dx: 31, dy: 0, side: "right", hx: -92, hy: -11 },
  { x: 226, y: 258, dx: 26, dy: 0, side: "right", hx: -81, hy: -20 },
  { x: 130, y: 209, dx: 26, dy: 0, side: "right", hx: -90, hy: -37 },
  { x: 280, y: 118, dx: 20, dy: 27, side: "below", hx: -93, hy: -34 },
];

function Nodes({ stages, at, spots, width, size, mascot }: { stages: JourneyStage[]; at: number; spots: Spot[]; width: number; size: number; mascot: number }) {
  const here = spots[Math.min(at, 3)];
  const pos = (s: Spot, dx = 0) => `calc(${(s.x / width) * 100}% + ${dx}px)`;
  return (
    <>
      <span aria-hidden className="absolute h-3 rounded-[50%] bg-[#08423c]/35" style={{ left: pos(here, here.hx + mascot * 0.19), top: here.y + here.hy + mascot * 0.9, width: mascot * 0.62 }} />
      {stages.map((s, i) => {
        const p = spots[i];
        const Icon = s.done ? Check : ICONS[i];
        return (
          <Link key={s.n} href={s.href} className="group" aria-label={`Chặng ${s.n}: ${s.name}, ${s.done ? "đã xong" : s.current ? "em đang ở đây" : "chưa xong"}`}>
            <span
              className={`absolute grid place-items-center rounded-full border-4 text-cham outline-offset-4 outline-lua group-focus-visible:outline-3 ${s.done ? "border-white bg-lua" : s.current ? "border-white bg-hoi ring-[7px] ring-white/30" : "border-[#c9d3e3] bg-white"}`}
              style={{ left: pos(p, -size / 2), top: p.y - size / 2, width: size, height: size }}
            >
              <Icon width={size * 0.48} height={size * 0.48} strokeWidth={2.4} aria-hidden />
            </span>
            <span
              className={`absolute whitespace-nowrap rounded-xl bg-white px-1.5 py-1 text-center text-[13px] font-bold leading-snug text-cham min-[360px]:px-2 min-[360px]:text-sm md:px-3 md:text-[15px] ${p.side === "below" ? "-translate-x-1/2" : "-translate-y-1/2"}`}
              style={{ left: pos(p, p.dx), top: p.y + p.dy }}
            >
              {s.n}. {s.name}
              {s.current && <span className="block text-xs text-[#a3470f] min-[360px]:text-[13px]">Em đang ở đây</span>}
            </span>
          </Link>
        );
      })}
      <span className="absolute" style={{ left: pos(here, here.hx), top: here.y + here.hy }}>
        <Hoi state={at === 4 ? "celebrate" : "welcome"} size={mascot} />
      </span>
    </>
  );
}

const ROAD_WIDE = "M490 480C515 410 560 385 640 345S740 372 800 318S900 290 940 232S1055 200 1088 118";
const ROAD_PHONE = "M-10 392C30 380 60 330 110 322S202 314 226 258S170 246 130 209S230 166 280 118";

function WideArt() {
  return (
    <svg width="3400" height="452" viewBox="-1060 0 3400 452" aria-hidden className="absolute left-[-1060px] top-0 max-w-none">
      <g fill="#fff"><circle cx="840" cy="120" r="1.8" /><circle cx="860" cy="48" r="1.8" /><circle cx="1230" cy="60" r="2" /><circle cx="960" cy="92" r="1.6" /><circle cx="1420" cy="70" r="2" /><circle cx="-180" cy="90" r="2" /></g>
      <path d="M-1060 260L-820 200L-560 300L-380 220L-220 280L-60 200L90 290L260 216L400 270L560 170L690 236L840 150L960 210L1180 190L1300 120L1430 200L1580 150L1700 220L1840 170L2080 240L2340 180V452H-1060Z" fill="#24406a" />
      <circle cx="1146" cy="106" r="40" fill="#f6d58a" />
      <path d="M-1060 350L-560 380L-200 340L120 336L420 326L560 284L680 300L800 222L860 234L960 152L1000 164L1090 92L1160 178L1210 166L1300 250L1500 236L1840 320L2340 350V452H-1060Z" fill="#0e6b62" />
      <path d="M1090 92L1160 178L1210 166L1300 250L1500 236L1840 320L2340 350V452H1150L1112 300L1130 210L1096 150Z" fill="#0a554e" />
      <path d="M-1060 390L-560 424L-260 380L60 396L300 366L560 400L820 348L1060 388L1280 340L1560 392L1840 366L2340 400V452H-1060Z" fill="#12857a" />
      <g fill="none" stroke="#2fa394" strokeWidth="4" strokeLinecap="round"><path d="M850 372Q940 356 1030 400" /><path d="M836 390Q930 375 1014 413" /><path d="M826 408Q920 395 1000 424" /></g>
      <Road d={ROAD_WIDE} w={22} />
      <Flag x={1088} y={104} />
      <House x={1188} y={408} k={0.82} />
      <Tree x={1092} y={424} k={0.72} /><Tree x={742} y={432} k={0.62} /><Tree x={30} y={420} k={0.8} /><Tree x={1270} y={430} k={0.7} /><Tree x={-120} y={426} k={0.8} /><Tree x={1420} y={428} k={0.8} />
      <path d="M-1060 434Q-800 446 -560 440Q-200 414 160 434T820 436T1400 430T1840 438T2340 434V480H-1060Z" fill="#f3f5f0" />
    </svg>
  );
}
/** Vẽ rộng hơn khung 390 về hai phía để điện thoại xoay ngang không bị hở nền; co giãn theo chiều ngang cùng vị trí các nút. */
function PhoneArt() {
  return (
    <svg viewBox="-390 0 1170 432" preserveAspectRatio="none" aria-hidden className="absolute -left-full top-0 h-[432px] w-[300%] max-w-none">
      <g fill="#fff"><circle cx="372" cy="34" r="1.6" /><circle cx="210" cy="86" r="1.6" /><circle cx="350" cy="62" r="1.3" /></g>
      <path d="M-390 180L-250 140L-120 220L0 210L50 160L110 196L190 140L240 170L340 110L390 150L500 200L620 150L780 210V432H-390Z" fill="#24406a" />
      <circle cx="316" cy="96" r="24" fill="#f6d58a" />
      <path d="M-390 260L0 236L70 178L122 148L172 172L280 90L330 156L352 146L390 190L560 250L780 240V432H-390Z" fill="#0e6b62" />
      <path d="M280 90L330 156L352 146L390 190L560 250L780 240V432H330L300 280L312 190L284 140Z" fill="#0a554e" />
      <path d="M-390 330L0 350L90 316L190 346L300 306L390 336L780 320V432H-390Z" fill="#12857a" />
      <Road d={ROAD_PHONE} w={17} />
      <Flag x={280} y={102} />
      <House x={338} y={372} k={0.52} />
      <Tree x={30} y={290} k={0.5} /><Tree x={366} y={284} k={0.42} />
      <path d="M-390 392Q-200 380 0 396Q100 378 200 392T390 388T780 392V440H-390Z" fill="#f3f5f0" />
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
    <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[#2c4a7a] px-3 text-sm font-bold" data-testid="journey-count">
      <svg width="20" height="20" viewBox="0 0 120 124" aria-hidden><path d={STAR} fill="#5f769f" />{lit && <path d={lit} fill="#f2c14e" />}<circle cx="60" cy="62" r="15" fill="#ffe9c7" /></svg>
      {done}/4 chặng
    </span>
  );
}

export function JourneyMap({ journey, streakDays }: { journey: Journey; streakDays: number }) {
  const { stages, at, task, doneCount } = journey;
  return (
    <>
      <section aria-labelledby="journey-title" className="relative overflow-hidden bg-cham text-white" style={{ backgroundImage: "linear-gradient(#1b2a4a 90%, #f3f5f0 90%)" }}>
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-1 px-5 pt-3 sm:px-6 md:gap-2 md:pt-6 xl:px-8">
            <h1 id="journey-title" className="font-headline text-[26px] font-bold leading-tight sm:text-4xl">Hành trình của em</h1>
            <p className="text-[15px] text-[#D3DCEC] md:text-base">Bốn chặng lên đỉnh Mẫu Sơn</p>
            <div className="mt-1 flex flex-wrap gap-2">
              <span className="hidden min-h-8 items-center gap-1.5 rounded-full bg-[#2c4a7a] px-3 text-sm font-bold md:inline-flex">
                <Flame className="h-4 w-4 text-lua" fill="currentColor" aria-hidden /> {streakDays > 0 ? `${streakDays} ngày học liên tiếp` : "Học hôm nay để bắt đầu chuỗi ngày"}
              </span>
              <StageCount done={doneCount} />
            </div>
          </div>
        </div>
        <nav aria-label="Bản đồ bốn chặng" className="relative mx-auto h-[430px] w-full max-w-[430px] md:hidden" data-testid="journey-map-phone">
          <PhoneArt />
          <Nodes stages={stages} at={at} spots={PHONE} width={390} size={48} mascot={62} />
        </nav>
        <div className="relative hidden h-[450px] md:block" data-testid="journey-map-wide">
          <nav aria-label="Bản đồ bốn chặng" className="absolute left-[calc(50%-870px)] top-0 h-full w-[1280px] xl:left-[calc(50%-640px)]">
            <WideArt />
            <Nodes stages={stages} at={at} spots={WIDE} width={1280} size={56} mascot={84} />
          </nav>
        </div>
      </section>

      {/* Việc nên làm trước: điện thoại nổi lên chân núi, màn hình lớn nằm bên trái bản đồ */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 xl:h-0 xl:px-8">
        <section aria-labelledby="journey-task" className="relative -mt-[52px] flex md:-mt-4 flex-col items-start gap-1.5 rounded-3xl bg-white p-5 pb-6 shadow-[0_8px_20px_rgb(10_30_50/0.2)] xl:absolute xl:-top-[268px] xl:mt-0 xl:w-[410px]" data-testid="journey-task">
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

/** Danh sách bốn chặng: hoa hồi vàng có dấu tích khi xong, kèm điều kiện và số đã làm được. */
export function StageList({ stages }: { stages: JourneyStage[] }) {
  return (
    <ol className="grid overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-2 xl:grid-cols-4" data-testid="journey-stages">
      {stages.map((s) => (
        <li key={s.n} className="flex gap-3.5 border-b border-ke px-5 py-4 last:border-b-0 xl:flex-col xl:gap-3 xl:border-b-0 xl:border-l xl:py-6 xl:first:border-l-0" data-testid={`stage-${s.n}`} data-done={s.done}>
          <svg viewBox="0 0 120 124" aria-hidden className="h-14 w-14 shrink-0 xl:h-16 xl:w-16">
            <path d={STAR} fill={s.done ? "#f2c14e" : s.current ? "#f3c9a3" : "#dfe4ec"} />
            <circle cx="60" cy="62" r="24" fill="#fff" />
            {s.done ? <path d="M49 63l8 8 15-17" fill="none" stroke="#1b2a4a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /> : <text x="60" y="75" textAnchor="middle" fontSize="36" fontWeight="700" fill="#1b2a4a" className="font-headline">{s.n}</text>}
          </svg>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="font-headline text-lg font-semibold">{s.name}</span>
            <span className="text-[15px] text-ink-muted">{s.rule}</span>
            <span className={`text-[15px] font-bold ${s.done ? "text-ngoc-dam" : s.current ? "text-[#a3470f]" : "text-ink-muted"}`}>{s.state}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
