"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { wordAudio, type LessonWord } from "@/lib/pronunciation-lessons";
import { playClip, stopClip } from "./audio";

type Turn = { pair: number; answer: 0 | 1 };
type State = { turns: Turn[]; at: number; picked: 0 | 1 | null; right: number; asked: number };

function shuffledTurns(n: number): Turn[] {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return order.map((pair) => ({ pair, answer: Math.random() < 0.5 ? 0 : 1 }));
}

/** Nghe một từ rồi chọn đúng từ trong cặp. Chỉ đếm trong lần mở trang, không lưu điểm. */
export function EarTest({ pairs }: { pairs: [LessonWord, LessonWord][] }) {
  const [s, setS] = useState<State | null>(null);
  const [failed, setFailed] = useState(false);
  const ask = useRef<HTMLParagraphElement>(null);
  const turn = s && s.at < s.turns.length ? s.turns[s.at] : null;
  const at = s?.at;
  useEffect(() => { if (at !== undefined) ask.current?.focus({ preventScroll: true }); }, [at]);
  useEffect(() => stopClip, []);

  const say = (t: Turn) => {
    const w = pairs[t.pair][t.answer].word;
    setFailed(false);
    playClip(wordAudio(w), w, { onError: () => setFailed(true) });
  };
  const start = () => { const turns = shuffledTurns(pairs.length); setS({ turns, at: 0, picked: null, right: 0, asked: 0 }); say(turns[0]); };
  const pick = (k: 0 | 1) => { if (s && turn && s.picked === null && !failed) setS({ ...s, picked: k, right: s.right + (k === turn.answer ? 1 : 0), asked: s.asked + 1 }); };
  const next = () => {
    if (!s) return;
    setFailed(false);
    setS({ ...s, at: s.at + 1, picked: null });
    if (s.turns[s.at + 1]) say(s.turns[s.at + 1]);
  };

  if (!s) return <button type="button" onClick={start} className="btn-quest self-start" data-testid="ear-start">Bắt đầu nghe và chọn</button>;
  if (!turn) return (
    <div className="card flex flex-col gap-3 p-4" data-testid="ear-done">
      <p ref={ask} tabIndex={-1} className="font-bold outline-none">{s.asked > 0 ? `Em nghe đúng ${s.right}/${s.asked} từ.` : "Chưa nghe được từ nào."}</p>
      <p className="text-sm">{s.asked === 0 ? "Em kiểm tra mạng và âm lượng rồi thử lại." : s.right === s.asked ? "Tai em đã phân biệt tốt. Giờ em luyện nói theo." : "Em nghe lại các cặp từ ở trên rồi thử thêm một lượt."}</p>
      <button type="button" onClick={start} className="btn-ghost self-start">Làm lượt mới</button>
    </div>
  );
  const words = pairs[turn.pair], done = s.picked !== null, skipped = failed && !done, heard = words[turn.answer];
  return (
    <div className="card flex flex-col gap-3 p-4" data-testid="ear-test">
      <p ref={ask} tabIndex={-1} className="font-bold outline-none">Câu {s.at + 1}/{s.turns.length}. Em nghe thấy từ nào?</p>
      <div className="grid grid-cols-2 gap-3">
        {words.map((w, k) => (
          <button key={w.word} type="button" lang="en" onClick={() => pick(k as 0 | 1)} aria-disabled={done || skipped} data-testid="ear-option"
            className={`min-h-14 rounded-2xl border-2 px-3 text-lg font-bold ${!done ? "border-slate-300 bg-white" : k === turn.answer ? "border-success bg-success-container" : k === s.picked ? "border-error bg-error-container" : "border-slate-200 bg-white text-ink-muted"}`}>{w.word}</button>
        ))}
      </div>
      <p className="min-h-6 text-sm" role="status" data-testid="ear-result">
        {skipped ? "Máy chưa phát được từ này nên câu này không tính. Em nghe lại hoặc bỏ qua." : done && <>{s.picked === turn.answer ? "Đúng rồi" : "Chưa đúng"}. Từ vừa nghe là <b lang="en">{heard.word}</b> <span className="ipa">/{heard.ipa}/</span>{heard.vi && `: ${heard.vi}`}.{failed && " Máy chưa phát lại được từ này."}</>}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => say(turn)} className="btn-ghost"><Volume2 className="h-4 w-4" aria-hidden /> Nghe lại</button>
        {(done || skipped) && <button type="button" onClick={next} className="btn-quest" data-testid="ear-next">{skipped ? "Bỏ qua câu này" : s.at + 1 < s.turns.length ? "Câu tiếp theo" : "Xem kết quả"}</button>}
      </div>
    </div>
  );
}
