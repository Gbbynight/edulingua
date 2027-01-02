"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown, Volume2, X } from "lucide-react";
import { markedParts } from "@/lib/grammar";
import { speakEnglish } from "@/lib/speech";
import { buildDrill, checkDictation, DICTATION_COUNT, dictationWords, isPass, POS_VI, shuffle, type DrillQuestion, type VocabSchedule, type VocabWord, type WriteResult } from "@/lib/vocab-topics";
import { SpeakButton } from "@/components/student/SpeakButton";
import { WordPicture } from "./WordPicture";
import { viDate } from "./due";
import { WordForm } from "./WordForm";

export const NO_VOICE = "Thiết bị này không có giọng đọc tiếng Anh.";
const STEPS = ["Gặp từ", "Nhớ lại", "Luyện", "Nghe chép", "Tự viết"] as const;
type Check = { correct: number; total: number; results: WriteResult[]; schedule: VocabSchedule };
type Props = { grade: number; slug: string; group: number; words: VocabWord[]; /** Ôn theo lịch: vào thẳng bước Nhớ lại. */ review: boolean; next: { href: string; title: string } | null };

/** Buổi học một nhóm từ qua 5 bước. Bước 2, 3, 4 chỉ để luyện; bước 5 máy chủ chấm và tính lịch ôn. */
export function VocabSession({ grade, slug, group, words, review, next }: Props) {
  const [step, setStep] = useState(review ? 1 : 0);
  const [round, setRound] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const go = (i: number) => {
    setStep(i);
    setRound((r) => r + 1);
    requestAnimationFrame(() => { top.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); });
  };
  return (
    <div className="flex flex-col gap-5" data-testid="vocab-session">
      <ol className="grid grid-cols-5 gap-1.5" aria-label="Năm bước học">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className={`flex min-h-12 w-full flex-col items-center justify-center rounded-2xl border-2 px-0.5 py-1.5 text-xs sm:text-sm font-bold leading-tight ${i === step ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>
              <span className="tabular font-semibold">Bước {i + 1}</span>{s}
            </button>
          </li>
        ))}
      </ol>
      <div ref={top} tabIndex={-1} className="outline-none">
        {step === 0 && <Meet words={words} onDone={() => go(1)} />}
        {step === 1 && <Recall key={round} words={words} onDone={() => go(2)} />}
        {step === 2 && <Drill key={round} words={words} onDone={() => go(3)} />}
        {step === 3 && <Dictation key={round} words={words} onDone={() => go(4)} />}
        {step === 4 && <Write key={round} grade={grade} slug={slug} group={group} words={words} next={next} onAgain={() => go(1)} />}
      </div>
    </div>
  );
}

export function Example({ w }: { w: VocabWord }) {
  return (
    <div>
      <p lang="en">{markedParts(w.example).map(([x, on], i) => (on ? <strong key={i} className="text-accent-orange">{x}</strong> : <span key={i}>{x}</span>))}</p>
      <p className="text-sm text-ink-muted">{w.exampleVi}</p>
    </div>
  );
}

function Meet({ words, onDone }: { words: VocabWord[]; onDone: () => void }) {
  return (
    <div className="flex flex-col gap-4">
      <p>Em nhìn hình, bấm nghe rồi đọc to theo từng từ.</p>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {words.map((w) => (
          <li key={w.word} className="card flex flex-col gap-3 p-4" data-testid="vocab-card">
            <div className="flex items-start gap-3">
              {w.image && <WordPicture image={w.image} size={72} />}
              <div className="min-w-0 flex-1">
                <p lang="en" className="font-headline text-xl font-bold">{w.word}</p>
                <p className="text-sm text-ink-muted"><span className="ipa">{w.ipa}</span> {POS_VI[w.pos]}{w.cefr && `, mức ${w.cefr}`}</p>
                <p className="font-semibold text-ngoc-dam">{w.meaning}</p>
              </div>
            </div>
            <Example w={w} />
            {w.hint && <Hint text={w.hint} />}
            {(w.family || w.patterns) && <details className="group rounded-2xl bg-nen px-3"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-bold text-ngoc-dam [&::-webkit-details-marker]:hidden">Từ cùng gốc, mẫu câu<ChevronDown className="h-5 w-5 group-open:rotate-180" aria-hidden /></summary><div className="pb-3"><Extras w={w} /></div></details>}
            <div className="mt-auto flex flex-wrap gap-1.5"><SpeakButton text={w.word} touch /><SpeakButton text={w.word} rate={0.7} touch /><SpeakSentence text={w.example.replaceAll("*", "")} /></div>
          </li>
        ))}
      </ul>
      <button type="button" className="btn-quest self-start" onClick={onDone}>Sang bước Nhớ lại <ArrowRight className="h-5 w-5" aria-hidden /></button>
    </div>
  );
}

function SpeakSentence({ text }: { text: string }) {
  const [failed, setFailed] = useState(false);
  return <button type="button" disabled={failed} title={failed ? NO_VOICE : undefined} className="inline-flex h-11 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-ink-muted hover:border-accent-orange hover:text-accent-orange disabled:opacity-50" aria-label={`Nghe câu ví dụ: ${text}`} onClick={() => speakEnglish(text, { onError: () => setFailed(true) })}><Volume2 className="h-3.5 w-3.5" aria-hidden /> Câu</button>;
}

function Hint({ text }: { text: string }) {
  return <p className="text-sm"><strong>Mẹo nhớ:</strong> {text}</p>;
}

/** Họ từ và mẫu câu đi kèm; từ không có thì không hiện gì. */
function Extras({ w }: { w: VocabWord }) {
  return (
    <dl className="flex flex-col gap-2 text-left text-sm">
      {w.family && <div><dt className="font-bold">Từ cùng gốc</dt>{w.family.map((f) => <dd key={f.word + f.pos}><strong lang="en">{f.word}</strong> ({f.pos}): {f.meaning}</dd>)}</div>}
      {w.patterns && <div><dt className="font-bold">Mẫu câu</dt>{w.patterns.map((x) => <dd key={x.en}><strong lang="en">{x.en}</strong>: {x.vi}</dd>)}</div>}
    </dl>
  );
}

function Recall({ words, onDone }: { words: VocabWord[]; onDone: () => void }) {
  const [queue, setQueue] = useState(words);
  const [open, setOpen] = useState(false);
  const [peek, setPeek] = useState(false);
  const w = queue[0];
  if (!w) return <StepDone text={`Em đã nhớ lại cả ${words.length} từ.`} button="Sang bước Luyện" onDone={onDone} />;
  const answer = (known: boolean) => {
    setOpen(false);
    setPeek(false);
    setQueue(known ? queue.slice(1) : [...queue.slice(1), w]);
  };
  return (
    <div className="flex flex-col gap-4">
      <p>Nhìn hình hoặc nghĩa, tự nói từ tiếng Anh ra tiếng, rồi mới lật thẻ. <span className="font-semibold">Còn {queue.length} thẻ.</span></p>
      <div className="card flex min-h-72 flex-col items-center justify-center gap-2 p-4 text-center" data-testid="vocab-flip" aria-live="polite">
        {w.image && <WordPicture image={w.image} size={open ? 72 : 112} />}
        {open || peek || !w.image ? <p className="font-headline text-2xl font-bold text-ngoc-dam">{w.meaning}</p> : <button type="button" className="btn-ghost" onClick={() => setPeek(true)}>Xem nghĩa</button>}
        {open ? (
          <>
            <p><span lang="en" className="font-headline text-3xl font-extrabold">{w.word}</span><span className="ipa block text-ink-muted">{w.ipa}</span></p>
            <SpeakButton key={w.word} text={w.word} touch />
            <Example w={w} />
            {w.hint && <Hint text={w.hint} />}
            {(w.family || w.patterns) && <div className="w-full rounded-2xl bg-nen p-3"><Extras w={w} /></div>}
          </>
        ) : (
          <p className="text-ink-muted">{POS_VI[w.pos]}</p>
        )}
      </div>
      {open ? (
        <div className="sticky bottom-24 grid grid-cols-2 gap-3 lg:bottom-4">
          <button type="button" className="btn-ghost min-h-12" onClick={() => answer(false)}><X className="h-5 w-5" aria-hidden /> Chưa nhớ</button>
          <button type="button" className="btn-quest" onClick={() => answer(true)}><Check className="h-5 w-5" aria-hidden /> Nhớ rồi</button>
        </div>
      ) : (
        <button type="button" className="btn-quest" onClick={() => setOpen(true)}>Lật thẻ</button>
      )}
    </div>
  );
}

const ASK = { listen: "Nghe rồi chọn từ đúng.", picture: "Chọn từ đúng với nghĩa.", gap: "Chọn từ điền vào chỗ trống." } as const;

function Drill({ words, onDone }: { words: VocabWord[]; onDone: () => void }) {
  // Bước này chỉ mở sau thao tác bấm (không dựng ở máy chủ), nên trộn ngẫu nhiên lúc khởi tạo là an toàn
  const [queue, setQueue] = useState<DrillQuestion[]>(() => buildDrill(words, "speechSynthesis" in window));
  const [picked, setPicked] = useState<string | null>(null);
  const [noVoice, setNoVoice] = useState(false);
  const q = queue[0];
  if (!q) return <StepDone text="Em đã làm đúng hết các câu." button="Sang bước Nghe chép" onDone={onDone} />;
  const w = q.word, right = picked === w.word;
  const pick = (o: string) => { if (picked) return; setPicked(o); speakEnglish(w.word); };
  const advance = () => {
    setPicked(null);
    setQueue(right ? queue.slice(1) : [...queue.slice(1), { ...q, options: shuffle(q.options) }]);
  };
  return (
    <div className="flex flex-col gap-4" data-testid="vocab-drill" data-word={w.word}>
      <p>{ASK[q.kind]} <span className="font-semibold">Còn {queue.length} câu.</span></p>
      <div className="card flex min-h-44 flex-col items-center justify-center gap-3 p-5 text-center">
        {q.kind === "listen" && (noVoice ? <><p>{NO_VOICE} Em chọn từ theo nghĩa nhé.</p><p className="font-headline text-xl font-bold text-ngoc-dam">{w.meaning}</p></> : <button type="button" className="btn-quest" onClick={() => speakEnglish(w.word, { onError: () => setNoVoice(true) })}><Volume2 className="h-6 w-6" aria-hidden /> Nghe từ</button>)}
        {q.kind === "picture" && <>{w.image && <WordPicture image={w.image} size={96} />}<p className="font-headline text-xl font-bold text-ngoc-dam">{w.meaning}</p></>}
        {q.kind === "gap" && <><p lang="en" className="text-lg">{markedParts(w.example).map(([x, on], i) => (on ? <span key={i} className="font-bold" aria-label="chỗ trống">{picked ? w.word : "________"}</span> : <span key={i}>{x}</span>))}</p><p className="text-ink-muted">{w.exampleVi}</p></>}
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" lang="en">
        {q.options.map((o) => (
          <button key={o} type="button" aria-disabled={Boolean(picked)} onClick={() => pick(o)} className={`flex min-h-12 items-center justify-between rounded-2xl border-2 px-4 py-2 text-left font-semibold ${picked && o === w.word ? "border-success bg-success-container" : picked === o ? "border-error bg-error-container" : "border-slate-300 bg-white"} ${picked ? "" : "hover:border-cham-2"}`}>
            {o}{picked && o === w.word && <Check className="h-5 w-5" aria-hidden />}{picked === o && !right && <X className="h-5 w-5" aria-hidden />}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="flex min-h-14 flex-wrap items-center gap-3">
        {picked && <><p className="flex-[1_1_12rem]">{right ? "Đúng rồi. " : "Chưa đúng, lát nữa em gặp lại từ này. "}<strong lang="en">{w.word}</strong>: {w.meaning}</p><button type="button" className="btn-quest" onClick={advance}>Tiếp</button></>}
      </div>
    </div>
  );
}

function Dictation({ words, onDone }: { words: VocabWord[]; onDone: () => void }) {
  const [canListen, setCanListen] = useState(() => "speechSynthesis" in window);
  const [queue, setQueue] = useState(() => shuffle(dictationWords(words)).slice(0, DICTATION_COUNT));
  const [text, setText] = useState("");
  const [result, setResult] = useState<ReturnType<typeof checkDictation> | null>(null);
  if (!canListen) return <StepDone text="Thiết bị này không có giọng đọc tiếng Anh nên em bỏ qua bước nghe." button="Sang bước Tự viết" onDone={onDone} />;
  const w = queue[0];
  if (!w) return <StepDone text={`Em đã chép xong ${DICTATION_COUNT} câu.`} button="Sang bước Tự viết" onDone={onDone} />;
  const sentence = w.example.replaceAll("*", "");
  const say = (rate?: number) => speakEnglish(sentence, { rate, onError: () => setCanListen(false) });
  const clear = () => { setText(""); setResult(null); };
  return (
    <form className="flex flex-col gap-4" data-testid="vocab-dictation" data-sentence={sentence} onSubmit={(e) => { e.preventDefault(); if (text.trim() && !result) setResult(checkDictation(sentence, text)); }}>
      <p>Nghe câu, nói theo thật to, rồi chép lại. Nghe bao nhiêu lần cũng được. <span className="font-semibold">Còn {queue.length} câu.</span></p>
      <div className="card flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn-quest" onClick={() => say()}><Volume2 className="h-5 w-5" aria-hidden /> Nghe câu</button>
          <button type="button" className="btn-ghost min-h-12" onClick={() => say(0.7)}>Nghe chậm</button>
        </div>
        {result ? (
          <div aria-live="polite" className="flex flex-col gap-2">
            <p className="font-headline font-bold">{result.correct ? "Em chép đúng cả câu." : "Từ tô đỏ là từ em thiếu hoặc chép sai:"}</p>
            <p lang="en" className="text-lg">{result.words.map((x, i) => <span key={i}><span className={x.ok ? "" : "rounded bg-error-container px-1 font-bold text-on-error-container"}>{x.text}</span> </span>)}</p>
            {!result.correct && <p>Em viết: <span lang="en">{text}</span></p>}
            <p className="text-ink-muted">{w.exampleVi}</p>
          </div>
        ) : (
          <input type="text" className="field" lang="en" aria-label="Câu em nghe được" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" />
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        {result ? (
          <>
            {!result.correct && <button key="again" type="button" className="btn-ghost min-h-12" onClick={clear}>Chép lại</button>}
            <button key="next" type="button" className="btn-quest" onClick={() => { clear(); setQueue(queue.slice(1)); }}>Tiếp</button>
          </>
        ) : (
          <button key="check" type="submit" className="btn-quest" disabled={!text.trim()}>Kiểm tra</button>
        )}
      </div>
    </form>
  );
}

function Write({ grade, slug, group, words, next, onAgain }: Omit<Props, "review"> & { onAgain: () => void }) {
  // Trộn thứ tự để em nhớ từ theo nghĩa, không theo vị trí trong danh sách
  const [items] = useState(() => shuffle(words).map((word) => ({ word, kind: "meaning" as const })));
  return (
    <WordForm<Check>
      items={items}
      intro="Nhìn nghĩa rồi tự viết từ tiếng Anh. Xong cả nhóm, em bấm Nộp bài."
      url={`/api/v1/vocab-topics/${grade}/${slug}`}
      body={{ group }}
      summary={(check) => (
        <>
          <p className="font-headline text-xl font-bold">Em viết đúng {check.correct}/{check.total} từ.</p>
          <p>{!isPass(check) && "Em xem lại các từ sai rồi học lại từ bước Nhớ lại nhé. "}{check.schedule.due ? `Hẹn em ôn lại nhóm này vào ngày ${viDate(check.schedule.due)}.` : "Em đã ôn đủ 5 lần nhóm từ này."}</p>
        </>
      )}
      actions={(check) => (
        <>
          <button type="button" className={isPass(check) ? "btn-ghost" : "btn-quest"} onClick={onAgain}>Học lại nhóm này</button>
          {next && <Link href={next.href} className={isPass(check) ? "btn-quest" : "btn-ghost"}>Nhóm sau: {next.title}</Link>}
        </>
      )}
    />
  );
}

export function StepDone({ text, button, onDone }: { text: string; button: string; onDone: () => void }) {
  return (
    <div className="card flex flex-col items-center gap-4 p-6 text-center">
      <p className="font-headline text-xl font-bold">{text}</p>
      <button type="button" className="btn-quest" onClick={onDone}>{button} <ArrowRight className="h-5 w-5" aria-hidden /></button>
    </div>
  );
}
