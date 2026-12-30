"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Volume2 } from "lucide-react";
import { SOUND_PAIRS, type SoundPair } from "@/lib/ipa-sounds";
import { speakEnglish } from "@/lib/speech";
import { SpeakButton } from "@/components/student/SpeakButton";

type Round = { pair: number; answer: 0 | 1; picked: 0 | 1 | null };
const noop = () => () => {};

/** Nghe và chọn từ đúng trong cặp âm dễ nhầm. Chỉ đếm trong lần mở trang, không lưu điểm. */
function PairCard({ item, supported }: { item: SoundPair; supported: boolean | null }) {
  const [round, setRound] = useState<Round | null>(null);
  const [failed, setFailed] = useState(false);
  const askRef = useRef<HTMLParagraphElement>(null);
  const [tally, setTally] = useState({ right: 0, total: 0 });

  // Nút vừa bấm biến mất khi sang câu mới → đưa con trỏ bàn phím tới câu hỏi
  const roundKey = round && round.picked === null ? round : null;
  useEffect(() => {
    if (roundKey) askRef.current?.focus({ preventScroll: true });
  }, [roundKey]);

  function say(word: string) {
    setFailed(false);
    // Không nghe được thì bỏ câu này, không chấm lựa chọn đoán mò
    speakEnglish(word, { rate: 0.9, onError: () => { setRound(null); setFailed(true); } });
  }
  function next() {
    // Không lặp lại đúng cặp vừa nghe
    const pool = item.pairs.map((_, i) => i).filter((i) => i !== round?.pair);
    const pair = pool[Math.floor(Math.random() * pool.length)];
    const answer = Math.random() < 0.5 ? 0 : 1;
    setRound({ pair, answer, picked: null });
    say(item.pairs[pair][answer].word);
  }
  function pick(k: 0 | 1) {
    if (!round || round.picked !== null) return;
    setRound({ ...round, picked: k });
    setTally((t) => ({ right: t.right + (k === round.answer ? 1 : 0), total: t.total + 1 }));
  }
  const words = round && item.pairs[round.pair];
  const done = round !== null && round.picked !== null;

  return (
    <li id={item.id} className="card flex flex-col gap-3 p-4" data-testid="sound-pair">
      <h3 className="ipa text-lg font-bold">/{item.a}/ – /{item.b}/</h3>
      <p className="text-sm text-ink-muted">{item.tip}</p>
      <ul className="flex flex-col gap-2 border-y border-ke py-3">
        {item.pairs.map((pair) => (
          <li key={pair[0].word} className="grid grid-cols-2 gap-3">
            {pair.map((x) => (
              <div key={x.word} className="min-w-0">
                <p className="text-sm font-bold"><span lang="en">{x.word}</span> <span className="ipa font-normal text-ink-muted">/{x.ipa}/</span></p>
                <p className="mb-1 text-xs text-ink-muted">{x.vi}</p>
                <SpeakButton text={x.word} touch />
              </div>
            ))}
          </li>
        ))}
      </ul>
      {failed && <p className="rounded-xl bg-warning-container p-3 text-sm text-on-warning-container" role="alert">Máy chưa đọc được từ này. Em kiểm tra giọng đọc tiếng Anh trên máy rồi thử lại.</p>}
      {!round ? (
        <button type="button" onClick={next} disabled={!supported} className="btn-ghost min-h-11 self-start text-sm disabled:opacity-50" data-testid="pair-start">Nghe và chọn từ đúng</button>
      ) : (
        <div className="flex flex-col gap-2">
          <p ref={askRef} tabIndex={-1} className="text-sm font-bold outline-none">Em nghe thấy từ nào?</p>
          <div className="flex flex-wrap gap-2">
            {words!.map((x, k) => {
              const state = !done ? "border-slate-300 bg-white" : k === round.answer ? "border-emerald-700 bg-emerald-50 text-emerald-900" : k === round.picked ? "border-red-700 bg-red-50 text-red-900" : "border-slate-200 bg-white text-ink-muted";
              return (
                <button key={x.word} type="button" onClick={() => pick(k as 0 | 1)} aria-disabled={done} lang="en" className={`min-h-11 min-w-24 rounded-xl border px-4 text-base font-bold ${state}`} data-testid="pair-option">{x.word}</button>
              );
            })}
          </div>
          <p className="min-h-5 text-sm" role="status" data-testid="pair-result">
            {done && (round.picked === round.answer ? `Đúng rồi: ${words![round.answer].word} /${words![round.answer].ipa}/.` : `Chưa đúng. Từ vừa đọc là ${words![round.answer].word} /${words![round.answer].ipa}/.`)}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => say(words![round.answer].word)} className="btn-ghost min-h-11 text-sm"><Volume2 className="h-4 w-4" aria-hidden /> Nghe lại</button>
            {done && <button type="button" onClick={next} className="btn-primary min-h-11 text-sm" data-testid="pair-next">Câu tiếp theo</button>}
            {tally.total > 0 && <span className="text-xs text-ink-muted" data-testid="pair-tally">Đúng {tally.right}/{tally.total} trong lần luyện này</span>}
          </div>
        </div>
      )}
    </li>
  );
}

export function PairListening() {
  const supported = useSyncExternalStore(noop, () => "speechSynthesis" in window, () => null);
  return (
    <>
      {supported === false && <p className="rounded-xl bg-warning-container p-3 text-sm text-on-warning-container" role="alert">Trình duyệt này không đọc được tiếng Anh. Em mở bằng Chrome, Edge hoặc Safari để nghe.</p>}
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SOUND_PAIRS.map((x) => <PairCard key={x.id} item={x} supported={supported} />)}
      </ul>
    </>
  );
}
