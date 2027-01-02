import Link from "next/link";
import { ArrowRight, BookOpen, Check, ClipboardCheck, Flame, Map as MapIcon, Medal, RotateCcw, Trophy, type LucideIcon } from "lucide-react";
import { starPath } from "@/lib/star-anise";
import { Fox } from "@/components/brand/Fox";
import type { weekDays } from "@/lib/learning";
import type { Journey } from "@/lib/journey";

const STAR = starPath(60, 62, 54, 30);
const ICONS: LucideIcon[] = [ClipboardCheck, RotateCcw, BookOpen, Trophy];
const SHORT = ["Đầu vào", "Ôn câu sai", "Kĩ năng", "Thi thử"];

/** Tuần này của em: mỗi ngày có học là một bông hoa hồi vàng (ngày có hoạt động học thật). */
export function WeekCard({ streak, toSteady, week }: { streak: number; /** Còn mấy ngày liền nữa thì nhận huy hiệu Đều đặn; null: đã nhận hoặc hôm nay chưa làm bài. */ toSteady: number | null; week: ReturnType<typeof weekDays> }) {
  const studiedToday = week.some((d) => d.today && d.studied);
  return (
    <section className="flex flex-col gap-3 rounded-3xl bg-[#fff0c9] p-5" aria-labelledby="week-h" data-testid="week-card">
      <h2 id="week-h" className="flex items-center gap-3 font-headline text-xl font-semibold">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#b4500f] text-white"><Flame className="h-6 w-6" fill="currentColor" aria-hidden /></span>
        <span data-testid="streak">{streak > 0 ? `${streak} ngày liên tiếp` : "Tuần này của em"}</span>
      </h2>
      <ol className="grid grid-cols-7 gap-1">
        {week.map((d) => (
          <li key={d.date} className="flex flex-col items-center gap-1" data-studied={d.studied} aria-current={d.today ? "date" : undefined}>
            <span className={`text-sm font-bold ${d.today ? "rounded-full bg-cham px-2 text-white" : "px-1"}`}>{d.label}</span>
            <svg viewBox="0 0 120 124" className="w-full max-w-11" role="img" aria-label={d.studied ? "Có học" : "Chưa học"}>
              <path d={STAR} fill={d.studied ? "#f0a92b" : "#fff"} stroke={d.studied ? "#b4500f" : "#dcc27a"} strokeWidth="5" />
              <circle cx="60" cy="62" r="20" fill={d.studied ? "#fff" : "#fff7e0"} />
              {d.studied && <path d="M50 63l7 7 13-15" fill="none" stroke="#8a3c09" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />}
            </svg>
          </li>
        ))}
      </ol>
      <p className="mt-auto text-base">{studiedToday ? toSteady ? `Học thêm ${toSteady} ngày liền nữa để nhận huy hiệu Đều đặn.` : "Hôm nay em đã học rồi. Giữ nhịp nhé!" : streak > 0 ? "Học một bài hôm nay để giữ chuỗi ngày." : week.some((d) => d.studied) ? "Học một bài hôm nay để bắt đầu lại chuỗi ngày." : "Học một bài để bông hoa đầu tiên sáng lên."}</p>
    </section>
  );
}

/** Bốn chặng thu nhỏ trên nền tranh Mẫu Sơn; bấm vào để mở trang Hành trình. */
export function JourneyStrip({ journey, badges }: { journey: Journey; badges: number }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#a9d9ea]" aria-labelledby="strip-h" data-testid="journey-strip">
      {/* eslint-disable-next-line @next/next/no-img-element -- ảnh tĩnh đã nén, dùng chung với trang Hành trình */}
      <img src="/images/student/mau-son-phone.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
      <div className="relative m-3 flex flex-col gap-4 rounded-2xl bg-white/95 p-4 sm:mr-[22%] sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 id="strip-h" className="flex items-center gap-2 font-headline text-lg font-semibold sm:text-xl"><MapIcon className="h-6 w-6 shrink-0 text-ngoc-dam" aria-hidden /> Hành trình của em</h2>
          <span className="shrink-0 text-base font-bold text-ngoc-dam">{journey.doneCount}/4 chặng</span>
        </div>
        <div className="relative">
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-[21px] h-1 rounded-full bg-[#c5d6e6]" />
        <ol className="relative grid grid-cols-4">
          {journey.stages.map((s, i) => {
            const Icon = s.done ? Check : ICONS[i];
            return (
              <li key={s.n} className="relative flex flex-col items-center gap-1 text-center">
                <span className={`grid h-11 w-11 place-items-center rounded-full border-4 border-white ${s.done ? "bg-ngoc-dam text-white" : s.current ? "bg-hoi text-cham" : "bg-[#dbe5f0] text-cham"}`}><Icon className="h-5 w-5" strokeWidth={2.4} aria-hidden /></span>
                <span className="text-[13px] font-bold leading-tight sm:text-[15px]">{SHORT[i]}</span>
                <span className="sr-only">{s.done ? "đã xong" : s.current ? "em đang ở đây" : "chưa xong"}</span>
              </li>
            );
          })}
        </ol>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <Link href="/student/journey" className="inline-flex min-h-11 items-center gap-1 text-base font-bold text-ngoc-dam underline underline-offset-4">Mở bản đồ <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <span className="inline-flex items-center gap-1.5 text-[15px] font-bold" data-testid="strip-badges"><Medal className="h-5 w-5 text-[#b4500f]" aria-hidden /> {badges}/6 huy hiệu</span>
        </div>
      </div>
      <Fox lazy sizes="170px" className="absolute bottom-3 right-[2.5%] hidden h-40 lg:block" />
    </section>
  );
}
