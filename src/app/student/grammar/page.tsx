import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, CircleCheck, ClipboardCheck } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { GRAMMAR_GRADES, grammarBook, grammarProgress } from "@/server/services/grammar.service";
import { GRAMMAR_LEVEL_ORDER, PART_LABEL } from "@/lib/grammar";
import { BackLink } from "@/components/ui/BackLink";
import { PhaseNotice } from "@/components/ui/Status";

export const metadata: Metadata = { title: "Ôn luyện ngữ pháp" };

export default async function GrammarHub({ searchParams }: { searchParams: Promise<{ grade?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/grammar");
  const wanted = Number((await searchParams).grade ?? user.grade);
  const grade = GRAMMAR_GRADES.includes(wanted) ? wanted : GRAMMAR_GRADES[0];
  const book = grammarBook(grade)!;
  const progress = await grammarProgress(getDb(), user.id, grade);
  const bySlug = new Map(book.topics.map((t, i) => [t.slug, { t, n: i + 1 }]));
  const pending = [6, 7, 8, 9].filter((g) => !GRAMMAR_GRADES.includes(g));
  const finished = book.topics.filter((t) => GRAMMAR_LEVEL_ORDER.every((l) => progress[t.slug]?.[l])).length;
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-2">
        <BackLink href="/student/practice" label="Luyện" />
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">Ôn luyện ngữ pháp</h1>
        <p className="text-ink-muted">Mỗi chuyên đề có lý thuyết, công thức, ví dụ nghe được, lỗi sai thường gặp và bài tập ba mức. Em nên học lần lượt từ trên xuống, xong mỗi chặng thì làm bài ôn tập.</p>
      </div>
      <nav aria-label="Chọn khối" className="flex flex-wrap gap-2">
        {GRAMMAR_GRADES.map((g) => (
          <Link key={g} href={`/student/grammar?grade=${g}`} aria-current={g === grade ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-2xl border-2 px-4 text-sm font-bold ${g === grade ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>Lớp {g}</Link>
        ))}
      </nav>
      {pending.length > 0 && <PhaseNotice>Ngữ pháp lớp {pending.join(", ")} đang được soạn.</PhaseNotice>}
      <p className="font-bold" data-testid="grammar-finished">Lớp {grade}: em đã làm bài đủ ba mức ở {finished}/{book.topics.length} chuyên đề.</p>
      {book.stages.map((s, i) => (
        <section key={s.title} aria-labelledby={`chang-${i + 1}`} className="flex flex-col gap-3" data-testid="grammar-stage">
          <div>
            <h2 id={`chang-${i + 1}`} className="font-headline text-xl font-bold">Chặng {i + 1}: {s.title}</h2>
            <p className="text-sm text-ink-muted">{s.note}</p>
          </div>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {s.topics.map((slug) => {
              const { t, n } = bySlug.get(slug)!;
              const best = progress[slug];
              const done = GRAMMAR_LEVEL_ORDER.filter((l) => best?.[l]);
              return (
                <li key={slug}>
                  <Link href={`/student/grammar/${grade}/${slug}`} prefetch={false} className="flex h-full min-h-16 items-center gap-3 rounded-3xl bg-white p-4 shadow-sm hover:bg-[#FBFCF9]" data-testid="grammar-topic">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#DDEFEC] font-headline font-bold text-[#0A524B] tabular">{n}</span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="font-headline font-semibold">{t.titleVi}</span>
                      <span lang="en" className="text-sm text-ink-muted">{t.titleEn}</span>
                      {(done.length > 0 || best?.test) && <span className="mt-1 text-sm font-semibold text-ngoc-dam">{[...done, ...(best?.test ? (["test"] as const) : [])].map((l) => `${PART_LABEL[l]} ${best![l]!.correct}/${best![l]!.total}`).join(" · ")}</span>}
                    </span>
                    {done.length === 3 ? <CircleCheck className="h-5 w-5 shrink-0 text-ngoc-dam" aria-label="Đã làm đủ ba mức" /> : <ChevronRight className="h-5 w-5 shrink-0 text-thocam" aria-hidden />}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link href={`/student/grammar/${grade}/${s.review.slug}`} prefetch={false} className="flex h-full min-h-16 items-center gap-3 rounded-3xl bg-cham p-4 text-white shadow-sm hover:bg-cham-2" data-testid="grammar-review">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-lua text-cham"><ClipboardCheck className="h-5 w-5" aria-hidden /></span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="font-headline font-semibold">Ôn tập chặng {i + 1}</span>
                  <span className="text-sm text-[#D3DCEC]">{s.review.questions.length} câu tổng hợp{progress[s.review.slug]?.review && ` · tốt nhất ${progress[s.review.slug].review!.correct}/${progress[s.review.slug].review!.total}`}</span>
                </span>
                <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
              </Link>
            </li>
          </ul>
        </section>
      ))}
    </div>
  );
}
