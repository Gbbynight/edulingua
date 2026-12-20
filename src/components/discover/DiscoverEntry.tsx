import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";
import { BrocadeBand, LangSonScene } from "./LangSonArt";

/** Lối vào nổi bật của Khám phá Xứ Lạng (trang chủ học sinh, Kho truyện). Số liệu do trang gọi truyền vào (từ CSDL). */
export function DiscoverEntry({ published, explored }: { published: number; explored: number | null }) {
  return (
    <Link href="/student/discover-lang-son" className="group relative isolate block overflow-hidden rounded-3xl text-white shadow-md" style={{ background: "#173f33" }} data-testid="discover-entry">
      <LangSonScene className="absolute inset-0 -z-10 h-full w-full opacity-50 motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#173f33] via-[#173f33]/85 to-transparent" aria-hidden />
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6">
        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-[0.25em] text-amber-200">LEARN ENGLISH THROUGH LOCAL CULTURE</p>
          <p className="font-headline text-2xl font-extrabold">Discover Lang Son · Khám phá Xứ Lạng</p>
          <p className="text-sm text-emerald-50">
            {published ? `${published} chặng khám phá` : "Các chặng đang chờ thầy cô duyệt"} · đọc, nghe, học từ và làm hướng dẫn viên du lịch
            {explored !== null && published > 0 ? ` · em đã khám phá ${explored}/${published}` : ""}
          </p>
        </div>
        <span className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 font-bold text-emerald-950">
          <Compass className="h-5 w-5" aria-hidden /> Khám phá <ArrowRight className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
      <BrocadeBand className="h-2 w-full" />
    </Link>
  );
}
