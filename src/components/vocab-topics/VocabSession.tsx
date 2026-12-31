"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowRight, Check, Volume2, X } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { markedParts } from "@/lib/grammar";
import { speakEnglish } from "@/lib/speech";
import { buildDrill, isPass, POS_VI, shuffle, type DrillQuestion, type VocabSchedule, type VocabWord, type WriteResult } from "@/lib/vocab-topics";
import { SpeakButton } from "@/components/student/SpeakButton";
import { WordPicture } from "./WordPicture";
import { viDate } from "./due";

const STEPS = ["Gặp từ", "Nhớ lại", "Luyện", "Tự viết"] as const;
type Check = { correct: number; total: number; results: WriteResult[]; schedule: VocabSchedule };
type Props = { grade: number; slug: string; group: number; words: VocabWord[]; /** Ôn theo lịch: vào thẳng bước Nhớ lại. */ review: boolean; next: { href: string; title: string } | null };

/** Buổi học một nhóm từ qua 4 bước. Bước 2, 3 chỉ để luyện; bước 4 máy chủ chấm và tính lịch ôn. */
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
      <ol className="grid grid-cols-4 gap-1.5" aria-label="Bốn bước học">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className={`flex min-h-12 w-full flex-col items-center justify-center rounded-2xl border-2 px-1 text-[13px] font-bold leading-tight ${i === step ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>
              <span className="tabular text-xs font-semibold">Bước {i + 1}</span>{s}
            </button>
          </li>
        ))}
      </ol>
      <div ref={top} tabIndex={-1} className="outline-none">
        {step === 0 && <Meet words={words} onDone={() => go(1)} />}
        {step === 1 && <Recall key={round} words={words} onDone={() => go(2)} />}
        {step === 2 && <Drill key={round} words={words} onDone={() => go(3)} />}
        {step === 3 && <Write key={round} grade={grade} slug={slug} group={group} words={words} next={next} onAgain={() => go(1)} />}
      </div>
    </div>
  );
}

function Example({ w }: { w: VocabWord }) {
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
            <div className="mt-auto flex flex-wrap gap-1.5"><SpeakButton text={w.word} touch /><SpeakButton text={w.word} rate={0.7} touch /><SpeakSentence text={w.example.replaceAll("*", "")} /></div>
          </li>
        ))}
      </ul>
      <button type="button" className="btn-quest self-start" onClick={onDone}>Sang bước Nhớ lại <ArrowRight className="h-5 w-5" aria-hidden /></button>
    </div>
  );
}

function SpeakSentence({ text }: { text: string }) {
  return <button type="button" className="inline-flex h-11 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-ink-muted hover:border-accent-orange hover:text-accent-orange" aria-label={`Nghe câu ví dụ: ${text}`} onClick={() => speakEnglish(text)}><Volume2 className="h-3.5 w-3.5" aria-hidden /> Câu</button>;
}

function Recall({ words, onDone }: { words: VocabWord[]; onDone: () => void }) {
  const [queue, setQueue] = useState(words);
  const [open, setOpen] = useState(false);
  const w = queue[0];
  if (!w) return <StepDone text={`Em đã nhớ lại cả ${words.length} từ.`} button="Sang bước Luyện" onDone={onDone} />;
  const answer = (known: boolean) => {
    setOpen(false);
    setQueue(known ? queue.slice(1) : [...queue.slice(1), w]);
  };
  return (
    <div className="flex flex-col gap-4">
      <p>Nhìn nghĩa, tự nói từ tiếng Anh ra tiếng, rồi mới lật thẻ. <span className="font-semibold">Còn {queue.length} thẻ.</span></p>
      <div className="card flex min-h-72 flex-col items-center justify-center gap-2 p-4 text-center" data-testid="vocab-flip" aria-live="polite">
        {w.image && <WordPicture image={w.image} size={open ? 72 : 112} />}
        <p className="font-headline text-2xl font-bold text-ngoc-dam">{w.meaning}</p>
        {open ? (
          <>
            <p><span lang="en" className="font-headline text-3xl font-extrabold">{w.word}</span><span className="ipa block text-ink-muted">{w.ipa}</span></p>
            <SpeakButton key={w.word} text={w.word} touch />
            <Example w={w} />
          </>
        ) : (
          <p className="text-ink-muted">{POS_VI[w.pos]}</p>
        )}
      </div>
      {open ? (
        <div className="grid grid-cols-2 gap-3">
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
  const q = queue[0];
  if (!q) return <StepDone text="Em đã làm đúng hết các câu." button="Sang bước Tự viết" onDone={onDone} />;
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
        {q.kind === "listen" && <button type="button" className="btn-quest" onClick={() => speakEnglish(w.word)}><Volume2 className="h-6 w-6" aria-hidden /> Nghe từ</button>}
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

function Write({ grade, slug, group, words, next, onAgain }: Omit<Props, "review"> & { onAgain: () => void }) {
  // Trộn thứ tự để em nhớ từ theo nghĩa, không theo vị trí trong danh sách
  const [order] = useState(() => shuffle(words));
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [check, setCheck] = useState<Check | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const score = useRef<HTMLDivElement>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || check) return;
    setBusy(true);
    setError(null);
    try {
      setCheck(await apiFetch<Check>(`/api/v1/vocab-topics/${grade}/${slug}`, { method: "POST", json: { group, answers } }));
      requestAnimationFrame(() => { score.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); });
      router.refresh();
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div ref={score} tabIndex={-1} className="outline-none" aria-live="polite">
        {check ? (
          <div className="card flex flex-col gap-1 p-4" data-testid="vocab-score">
            <p className="font-headline text-xl font-bold">Em viết đúng {check.correct}/{check.total} từ.</p>
            <p>{!isPass(check) && "Em xem lại các từ sai rồi học lại từ bước Nhớ lại nhé. "}{check.schedule.due ? `Hẹn em ôn lại nhóm này vào ngày ${viDate(check.schedule.due)}.` : "Em đã ôn đủ 5 lần, nhóm từ này đã vào trí nhớ dài hạn."}</p>
          </div>
        ) : (
          <p>Nhìn nghĩa rồi tự viết từ tiếng Anh. Xong cả nhóm, em bấm Nộp bài.</p>
        )}
      </div>
      <ul className="card divide-y divide-ke px-4">
        {order.map((w) => {
          const r = check?.results.find((x) => x.word === w.word);
          return (
            <li key={w.word} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3" data-testid="vocab-write" data-word={w.word} data-correct={r ? String(r.correct) : undefined}>
              <span className="flex min-w-0 flex-[1_1_12rem] items-center gap-3">
                {w.image && <WordPicture image={w.image} size={40} />}
                <span className="font-semibold">{w.meaning}<span className="block text-sm font-normal text-ink-muted">{POS_VI[w.pos]}</span></span>
              </span>
              <span className="flex-[1_1_12rem]">
                {r ? (
                  <span className={`flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 ${r.correct ? "bg-success-container text-on-success-container" : "bg-error-container text-on-error-container"}`}>
                    {r.correct ? <Check className="h-5 w-5 shrink-0" aria-label="Đúng" /> : <X className="h-5 w-5 shrink-0" aria-label="Chưa đúng" />}
                    <span>{!r.correct && <>{r.given ? <s lang="en">{r.given}</s> : "Bỏ trống"} → </>}<strong lang="en">{w.word}</strong></span>
                  </span>
                ) : (
                  <input type="text" className="field" lang="en" aria-label={`Từ tiếng Anh: ${w.meaning}`} value={answers[w.word] ?? ""} maxLength={80} disabled={busy} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="next"
                    onKeyDown={(e) => {
                      if (e.key !== "Enter") return;
                      e.preventDefault(); // Enter sang ô tiếp theo, không nộp nhầm khi chưa viết xong
                      const all = [...(e.currentTarget.form?.querySelectorAll<HTMLInputElement>("input") ?? [])];
                      (all[all.indexOf(e.currentTarget) + 1] ?? e.currentTarget).focus();
                    }}
                    onChange={(e) => setAnswers((a) => ({ ...a, [w.word]: e.target.value }))} />
                )}
              </span>
            </li>
          );
        })}
      </ul>
      {error && <p role="alert" className="font-semibold text-error">{error}</p>}
      <div className="flex flex-wrap gap-3">
        {check ? (
          <>
            <button key="again" type="button" className={isPass(check) ? "btn-ghost" : "btn-quest"} onClick={onAgain}>Học lại nhóm này</button>
            {next && <Link key="next" href={next.href} className={isPass(check) ? "btn-quest" : "btn-ghost"}>Nhóm sau: {next.title}</Link>}
          </>
        ) : (
          <button key="submit" type="submit" className="btn-quest" disabled={busy}>{busy ? "Đang chấm…" : "Nộp bài"}</button>
        )}
      </div>
    </form>
  );
}

function StepDone({ text, button, onDone }: { text: string; button: string; onDone: () => void }) {
  return (
    <div className="card flex flex-col items-center gap-4 p-6 text-center">
      <p className="font-headline text-xl font-bold">{text}</p>
      <button type="button" className="btn-quest" onClick={onDone}>{button} <ArrowRight className="h-5 w-5" aria-hidden /></button>
    </div>
  );
}
