import Link from "next/link";
import { BookOpenCheck, Landmark, Mountain, Music, School, Soup, Stamp, Compass, Mic } from "lucide-react";
import { PLACE_KIND_VI, UPCOMING_PLACES, type Passport } from "@/lib/discover";
import { LS_COLORS } from "./LangSonArt";

type MapLesson = { slug: string; title: string; completed: boolean; meta: { placeName: string; mapX: number; mapY: number; kind: string } };

/** Neo nhãn theo vị trí để không bị cắt ở mép sơ đồ (điện thoại 360px). */
const anchor = (x: number) => (x >= 72 ? "-translate-x-[88%]" : x <= 24 ? "-translate-x-[12%]" : "-translate-x-1/2");

export const KIND_ICON: Record<string, typeof Mountain> = { "school-life": School, food: Soup, nature: Mountain, festival: Landmark, heritage: Music, history: Landmark, culture: Music };

/**
 * Sơ đồ khám phá (MINH HỌA – không theo tỉ lệ, không phải bản đồ hành chính).
 * Bài đã xuất bản là liên kết thật; địa danh sắp có chỉ là nhãn (không phải nút bấm).
 */
export function DiscoverMap({ lessons, hrefBase }: { lessons: MapLesson[]; hrefBase: string }) {
  return (
    <figure className="relative overflow-hidden rounded-3xl border border-emerald-900/10" style={{ background: LS_COLORS.mist }} data-testid="discover-map">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M18 8 Q40 2 58 10 Q78 14 90 30 Q97 48 90 66 Q84 86 62 94 Q40 98 24 88 Q8 76 6 56 Q4 34 18 8 Z" fill="#cfe6d8" stroke={LS_COLORS.forest} strokeWidth="0.6" strokeDasharray="1.5 1.2" />
        <path d="M14 70 Q24 60 30 66 Q36 56 44 64" fill="none" stroke="#9cc9b3" strokeWidth="0.8" />
        <path d="M60 24 Q68 16 74 22 Q80 14 86 22" fill="none" stroke="#9cc9b3" strokeWidth="0.8" />
      </svg>
      <div className="relative aspect-square w-full sm:aspect-[16/10]">
        {UPCOMING_PLACES.map((p) => (
          <span key={p.name} className={`absolute ${anchor(p.mapX)} -translate-y-1/2 whitespace-nowrap rounded-full border border-dashed border-emerald-900/30 bg-white/70 px-2 py-0.5 text-[10px] font-semibold text-emerald-900/70 sm:text-xs`} style={{ left: `${p.mapX}%`, top: `${p.mapY}%` }}>
            {p.name} <span className="hidden sm:inline">· </span>sắp có
          </span>
        ))}
        {lessons.map((l, i) => {
          const Icon = KIND_ICON[l.meta.kind] ?? Compass;
          return (
            <Link
              key={l.slug}
              href={`${hrefBase}/${l.slug}`}
              className={`group absolute flex ${anchor(l.meta.mapX)} -translate-y-1/2 flex-col ${l.meta.mapX >= 72 ? "items-end" : l.meta.mapX <= 24 ? "items-start" : "items-center"} gap-1 focus-visible:outline-none`}
              style={{ left: `${l.meta.mapX}%`, top: `${l.meta.mapY}%` }}
              aria-label={`Chặng ${i + 1}: ${l.meta.placeName} – ${l.title}${l.completed ? " (đã khám phá)" : ""}`}
              data-testid="map-point"
            >
              <span className={`relative grid h-11 w-11 place-items-center rounded-full border-2 shadow-md transition-transform motion-safe:group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-amber-300 ${l.completed ? "border-amber-300 bg-amber-400 text-emerald-950" : "border-white bg-emerald-800 text-white"}`}>
                <Icon className="h-5 w-5" aria-hidden />
                {!l.completed && <span className="absolute inset-0 rounded-full border-2 border-emerald-700 motion-safe:animate-ping motion-safe:[animation-duration:2.6s] opacity-40" aria-hidden />}
              </span>
              <span className="max-w-[7.5rem] rounded-lg bg-white/90 px-2 py-0.5 text-center text-[11px] font-bold leading-tight text-emerald-950 shadow-sm sm:text-xs">{l.meta.placeName}</span>
            </Link>
          );
        })}
      </div>
      <figcaption className="relative border-t border-emerald-900/10 bg-white/80 px-3 py-1.5 text-[11px] text-emerald-900/80">Sơ đồ minh họa, không theo tỉ lệ. Điểm sáng màu vàng là chặng em đã khám phá.</figcaption>
    </figure>
  );
}

/** Hộ chiếu khám phá – số liệu tính từ CSDL (lib/discover.ts → buildPassport). */
export function PassportCard({ passport, names }: { passport: Passport; names: Record<string, string> }) {
  return (
    <section className="overflow-hidden rounded-3xl text-white shadow-lg" style={{ background: LS_COLORS.indigo }} aria-labelledby="passport-h" data-testid="passport">
      <div className="flex flex-wrap items-start justify-between gap-3 p-5">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-amber-200">MY LANG SON PASSPORT</p>
          <h2 id="passport-h" className="font-headline text-2xl font-extrabold">Hộ chiếu khám phá Xứ Lạng</h2>
        </div>
        <div className="text-right">
          <p className="font-mono text-3xl font-extrabold" data-testid="passport-stamps">{passport.stamps}/{passport.maxStamps}</p>
          <p className="text-xs text-indigo-100">dấu xác nhận</p>
        </div>
      </div>
      <div className="mx-5 h-2 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={passport.percent} aria-label="Tiến độ hộ chiếu">
        <div className="h-full rounded-full bg-amber-400 motion-safe:transition-all" style={{ width: `${passport.percent}%` }} />
      </div>
      <dl className="grid grid-cols-3 gap-2 p-5 text-center">
        <div className="rounded-2xl bg-white/10 p-2"><dt className="text-[11px] text-indigo-100">Chặng đã khám phá</dt><dd className="font-mono text-xl font-bold" data-testid="passport-explored">{passport.explored}/{passport.stops.length}</dd></div>
        <div className="rounded-2xl bg-white/10 p-2"><dt className="text-[11px] text-indigo-100">Dấu hướng dẫn viên</dt><dd className="font-mono text-xl font-bold">{passport.guides}</dd></div>
        <div className="rounded-2xl bg-white/10 p-2"><dt className="text-[11px] text-indigo-100">Từ của bài đã lưu</dt><dd className="font-mono text-xl font-bold">{passport.wordsSaved}/{passport.wordsTotal}</dd></div>
      </dl>
      <ul className="grid gap-2 bg-white/5 p-5 sm:grid-cols-2" data-testid="passport-stops">
        {passport.stops.map((s) => (
          <li key={s.slug} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3" data-testid={`stop-${s.slug}`}>
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-dashed ${s.explored ? "rotate-[-8deg] border-amber-300 bg-amber-400 text-indigo-950" : "border-white/40 text-white/50"}`} title={s.explored ? "Đã có dấu Khám phá" : "Chưa có dấu"}>
              <Stamp className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0 text-sm">
              <p className="font-bold">{names[s.slug] ?? s.placeName}</p>
              <p className="text-xs text-indigo-100">
                {s.explored ? "✓ Đã khám phá" : "Chưa hoàn thành bài"} ·{" "}
                {s.guide === "stamped" ? "✓ Hướng dẫn viên" : s.guide === "pending" ? "Bài nói chờ thầy cô chấm" : s.guide === "retry" ? "Thầy cô đề nghị nói lại" : "Chưa nộp bài nói"}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <details className="border-t border-white/10 px-5 py-3 text-xs text-indigo-100">
        <summary className="cursor-pointer font-bold text-white">Cách nhận dấu</summary>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li><BookOpenCheck className="mr-1 inline h-3.5 w-3.5" aria-hidden />Dấu <b>Khám phá</b>: hoàn thành bài đọc như ở Kho truyện (xem hết các câu, đủ thời gian đọc hoặc nghe, làm bài tập đạt yêu cầu). Chỉ mở trang thì chưa được dấu.</li>
          <li><Mic className="mr-1 inline h-3.5 w-3.5" aria-hidden />Dấu <b>Hướng dẫn viên</b>: nộp bài nói và được thầy cô chấm từ 15/25 điểm trở lên.</li>
        </ul>
      </details>
    </section>
  );
}

export function KindChip({ kind }: { kind: string }) {
  const Icon = KIND_ICON[kind] ?? Compass;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-900">
      <Icon className="h-3.5 w-3.5" aria-hidden /> {PLACE_KIND_VI[kind as keyof typeof PLACE_KIND_VI] ?? kind}
    </span>
  );
}
