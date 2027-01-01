import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { entriesByHeadword } from "@/server/services/dictionary.service";
import { PRONUNCIATION_LESSON_COUNT, pronunciationLesson, pronunciationProgress } from "@/server/services/pronunciation-lessons.service";
import { mouthFor } from "@/lib/mouth";
import { markedParts, pairHeads, publicLesson, sentenceAudio, wordAudio, type LessonWord } from "@/lib/pronunciation-lessons";
import { BackLink } from "@/components/ui/BackLink";
import { WordPracticeButton } from "@/components/pronunciation/WordPracticeButton";
import { ClipButton } from "@/components/pronunciation/lesson/ClipButton";
import { EarTest } from "@/components/pronunciation/lesson/EarTest";
import { IpaText } from "@/components/pronunciation/lesson/IpaText";
import { LessonQuiz } from "@/components/pronunciation/lesson/LessonQuiz";
import { MouthDiagram } from "@/components/pronunciation/lesson/MouthDiagram";
import { SOUND_TEXT, SOUND_TOP, showSymbol } from "@/components/pronunciation/lesson/sound-style";

type Params = { params: Promise<{ slug: string }> };
const SPEAK_WORDS = 6;
const SECTIONS = [["cap-tu", "Nghe cặp từ"], ["thu-tai", "Thử tai"], ["noi-theo", "Nói theo"], ["bai-tap", "Bài tập"]] as const;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = pronunciationLesson((await params).slug);
  return { title: found ? `Học phát âm: ${found.lesson.title}` : "Học phát âm" };
}

const tone = (side?: number | null) => (side == null ? "text-ink" : SOUND_TEXT[side]);
function Marked({ w }: { w: LessonWord }) {
  const [a, b, c] = markedParts(w);
  return <span lang="en" className="font-bold">{a}<u className="underline decoration-2 underline-offset-4">{b}</u>{c}</span>;
}

/** Một bài học phát âm: khẩu hình, mẹo, cặp từ, thử tai, cách viết, nói theo, bài tập. */
export default async function PronunciationLessonPage({ params }: Params) {
  const { slug } = await params;
  const user = await requireRole(["STUDENT"], `/student/practice/sounds/${encodeURIComponent(slug)}`);
  const found = pronunciationLesson(slug);
  if (!found) notFound();
  const { position, next } = found;
  const l = publicLesson(found.lesson);
  const practice = [...new Map(l.pairs.flat().map((w) => [w.word.toLowerCase(), w])).values()];
  const [progress, entries] = await Promise.all([pronunciationProgress(getDb(), user.id), entriesByHeadword(getDb(), practice.map((w) => w.word.toLowerCase()))]);
  const best = progress[slug];
  // Chỉ từ có trong từ điển mới ghi âm, chấm được
  const speak = practice.filter((w) => entries.has(w.word.toLowerCase())).slice(0, SPEAK_WORDS);
  const heads = pairHeads(l);
  const drawn = l.sounds.flatMap((s) => mouthFor(s.symbol) ?? []);
  const legend = [drawn.some((m) => m.from.air) && "mũi tên là hơi đi ra", drawn.some((m) => m.from.air && m.from.voiced) && "đường lượn sóng là cổ họng rung", drawn.some((m) => m.to) && "nét đứt là vị trí lưỡi khi kết thúc âm"].filter(Boolean).join(", ");
  const h2 = "font-headline text-xl font-bold";
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-2">
        <BackLink href="/student/practice/sounds" label="Học phát âm" />
        <p className="text-sm font-semibold text-ink-muted">Bài {position}/{PRONUNCIATION_LESSON_COUNT}</p>
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">{l.title} <span className="ipa text-xl font-bold text-ink-muted">{l.sounds.map((s) => showSymbol(s.symbol)).join(" – ")}</span></h1>
        <p><IpaText>{l.intro}</IpaText></p>
        {best && <p className="font-bold text-ngoc-dam" data-testid="lesson-best">Bài tập, kết quả tốt nhất: {best.correct}/{best.total}</p>}
        <nav aria-label="Các phần của bài" className="flex flex-wrap gap-2">
          {SECTIONS.map(([id, label]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold hover:border-ngoc-dam">{label}</a>)}
        </nav>
      </header>

      <section aria-labelledby="khau-hinh" className="flex flex-col gap-3">
        <h2 id="khau-hinh" className={h2}>Nhìn và nghe</h2>
        <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${l.sounds.length === 3 ? "lg:grid-cols-3" : ""}`}>
          {l.sounds.map((s, i) => (
            <li key={s.symbol} className={`card flex flex-col gap-3 border-t-4 p-4 ${SOUND_TOP[i]}`} data-testid="lesson-sound">
              <div className="flex items-center justify-between gap-3">
                <p><span className={`ipa text-3xl font-bold ${SOUND_TEXT[i]}`}>{showSymbol(s.symbol)}</span> <span className="block text-sm font-bold">{s.label}</span></p>
                <ClipButton src={wordAudio(s.word)} text={s.word}><span lang="en" className="font-bold">{s.word}</span></ClipButton>
              </div>
              <MouthDiagram symbol={s.symbol} />
              <p className="text-sm"><IpaText>{s.how}</IpaText></p>
            </li>
          ))}
        </ul>
        {drawn.length > 0 && <p className="text-xs text-ink-muted">Hình vẽ đơn giản để em bắt chước{legend && `: ${legend}`}.</p>}
      </section>

      <section aria-labelledby="meo" className="flex flex-col gap-3">
        <h2 id="meo" className={h2}>Mẹo đọc cho người Việt</h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {l.tips.map((t) => <li key={t.title} className="card p-4"><p className="font-bold"><IpaText>{t.title}</IpaText></p><p className="mt-1"><IpaText>{t.text}</IpaText></p></li>)}
        </ul>
      </section>

      <section aria-labelledby="cap-tu" className="flex flex-col gap-3">
        <div>
          <h2 id="cap-tu" className={h2}>Nghe từng cặp từ</h2>
          <p className="text-sm text-ink-muted">Nghe bên trái rồi bên phải và đọc theo. Nút có hình con ốc là nghe chậm.</p>
        </div>
        <div className="card p-3 sm:p-4">
          {heads && <div className="grid grid-cols-2 gap-3 border-b border-ke pb-2 text-sm font-bold">{heads.map((h) => <p key={h}><IpaText>{h}</IpaText></p>)}</div>}
          <ul className="divide-y divide-ke">
            {l.pairs.map((p) => (
              <li key={`${p[0].word}-${p[1].word}`} className="grid grid-cols-2 gap-3 py-3">
                {p.map((w) => (
                  <div key={w.word} className="flex min-w-0 flex-col gap-1">
                    <p className="break-words"><span lang="en" className={`text-lg font-bold ${tone(w.side)}`}>{w.word}</span> <span className="ipa whitespace-nowrap text-sm text-ink-muted">/{w.ipa}/</span></p>
                    {w.vi && <p className="text-sm">{w.vi}</p>}
                    <div className="mt-auto flex gap-2"><ClipButton src={wordAudio(w.word)} text={w.word} /><ClipButton src={wordAudio(w.word)} text={w.word} slow /></div>
                  </div>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="thu-tai" className="flex flex-col gap-3">
        <div>
          <h2 id="thu-tai" className={h2}>Thử tai</h2>
          <p className="text-sm text-ink-muted">Máy đọc một từ, em chọn từ vừa nghe. Phần này để tự luyện, không lưu điểm.</p>
        </div>
        <EarTest key={slug} pairs={l.pairs} />
      </section>

      <section aria-labelledby="cach-viet" className="flex flex-col gap-3">
        <div>
          <h2 id="cach-viet" className={h2}>Nhìn chữ, đoán âm</h2>
          <p className="text-sm text-ink-muted">Bấm vào từ để nghe.</p>
        </div>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {l.spelling.map((g) => (
            <li key={`${g.side}-${g.title}`} className="card flex flex-col gap-2 p-4">
              <p><b><IpaText>{g.title}</IpaText></b>{g.side != null && <span className={`ipa ml-2 font-bold ${SOUND_TEXT[g.side]}`}>{showSymbol(l.sounds[g.side].symbol)}</span>} <span className="block text-sm text-ink-muted"><IpaText>{g.note}</IpaText></span></p>
              <ul className="flex flex-wrap gap-2">
                {g.words.map((w) => <li key={w.word}><ClipButton src={wordAudio(w.word)} text={w.word}><span className="text-left"><Marked w={w} /> <span className="ipa text-xs text-ink-muted">/{w.ipa}/</span></span></ClipButton></li>)}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="noi-theo" className="flex flex-col gap-3">
        <div>
          <h2 id="noi-theo" className={h2}>Nói theo</h2>
          <p className="text-sm text-ink-muted">Nghe câu, nhại lại ba lần, chú ý các chữ tô màu.</p>
        </div>
        <ul className="flex flex-col gap-3">
          {l.sentences.map((s, i) => {
            const text = s.parts.map((p) => p.text).join("");
            return (
              <li key={text} className="card flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p><span lang="en" className="text-lg font-semibold">{s.parts.map((p, k) => (p.side == null ? p.text : <u key={k} className={`font-extrabold underline decoration-2 underline-offset-4 ${SOUND_TEXT[p.side]}`}>{p.text}</u>))}</span><span className="block text-sm text-ink-muted">{s.vi}</span></p>
                <div className="flex shrink-0 gap-2"><ClipButton src={sentenceAudio(slug, i)} text={text} /><ClipButton src={sentenceAudio(slug, i)} text={text} slow /></div>
              </li>
            );
          })}
        </ul>
        {speak.length > 0 && (
          <div className="card flex flex-col gap-3 p-4">
            <p><b>Ghi âm giọng của em</b><span className="block text-sm text-ink-muted">Bấm Chạm để Nói, đọc từ rồi nghe lại và so với mẫu.</span></p>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
              {speak.map((w) => (
                <li key={w.word} className="flex items-center justify-between gap-3"><span className="min-w-0"><b lang="en">{w.word}</b> <span className="ipa text-sm text-ink-muted">/{w.ipa}/</span></span><WordPracticeButton entry={{ ...entries.get(w.word.toLowerCase())!, ipaUk: `/${w.ipa}/` }} touch defaultAccent="en-GB" /></li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section aria-labelledby="bai-tap" className="flex flex-col gap-3">
        <h2 id="bai-tap" className={h2}>Bài tập</h2>
        <LessonQuiz key={slug} slug={slug} questions={l.questions} />
      </section>

      <section aria-labelledby="ghi-nho" className="card flex flex-col gap-2 p-4">
        <h2 id="ghi-nho" className={h2}>Ghi nhớ</h2>
        <ul className="list-disc space-y-1 pl-5">{l.remember.map((r) => <li key={r}><IpaText>{r}</IpaText></li>)}</ul>
      </section>

      <footer className="flex flex-col gap-4">
        {next ? <Link href={`/student/practice/sounds/${next.slug}`} className="btn-ghost self-end">Bài {position + 1}: {next.title} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden /></Link> : <Link href="/student/practice/sounds" className="btn-ghost self-end">Về danh sách bài</Link>}
        <p className="text-xs text-ink-muted">Phiên âm và giọng đọc theo giọng Anh – Anh. Từ và câu do giọng máy đọc, không phải bản thu của người bản xứ. Nội dung đang chờ giáo viên rà soát.</p>
      </footer>
    </div>
  );
}
