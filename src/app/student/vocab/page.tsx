import Link from "next/link";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ChevronRight, CalendarClock, Lightbulb, Network } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { dueMaps, mapProgress, VOCAB_MAP_WORD_COUNT, VOCAB_MAPS } from "@/server/services/vocab-maps.service";
import { VOCAB_GRADES, vocabBook, vocabProgressAll } from "@/server/services/vocab-topics.service";
import { localDate } from "@/lib/learning";
import { BackLink } from "@/components/ui/BackLink";
import { readGoal, VOCAB_GOAL_COOKIE } from "@/lib/vocab-topics";
import { GoalPicker } from "@/components/vocab-topics/GoalPicker";
import { WordPicture } from "@/components/vocab-topics/WordPicture";

export const metadata: Metadata = { title: "Từ vựng theo chủ đề" };

export default async function VocabHub({ searchParams }: { searchParams: Promise<{ grade?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/vocab");
  const wanted = Number((await searchParams).grade ?? user.grade);
  const grade = VOCAB_GRADES.includes(wanted) ? wanted : VOCAB_GRADES[0];
  const book = vocabBook(grade)!;
  const all = await vocabProgressAll(getDb(), user.id);
  const progress = all[grade] ?? {};
  // Nhắc ôn và mục tiêu tính cả bốn khối, vì em có thể học thêm từ của khối khác
  const groups = VOCAB_GRADES.flatMap((k) => vocabBook(k)!.topics.flatMap((t) => t.groups.map((g, i) => ({ k, t, g, n: i + 1, s: all[k]?.[`${t.slug}/${i + 1}`] }))));
  const today = localDate();
  const mapsDue = dueMaps(await mapProgress(getDb(), user.id), today).length;
  const goal = readGoal((await cookies()).get(VOCAB_GOAL_COOKIE)?.value);
  const newToday = groups.filter((x) => x.s?.started === today);
  const due = groups.filter((x) => x.s?.due && x.s.due <= today);
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-2">
        <BackLink href="/student/practice" label="Luyện" />
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">Từ vựng theo chủ đề</h1>
        <p className="text-ink-muted">Mỗi chủ đề chia thành nhóm 6 đến 8 từ. Mỗi ngày em học một nhóm mới, rồi ôn lại nhóm cũ khi đến hạn.</p>
        <Link href="/student/vocab/cach-hoc" className="btn-ghost self-start"><Lightbulb className="h-4 w-4 text-accent-orange" aria-hidden /> Cách học từ vựng</Link>
      </div>
      <Link href="/student/vocab/so-do" className="flex min-h-16 items-center gap-3 rounded-3xl border-2 border-ngoc bg-white p-4 hover:bg-[#FBFCF9]" data-testid="vocab-maps-link">
        <Network className="h-8 w-8 shrink-0 text-ngoc-dam" aria-hidden />
        <span className="min-w-0 flex-1"><span className="font-headline text-lg font-semibold">Học bằng mind map</span><span className="block text-sm text-ink-muted">{VOCAB_MAPS.length} sơ đồ theo họ từ, chủ đề và vần, {VOCAB_MAP_WORD_COUNT} từ</span>{mapsDue > 0 && <span className="block text-sm font-bold text-accent-orange">Hôm nay cần ôn {mapsDue} sơ đồ</span>}</span>
        <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
      </Link>
      <nav aria-label="Chọn khối" className="flex flex-wrap gap-2">
        {VOCAB_GRADES.map((g) => (
          <Link key={g} href={`/student/vocab?grade=${g}`} aria-current={g === grade ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-2xl border-2 px-4 text-sm font-bold ${g === grade ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>Lớp {g}</Link>
        ))}
      </nav>
      {due.length > 0 && (
        <section aria-labelledby="can-on" className="flex flex-col gap-3" data-testid="vocab-due">
          <h2 id="can-on" className="flex items-center gap-2 font-headline text-xl font-bold"><CalendarClock className="h-5 w-5 text-accent-orange" aria-hidden /> Hôm nay cần ôn</h2>
          <ul className="flex flex-col gap-2">
            {due.map(({ k, t, g, n }) => (
              <li key={`${k}/${t.slug}/${n}`}>
                <Link href={`/student/vocab/${k}/${t.slug}/${n}?on=1`} prefetch={false} className="flex min-h-14 items-center gap-3 rounded-2xl bg-cham px-4 py-3 text-white hover:bg-cham-2">
                  <span className="min-w-0 flex-1"><span className="font-headline font-semibold">{g.title}</span><span className="block text-sm text-[#D3DCEC]">Lớp {k}, {t.titleVi}, {g.words.length} từ</span></span>
                  <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <GoalPicker goal={goal} done={newToday.length} words={newToday.reduce((n, x) => n + x.g.words.length, 0)} />
      <ul className="grid grid-cols-1 gap-3 md:grid-cols-2" aria-label={`Chủ đề lớp ${grade}`}>
        {book.topics.map((t) => {
          const learned = t.groups.filter((_, i) => progress[`${t.slug}/${i + 1}`]).length;
          const pics = t.groups.flatMap((g) => g.words).filter((w) => w.image).slice(0, 4);
          return (
            <li key={t.slug}>
              <Link href={`/student/vocab/${grade}/${t.slug}`} prefetch={false} className="flex h-full flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm hover:bg-[#FBFCF9]" data-testid="vocab-topic">
                <span className="flex gap-2" aria-hidden>{pics.map((w) => <WordPicture key={w.word} image={w.image!} size={44} />)}</span>
                <span className="flex flex-col">
                  <span className="font-headline text-lg font-semibold">{t.titleVi}</span>
                  <span className="text-sm text-ink-muted">Unit {t.unit}: <span lang="en">{t.titleEn}</span></span>
                  <span className="mt-1 text-sm font-semibold text-ngoc-dam">{t.groups.reduce((n, g) => n + g.words.length, 0)} từ, đã học {learned}/{t.groups.length} nhóm</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
