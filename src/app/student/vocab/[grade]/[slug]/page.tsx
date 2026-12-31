import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Printer } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { vocabProgress, vocabTests, vocabTopic } from "@/server/services/vocab-topics.service";
import { localDate } from "@/lib/learning";
import { VOCAB_REVIEW_DAYS } from "@/lib/vocab-topics";
import { BackLink } from "@/components/ui/BackLink";
import { WordPicture } from "@/components/vocab-topics/WordPicture";
import { dueText } from "@/components/vocab-topics/due";

type Params = { params: Promise<{ grade: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await params;
  return { title: vocabTopic(Number(p.grade), p.slug)?.titleVi ?? "Từ vựng theo chủ đề" };
}

export default async function VocabTopicPage({ params }: Params) {
  const { grade: g, slug } = await params;
  const grade = Number(g);
  const user = await requireRole(["STUDENT"], `/student/vocab/${encodeURIComponent(g)}/${encodeURIComponent(slug)}`);
  const topic = vocabTopic(grade, slug);
  if (!topic) notFound();
  const [progress, tests] = await Promise.all([vocabProgress(getDb(), user.id, grade), vocabTests(getDb(), user.id, grade)]);
  const best = tests[slug];
  const today = localDate();
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-2">
        <BackLink href={`/student/vocab?grade=${grade}`} label={`Từ vựng lớp ${grade}`} />
        <p className="text-sm font-bold text-ngoc-dam">Unit {topic.unit}: <span lang="en">{topic.titleEn}</span></p>
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">{topic.titleVi}</h1>
        <p>Học xong một nhóm, em ôn lại sau {VOCAB_REVIEW_DAYS.join(", ")} ngày để nhớ lâu.</p>
      </header>
      <ol className="flex flex-col gap-4">
        {topic.groups.map((group, i) => {
          const s = progress[`${slug}/${i + 1}`];
          const isDue = Boolean(s?.due && s.due <= today);
          const base = `/student/vocab/${grade}/${slug}/${i + 1}`;
          return (
            <li key={group.title} className="card flex flex-col gap-4 p-4 sm:p-5" data-testid="vocab-group">
              <div>
                <h2 className="font-headline text-lg font-bold">Nhóm {i + 1}: {group.title}</h2>
                {s && <p className={`text-sm font-semibold ${isDue ? "text-accent-orange" : "text-ngoc-dam"}`}>Viết đúng nhiều nhất {s.best.correct}/{s.best.total} từ. {dueText(s, today)}</p>}
              </div>
              <ul className="flex flex-wrap gap-2" lang="en">
                {group.words.map((w) => (
                  <li key={w.word} className="inline-flex min-h-9 items-center gap-1.5 rounded-xl bg-nen px-2.5 text-sm font-semibold">{w.image && <WordPicture image={w.image} size={22} />}{w.word}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                {isDue ? (
                  <><Link href={`${base}?on=1`} className="btn-quest">Ôn ngay</Link><Link href={base} className="btn-ghost">Học lại từ đầu</Link></>
                ) : (
                  <Link href={base} className={s ? "btn-ghost" : "btn-quest"}>{s ? "Học lại" : `Học ${group.words.length} từ`}</Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <section className="card flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
        <div><h2 className="font-headline text-lg font-bold">Kiểm tra cả chủ đề</h2><p className={best ? "text-sm font-semibold text-ngoc-dam" : "text-sm text-ink-muted"}>{best ? `Điểm cao nhất ${best.correct}/${best.total}. Em được làm lại.` : `Làm sau khi học xong ${topic.groups.length} nhóm. Được làm lại, lấy điểm cao nhất.`}</p></div>
        <Link href={`/student/vocab/${grade}/${slug}/kiem-tra`} className="btn-ghost">Vào kiểm tra</Link>
      </section>
      <Link href={`/student/vocab/${grade}/${slug}/phieu`} className="btn-ghost self-start"><Printer className="h-4 w-4" aria-hidden /> Phiếu giấy để in</Link>
      <p className="text-sm text-ink-muted">Âm thanh là giọng máy Anh – Anh trên thiết bị. Học liệu tự biên soạn, chưa có xác nhận rà soát của giáo viên bộ môn.</p>
    </div>
  );
}
