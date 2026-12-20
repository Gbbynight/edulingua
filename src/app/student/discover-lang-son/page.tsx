import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Compass, Mic } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listDiscover } from "@/server/services/discover.service";
import { BrocadeBand, LangSonScene } from "@/components/discover/LangSonArt";
import { DiscoverMap, KindChip, PassportCard } from "@/components/discover/DiscoverViews";

export const metadata: Metadata = { title: "Discover Lang Son – Khám phá Xứ Lạng" };

export default async function DiscoverHub() {
  const user = await requireRole(["STUDENT"], "/student/discover-lang-son");
  const { lessons, passport } = await listDiscover(getDb(), user);
  const names = Object.fromEntries(lessons.map((l) => [l.slug, l.meta.placeName]));
  const next = lessons.find((l) => !l.completed);
  return (
    <div className="pb-10">
      <header className="relative isolate overflow-hidden text-white" style={{ background: "#173f33" }}>
        <LangSonScene className="absolute inset-0 -z-10 h-full w-full opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#173f33] via-[#173f33]/85 to-transparent" aria-hidden />
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="text-xs font-bold tracking-[0.25em] text-amber-200">LEARN ENGLISH THROUGH LOCAL CULTURE</p>
          <h1 className="mt-2 font-headline text-4xl font-extrabold leading-tight sm:text-5xl">Discover Lang Son</h1>
          <p className="mt-1 text-xl font-bold text-amber-100">Khám phá Xứ Lạng</p>
          <p className="mt-3 max-w-xl text-sm text-emerald-50 sm:text-base">Mỗi chặng là một địa danh, món ăn hay nét văn hóa quê em. Đọc – nghe – học từ, rồi hóa thân thành <b>hướng dẫn viên du lịch</b> giới thiệu quê hương bằng tiếng Anh.</p>
          {next && (
            <Link href={`/student/discover-lang-son/${next.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 font-bold text-emerald-950 shadow hover:bg-amber-300" data-testid="discover-next">
              <Compass className="h-5 w-5" aria-hidden /> {passport && passport.stamps > 0 ? "Khám phá chặng tiếp theo" : "Bắt đầu hành trình"}: {next.meta.placeName}
            </Link>
          )}
        </div>
        <BrocadeBand className="h-3 w-full" />
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 pt-6 sm:px-6 lg:grid-cols-5">
        {lessons.length === 0 ? (
          <p className="card p-6 text-sm text-ink-muted lg:col-span-5" data-testid="discover-empty">Các bài Khám phá Xứ Lạng đang chờ thầy cô duyệt nội dung và nguồn tham khảo. Em quay lại sau nhé!</p>
        ) : (
          <>
            <section className="lg:col-span-3" aria-labelledby="map-h">
              <h2 id="map-h" className="mb-2 font-headline text-xl font-extrabold text-emerald-950">Sơ đồ khám phá</h2>
              <DiscoverMap lessons={lessons} hrefBase="/student/discover-lang-son" />
            </section>
            <div className="lg:col-span-2">{passport && <PassportCard passport={passport} names={names} />}</div>
            <section className="lg:col-span-5" aria-labelledby="stops-h">
              <h2 id="stops-h" className="mb-3 font-headline text-xl font-extrabold text-emerald-950">Các chặng khám phá</h2>
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="discover-lessons">
                {lessons.map((l, i) => (
                  <li key={l.slug}>
                    <Link href={`/student/discover-lang-son/${l.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-900/10 bg-white shadow-sm motion-safe:transition hover:-translate-y-0.5 hover:shadow-md" data-testid="discover-card">
                      <div className="relative h-28 overflow-hidden">
                        <LangSonScene className="h-full w-full" variant={l.meta.kind} />
                        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-xs font-extrabold text-emerald-900">Chặng {i + 1}</span>
                        {l.completed && <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-400 px-2 py-0.5 text-xs font-extrabold text-emerald-950"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Đã khám phá</span>}
                      </div>
                      <div className="flex flex-1 flex-col gap-2 p-4">
                        <div className="flex flex-wrap items-center gap-2"><KindChip kind={l.meta.kind} /><span className="text-xs font-semibold text-ink-muted">{l.meta.gradeLabel} · {l.cefrRange}</span></div>
                        <h3 className="font-headline text-lg font-extrabold leading-snug text-emerald-950" lang="en">{l.title}</h3>
                        <p className="text-sm text-ink-muted">{l.titleVi}</p>
                        <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-emerald-800">Vào chặng <ArrowRight className="h-4 w-4 motion-safe:transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
            <p className="flex items-start gap-2 text-xs text-ink-muted lg:col-span-5"><Mic className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> Bài đọc do nhóm phát triển soạn với AI hỗ trợ, đã được thầy cô duyệt trước khi xuất bản. Nhân vật và hội thoại là hư cấu; thông tin địa phương có nguồn tham khảo ở từng chặng. Hình là tranh minh họa, không phải ảnh chụp địa danh.</p>
          </>
        )}
      </div>
    </div>
  );
}
