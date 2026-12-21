import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApiError } from "@/server/http";
import { ArrowLeft, BookOpen, CheckCircle2, Headphones, Layers, ListChecks, Search, ShieldCheck } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getDiscoverLesson } from "@/server/services/discover.service";
import { BrocadeBand, LangSonScene } from "@/components/discover/LangSonArt";
import { KindChip } from "@/components/discover/DiscoverViews";
import { TourGuide } from "@/components/discover/TourGuide";

export const metadata: Metadata = { title: "Chặng khám phá – Discover Lang Son" };

export default async function DiscoverLesson({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await requireRole(["STUDENT"], `/student/discover-lang-son/${slug}`);
  const l = await getDiscoverLesson(getDb(), user, slug).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  });
  const reader = `/student/stories/${l.slug}`;
  return (
    <div className="pb-10">
      <header className="relative isolate overflow-hidden text-white" style={{ background: "#173f33" }}>
        {l.hasCover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/api/v1/discover/cover/${l.storyId}`} alt={`Ảnh ${l.meta.placeName}`} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50" />
        ) : (
          <LangSonScene className="absolute inset-0 -z-10 h-full w-full opacity-60" variant={l.meta.kind} />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#173f33] via-[#173f33]/80 to-transparent" aria-hidden />
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <Link href="/student/discover-lang-son" className="inline-flex items-center gap-1 text-sm font-bold text-amber-100 hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Sơ đồ khám phá</Link>
          <p className="mt-3 text-xs font-bold tracking-[0.2em] text-amber-200">{l.meta.area.toUpperCase()} · {l.meta.placeName.toUpperCase()}</p>
          <h1 className="mt-1 font-headline text-3xl font-extrabold sm:text-4xl" lang="en">{l.title}</h1>
          <p className="mt-1 text-lg text-emerald-50">{l.titleVi}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2"><KindChip kind={l.meta.kind} /><span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">{l.meta.gradeLabel}</span><span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-bold">CEFR tham khảo {l.cefrRange}</span>
            {l.completed && <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-extrabold text-emerald-950" data-testid="lesson-explored"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Đã có dấu Khám phá</span>}
          </div>
          <p className="mt-3 max-w-2xl text-sm text-emerald-50">{l.summaryVi}</p>
        </div>
        <BrocadeBand className="h-3 w-full" />
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 pt-6 sm:px-6">
        <section aria-labelledby="learn-h">
          <h2 id="learn-h" className="mb-3 font-headline text-xl font-extrabold text-emerald-950">Học bài</h2>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <li><Link href={reader} className="flex h-full flex-col gap-1 rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-sm hover:border-emerald-700" data-testid="go-read"><BookOpen className="h-6 w-6 text-emerald-700" aria-hidden /><b>1. Đọc & nghe</b><span className="text-xs text-ink-muted">Chữ chạy theo giọng đọc, nghe từng câu, nghe lặp, chỉnh tốc độ, dịch từng câu hoặc cả bài.</span></Link></li>
            <li><Link href={reader} className="flex h-full flex-col gap-1 rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-sm hover:border-emerald-700"><Search className="h-6 w-6 text-emerald-700" aria-hidden /><b>2. Chạm từ để tra</b><span className="text-xs text-ink-muted">Chạm vào từ trong bài để xem nghĩa, IPA, nghe phát âm và lưu vào sổ từ.</span></Link></li>
            <li><Link href={`${reader}#exercises`} className="flex h-full flex-col gap-1 rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-sm hover:border-emerald-700"><ListChecks className="h-6 w-6 text-emerald-700" aria-hidden /><b>3. Đọc hiểu & từ vựng</b><span className="text-xs text-ink-muted">Chấm tự động, giải thích có dẫn chứng từ bài đọc. Làm đạt để nhận dấu Khám phá.</span></Link></li>
            <li><Link href="/student/notebook/review" className="flex h-full flex-col gap-1 rounded-2xl border border-emerald-900/10 bg-white p-4 shadow-sm hover:border-emerald-700"><Layers className="h-6 w-6 text-emerald-700" aria-hidden /><b>4. Flashcard ôn từ</b><span className="text-xs text-ink-muted">Ôn các từ em đã lưu theo lịch 1 – 3 – 7 – 30 ngày.</span></Link></li>
          </ol>
        </section>

        <section aria-labelledby="words-h" className="rounded-3xl border border-emerald-900/10 bg-white p-5">
          <h2 id="words-h" className="flex items-center gap-2 font-headline text-lg font-extrabold text-emerald-950"><Headphones className="h-5 w-5" aria-hidden /> Từ khóa của chặng</h2>
          <p className="text-xs text-ink-muted">Bấm từ để tra nghĩa, IPA và lưu vào sổ từ (tính vào hộ chiếu).</p>
          <div className="mt-2 flex flex-wrap gap-2" data-testid="lesson-words">
            {l.meta.keywords.map((w) => <Link key={w} href={`/student/dictionary?q=${encodeURIComponent(w)}`} className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-bold text-emerald-900 hover:bg-emerald-100" lang="en">{w}</Link>)}
          </div>
        </section>

        <TourGuide slug={l.slug} guide={l.meta.tourGuide} talks={l.talks} userId={user.id} />

        <section aria-labelledby="src-h" className="rounded-3xl border border-emerald-900/10 bg-white p-5 text-sm" data-testid="lesson-sources">
          <h2 id="src-h" className="flex items-center gap-2 font-headline text-lg font-extrabold text-emerald-950"><ShieldCheck className="h-5 w-5" aria-hidden /> Nguồn tham khảo & ghi chú</h2>
          <p className="mt-1 text-ink-muted">{l.meta.factNoteVi}</p>
          {l.meta.sources.length > 0 ? (
            <ol className="mt-2 list-decimal space-y-1 pl-5">{l.meta.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-emerald-800 underline">{s.title}</a></li>)}</ol>
          ) : (
            <p className="mt-2 text-ink-muted">Bài đọc hư cấu, không dùng nguồn tham khảo bên ngoài.</p>
          )}
          <p className="mt-2 text-xs text-ink-muted">{l.sourcesReviewedAt ? `Thầy cô đã đối chiếu nguồn ngày ${new Date(l.sourcesReviewedAt).toLocaleDateString("vi-VN")}.` : "Nguồn đang chờ thầy cô đối chiếu lại."} {l.hasCover ? (l.coverCredit ? `Ảnh: ${l.coverCredit}.` : "") : "Hình là tranh minh họa."}</p>
        </section>
      </div>
    </div>
  );
}
