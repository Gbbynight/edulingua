import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { grammarBook, grammarProgress, grammarReview, grammarTopic } from "@/server/services/grammar.service";
import { textLang, GRAMMAR_LEVEL_ORDER, markedParts, toPublic } from "@/lib/grammar";
import { BUILDERS, PUZZLES } from "@/lib/comparison";
import { BackLink } from "@/components/ui/BackLink";
import { SpeakButton } from "@/components/student/SpeakButton";
import { GrammarQuiz } from "@/components/grammar/GrammarQuiz";
import { SummaryMap } from "@/components/grammar/SummaryMap";
import { ComparisonBuilder } from "@/components/grammar/ComparisonBuilder";
import { SentencePuzzle } from "@/components/grammar/SentencePuzzle";
import { SentenceFrames } from "@/components/grammar/SentenceFrames";
import { SENTENCE_PUZZLES } from "@/lib/sentence-building";
import { TenseGrid } from "@/components/grammar/TenseGrid";
import { TenseVisual } from "@/components/grammar/TenseVisual";
import { PrepositionLab, PrepositionPractice } from "@/components/grammar/PrepositionLab";
import { AgreementLab, AgreementPractice } from "@/components/grammar/AgreementLab";
import { AGREEMENT } from "@/lib/agreement";
import { LABS } from "@/lib/prepositions";
import { SubjectSwitcher } from "@/components/grammar/SubjectSwitcher";

type Params = { params: Promise<{ grade: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await params;
  const review = grammarReview(Number(p.grade), p.slug);
  return { title: review ? `Ôn tập chặng ${review.number}` : grammarTopic(Number(p.grade), p.slug)?.topic.titleVi ?? "Ôn luyện ngữ pháp" };
}

const SECTIONS = [["ly-thuyet", "Lý thuyết, công thức"], ["vi-du", "Ví dụ, phát âm"], ["loi-sai", "Lỗi sai thường gặp"], ["bai-tap", "Bài tập, giải thích"]] as const;

export default async function GrammarTopicPage({ params }: Params) {
  const { grade: g, slug } = await params;
  const grade = Number(g);
  const found = grammarTopic(grade, slug);
  const user = await requireRole(["STUDENT"], `/student/grammar/${encodeURIComponent(g)}/${encodeURIComponent(slug)}`);
  const review = grammarReview(grade, slug);
  if (!found && !review) notFound();
  const best = (await grammarProgress(getDb(), user.id, grade))[slug] ?? {};
  if (review) {
    return (
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-6 sm:px-6">
        <header className="flex flex-col gap-2">
          <BackLink href={`/student/grammar?grade=${grade}`} label={`Ngữ pháp lớp ${grade}`} />
          <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">Ôn tập chặng {review.number}: {review.stage.title}</h1>
          <p>{review.questions.length} câu tổng hợp các chuyên đề của chặng. Câu nào sai, em bấm vào tên chuyên đề để xem lại.</p>
          {best.review && <p className="font-bold text-ngoc-dam">Kết quả tốt nhất: {best.review.correct}/{best.review.total}</p>}
        </header>
        <GrammarQuiz grade={grade} slug={slug} questions={review.questions.map(toPublic)} parts={["review"]} best={best} />
        {review.next && <Link href={`/student/grammar/${grade}/${review.next.slug}`} className="btn-ghost self-end">Chặng {review.number + 1}: {review.next.titleVi} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden /></Link>}
      </div>
    );
  }
  const { topic: t, position, prev, next } = found!;
  // Chuyên đề cuối chặng dẫn sang bài ôn tập của chặng đó
  const stageIndex = grammarBook(grade)!.stages.findIndex((s) => s.topics.at(-1) === slug);
  const stageEnd = stageIndex >= 0 ? grammarBook(grade)!.stages[stageIndex] : null;
  const h2 = "font-headline text-xl font-bold sm:text-2xl";
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-2">
        <BackLink href={`/student/grammar?grade=${grade}`} label={`Ngữ pháp lớp ${grade}`} />
        <p className="text-sm font-bold text-ngoc-dam">Chuyên đề {position} · {t.core ? "Trọng tâm" : "Củng cố nền tảng"}{t.units.length > 0 && ` · Unit ${t.units.join(", ")}`}</p>
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">{t.titleVi}</h1>
        <p lang="en" className="font-semibold text-ink-muted">{t.titleEn}</p>
        <p><strong>Mục tiêu:</strong> {t.goal}</p>
        <SummaryMap map={t.map} />
        <nav aria-label="Các phần của chuyên đề" className="flex flex-wrap gap-x-5">
          {SECTIONS.map(([id, label]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm font-bold text-ngoc-dam underline underline-offset-4">{label}</a>)}
        </nav>
      </header>

      <section aria-labelledby="ly-thuyet" className="flex flex-col gap-4">
        <h2 id="ly-thuyet" className={h2}>Lý thuyết, công thức và cách dùng</h2>
        {slug === "building-sentences" && <SentenceFrames />}
        {slug === "tense-coordinates" && <TenseGrid />}
        {t.visual && <TenseVisual visual={t.visual} />}
        {slug === "present-simple" && <SubjectSwitcher />}
        {LABS[`${grade}/${slug}`] && <PrepositionLab key={`${grade}/${slug}`} grade={grade} slug={slug} />}
        {AGREEMENT[`${grade}/${slug}`] && <AgreementLab key={`${grade}/${slug}`} id={`${grade}/${slug}`} />}
        {BUILDERS[slug]?.map((b) => <ComparisonBuilder key={`${slug}/${b.set}`} {...b} />)}
        <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2">
          {t.theory.map((x) => (
            <div key={x.title} className="card h-full p-4 sm:p-5">
              <h3 className="font-headline font-semibold">{x.title}</h3>
              {x.items.length === 1 ? <p className="mt-1">{x.items[0]}</p> : <ul className="mt-1 list-disc space-y-1 pl-5">{x.items.map((i) => <li key={i}>{i}</li>)}</ul>}
            </div>
          ))}
        </div>
        {!t.visual && <div className="card p-4 sm:p-5">
          <h3 className="font-headline font-semibold">Công thức</h3>
          <dl className="mt-1 divide-y divide-ke">
            {t.formulas.map((f) => (
              <div key={f.pattern} className="grid grid-cols-1 gap-x-5 gap-y-1 py-3 sm:grid-cols-2">
                <dt className="cau-truc">{f.pattern}</dt>
                <dd>{f.use}<br /><span lang="en" className="font-semibold text-ngoc-dam">{f.example}</span></dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-sm text-ink-muted">S: chủ ngữ. V (V1): động từ nguyên thể. V-ing: động từ thêm -ing. V2/V-ed: động từ ở quá khứ đơn. O: tân ngữ.</p>
        </div>}
        {PUZZLES[slug] && <SentencePuzzle key={slug} puzzles={PUZZLES[slug]} />}
        {LABS[`${grade}/${slug}`] && <PrepositionPractice key={`luyen-${grade}/${slug}`} grade={grade} slug={slug} />}
        {AGREEMENT[`${grade}/${slug}`] && <AgreementPractice key={`luyen-${grade}/${slug}`} id={`${grade}/${slug}`} />}
        {slug === "building-sentences" && <SentencePuzzle puzzles={SENTENCE_PUZZLES} title="Ghép từ thành câu" />}
      </section>

      <section aria-labelledby="vi-du" className="flex flex-col gap-4">
        <h2 id="vi-du" className={h2}>Ví dụ minh họa và phát âm</h2>
        <ul className="card divide-y divide-ke px-4 sm:px-5">
          {t.examples.map((e) => {
            const say = e.say ?? e.en.replaceAll("*", "");
            return (
              <li key={e.en} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3" data-testid="grammar-example">
                <div className="min-w-0 flex-[1_1_16rem]">
                  <p lang="en" className="text-lg">{markedParts(e.en).map(([x, on], i) => (on ? <strong key={i} className="text-accent-orange">{x}</strong> : <span key={i}>{x}</span>))}</p>
                  <p className="text-ink-muted">{e.vi}</p>
                </div>
                <div className="flex gap-1.5"><SpeakButton text={say} touch /><SpeakButton text={say} rate={0.7} touch /></div>
              </li>
            );
          })}
        </ul>
        <div>
          <h3 className="font-headline font-semibold">Từ cần đọc đúng</h3>
          <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
            {t.words.map((w) => (
              <li key={w.word} className="flex items-center justify-between gap-2 rounded-2xl bg-white px-3 py-2 shadow-sm">
                <span className="min-w-0"><strong lang="en">{w.word}</strong> <span className="ipa text-sm text-ink-muted">{w.ipa}</span></span>
                <SpeakButton text={w.word} touch />
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-ink-muted">Âm thanh là giọng máy Anh – Anh trên thiết bị, không phải bản thu của người bản xứ.</p>
      </section>

      <section aria-labelledby="loi-sai" className="flex flex-col gap-4">
        <h2 id="loi-sai" className={h2}>Các lỗi sai thường gặp</h2>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {t.errors.map((e) => (
            <li key={e.wrong} className="card p-4">
              <p>Sai: <span lang={textLang(e.wrong)} className="loi-sai">{e.wrong}</span></p>
              <p>Đúng: <span lang="en" className="font-bold text-on-success-container">{e.right}</span></p>
              <p className="mt-2 text-sm text-ink-muted">{e.why}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="bai-tap" className="flex flex-col gap-4">
        <h2 id="bai-tap" className={h2}>Bài tập, đáp án và giải thích</h2>
        <GrammarQuiz key={`${grade}/${slug}`} grade={grade} slug={slug} questions={t.questions.map(toPublic)} parts={t.questions.some((q) => q.level === "test") ? [...GRAMMAR_LEVEL_ORDER, "test"] : GRAMMAR_LEVEL_ORDER} best={best} />
      </section>

      <p className="text-sm text-ink-muted">Học liệu tự biên soạn, chưa có xác nhận rà soát của giáo viên bộ môn.</p>
      <nav aria-label="Chuyên đề khác" className="flex flex-wrap justify-between gap-3">
        {prev && <Link href={`/student/grammar/${grade}/${prev.slug}`} className="btn-ghost"><ArrowLeft className="h-4 w-4 shrink-0" aria-hidden /> {prev.titleVi}</Link>}
        {stageEnd ? <Link href={`/student/grammar/${grade}/${stageEnd.review.slug}`} className="btn-ghost ml-auto" data-testid="grammar-next">Ôn tập chặng {stageIndex + 1} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden /></Link> : next && <Link href={`/student/grammar/${grade}/${next.slug}`} className="btn-ghost ml-auto" data-testid="grammar-next">{next.titleVi} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden /></Link>}
      </nav>
    </div>
  );
}
