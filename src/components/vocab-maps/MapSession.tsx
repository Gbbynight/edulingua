"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { speakEnglish } from "@/lib/speech";
import { MAP_KINDS, type VocabMap } from "@/lib/vocab-maps";
import { isPass, isRightWord, POS_VI, shuffle, type VocabSchedule, type VocabWord, type WriteResult } from "@/lib/vocab-topics";
import { SpeakButton } from "@/components/student/SpeakButton";
import { viDate } from "@/components/vocab-topics/due";
import { RichText } from "@/components/vocab-topics/RichText";
import { Example, NO_VOICE, StepDone } from "@/components/vocab-topics/VocabSession";
import { WordForm } from "@/components/vocab-topics/WordForm";
import { MindMap } from "./MindMap";

const STEPS = ["Xem sơ đồ", "Điền lại", "Đặt vào câu"] as const;
type Check = { correct: number; total: number; results: WriteResult[]; schedule: VocabSchedule };
type Props = { map: VocabMap; /** Ôn theo lịch: vào thẳng bước Điền lại. */ review: boolean; next: { href: string; title: string } | null };

/** Học một sơ đồ: xem, điền lại khi từ bị che, đặt từ vào câu (máy chủ chấm), rồi web hẹn ngày ôn. */
export function MapSession({ map, review, next }: Props) {
  const [step, setStep] = useState(review ? 1 : 0);
  const [round, setRound] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  // Trộn thứ tự câu để em không điền theo vị trí trên sơ đồ; chỉ trộn sau khi em bấm nên không lệch với bản dựng ở máy chủ
  const [gaps, setGaps] = useState(() => map.words.map((word) => ({ word, kind: "gap" as const })));
  const go = (i: number) => {
    setGaps((g) => shuffle(g));
    setStep(i);
    setRound((r) => r + 1);
    requestAnimationFrame(() => { top.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); });
  };
  return (
    <div className="flex flex-col gap-4" data-testid="map-session">
      <ol className="grid grid-cols-3 gap-1.5" aria-label="Các bước học">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button type="button" onClick={() => go(i)} aria-current={i === step ? "step" : undefined} className={`flex min-h-12 w-full flex-col items-center justify-center rounded-2xl border-2 px-0.5 py-1.5 text-xs font-bold leading-tight sm:text-sm ${i === step ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>
              <span className="tabular font-semibold">Bước {i + 1}</span>{s}
            </button>
          </li>
        ))}
      </ol>
      <div ref={top} tabIndex={-1} className="outline-none">
        {step === 0 && <Look map={map} onDone={() => go(1)} />}
        {step === 1 && <Fill key={round} map={map} onDone={() => go(2)} />}
        {step === 2 && (
          <WordForm<Check>
            key={round}
            items={gaps}
            intro={`${MAP_KINDS[map.kind].ask(map.hub.word)} Xong cả bài, em bấm Nộp bài.`}
            url={`/api/v1/vocab-maps/${map.slug}`}
            body={{}}
            summary={(c) => (
              <>
                <p className="font-headline text-xl font-bold">Em viết đúng {c.correct}/{c.total} từ.</p>
                <p>{!isPass(c) && "Em xem lại các từ sai rồi làm lại từ bước Điền lại nhé. "}{c.schedule.due ? `Hẹn em ôn lại sơ đồ này vào ngày ${viDate(c.schedule.due)}.` : "Em đã ôn đủ 5 lần sơ đồ này."}</p>
              </>
            )}
            actions={(c) => (
              <>
                <button type="button" className={isPass(c) ? "btn-ghost" : "btn-quest"} onClick={() => go(1)}>Học lại sơ đồ này</button>
                {next && <Link href={next.href} className={isPass(c) ? "btn-quest" : "btn-ghost"}>Sơ đồ sau: {next.title}</Link>}
              </>
            )}
          />
        )}
      </div>
    </div>
  );
}

/** Sơ đồ và thẻ của từ đang chọn. Màn hình rộng: hai cột cạnh nhau nên thẻ không che sơ đồ, kể cả màn hình thấp. */
const BOARD = "flex flex-col gap-4 md:grid md:grid-cols-[minmax(0,1fr)_18rem] md:items-start lg:grid-cols-[minmax(0,1fr)_20rem]";
/** Trên điện thoại thẻ bám dưới màn hình để vừa nhìn sơ đồ vừa đọc; MindMap tự cuộn để ô đang chọn không nằm dưới thẻ. */
const PANEL = "card sticky bottom-24 z-10 flex flex-col gap-2 border-2 border-cham p-3 sm:p-4 md:bottom-auto md:top-24";

function Look({ map, onDone }: { map: VocabMap; onDone: () => void }) {
  const [w, setW] = useState<VocabWord>(map.hub);
  const [noVoice, setNoVoice] = useState(false);
  const pick = (x: VocabWord) => { setW(x); speakEnglish(x.word, { onError: () => setNoVoice(true) }); };
  return (
    <div className="flex flex-col gap-4">
      <p>{noVoice ? `${NO_VOICE} Em xem phiên âm và câu ví dụ nhé.` : "Em bấm từng từ để nghe, đọc to theo và xem câu ví dụ."}</p>
      <div className={BOARD}>
        <MindMap map={map} selected={w.word} onSelect={pick} />
      <div className={PANEL} data-testid="map-detail" aria-live="polite">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p><strong lang="en" className="font-headline text-xl">{w.word}</strong> <span className="ipa text-sm text-ink-muted">{w.ipa}</span></p>
            <p className="text-sm"><strong className="text-ngoc-dam">{w.meaning}</strong> ({POS_VI[w.pos]}{w.cefr && `, mức ${w.cefr}`})</p>
          </div>
          <SpeakButton key={w.word} text={w.word} touch />
        </div>
        <Example w={w} />
      </div>
      </div>
      <p className="text-sm"><strong>Ghi nhớ:</strong> <RichText text={map.tip} /></p>
      <button type="button" className="btn-quest self-start" onClick={onDone}>Sang bước Điền lại <ArrowRight className="h-5 w-5" aria-hidden /></button>
    </div>
  );
}

/** Che hết từ quanh từ gốc, em gõ lại từng từ. Luyện tại chỗ nên chấm trên máy, không tính điểm. */
function Fill({ map, onDone }: { map: VocabMap; onDone: () => void }) {
  // Từ tiếp theo chọn ngẫu nhiên để em nhớ theo nghĩa, không theo vị trí trên sơ đồ
  const [filled, setFilled] = useState<ReadonlySet<string>>(new Set());
  const [w, setW] = useState<VocabWord>(map.words[0]);
  const [text, setText] = useState("");
  const [help, setHelp] = useState(0);
  const [shown, setShown] = useState<ReadonlySet<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const [right, setRight] = useState<string | null>(null);
  useEffect(() => { if (started.current) input.current?.focus({ preventScroll: true }); }, [w]);
  const open = (x: VocabWord) => { started.current = true; setW(x); setText(""); setHelp(0); setWrong(null); };
  const pick = (x: VocabWord) => { if (x === map.hub || filled.has(x.word)) speakEnglish(x.word); else open(x); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (!isRightWord(w, text)) { setWrong(text.trim()); setRight(null); return; }
    speakEnglish(w.word);
    const now = new Set(filled).add(w.word);
    setFilled(now);
    setRight(w.word);
    const left = shuffle(map.words.filter((x) => !now.has(x.word)));
    if (left[0]) open(left[0]);
    else requestAnimationFrame(() => done.current?.focus());
  };
  const all = filled.size === map.words.length;
  return (
    <div className="flex flex-col gap-4">
      <p>Nhìn nghĩa, nhớ lại rồi gõ từ tiếng Anh. {map.sound && <>Các từ đều kết thúc bằng âm <span className="ipa">{map.sound}</span>. </>}<span className="font-semibold">Đã điền {filled.size}/{map.words.length} từ.</span></p>
      <div className={BOARD}>
        <MindMap map={map} selected={all ? null : w.word} onSelect={pick} filled={filled} />
      {all ? (
        <div ref={done} tabIndex={-1} className="outline-none"><StepDone text={shown.size ? `Em đã điền đủ ${map.words.length} từ, trong đó ${shown.size} từ phải xem đáp án.` : `Em tự điền đủ cả ${map.words.length} từ.`} button="Sang bước Đặt vào câu" onDone={onDone} /></div>
      ) : (
        <form className={PANEL} onSubmit={submit} data-testid="map-fill" data-word={w.word}>
          <label htmlFor="map-answer"><strong className="text-ngoc-dam">{w.meaning}</strong> <span className="text-sm text-ink-muted">({POS_VI[w.pos]})</span></label>
          <input ref={input} id="map-answer" type="text" className="field" lang="en" value={text} maxLength={60} onChange={(e) => { setText(e.target.value); setWrong(null); }} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" />
          <p className="min-h-6 text-sm" role="status">
            {right && !wrong && !help && <>Đúng rồi: <strong lang="en">{right}</strong>. Tiếp từ này nhé.</>}
            {wrong ? <><s lang="en">{wrong}</s> chưa đúng, em thử lại. </> : null}
            {help === 1 && <>Bắt đầu bằng <strong lang="en">{w.word.slice(0, 2)}</strong>, {w.word.includes(" ") && `gồm ${w.word.split(" ").length} từ, `}có {w.word.replace(/[^a-z]/gi, "").length} chữ cái.</>}
            {help === 2 && <>Đáp án: <strong lang="en">{w.word}</strong>. Em gõ lại từ này nhé.</>}
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="submit" className="btn-quest" disabled={!text.trim()}>Kiểm tra</button>
            {help < 2 && <button type="button" className="btn-ghost min-h-12" onClick={() => { if (help === 1) setShown(new Set(shown).add(w.word)); setHelp(help + 1); input.current?.focus({ preventScroll: true }); }}>{help ? "Xem đáp án" : "Gợi ý"}</button>}
          </div>
        </form>
      )}
      </div>
    </div>
  );
}
