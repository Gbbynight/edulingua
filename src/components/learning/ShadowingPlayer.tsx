"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Headphones, Repeat, X } from "lucide-react";

/**
 * LUYỆN ĐỌC NHẠI (SHADOWING) – thành phần dùng chung (truyện, bài nghe, hội thoại, luyện nói). v0.8.8
 * Nghe từng câu (lặp 1, 2, 3 hoặc 5 lần) → tự dừng → học sinh đọc theo, ghi âm, nghe lại giọng mình (và chấm phát âm khi có AI thật)
 * → bấm “sẵn sàng” để sang câu kế. Việc phát câu do nơi dùng cung cấp (audio có mốc thời gian hoặc giọng máy) để
 * chữ trong bài vẫn chạy theo giọng đọc.
 */
export type ShadowItem = { index: number; text: string };
type Props = {
  items: ShadowItem[];
  start?: number;
  /** Phát một câu; resolve "ended" khi phát xong, "stopped" khi bị dừng. */
  play: (index: number) => Promise<"ended" | "stopped">;
  stop: () => void;
  /** Ô ghi âm / nghe lại / chấm phát âm cho câu (vd. PronunciationPractice). */
  practice: (index: number) => ReactNode;
  onSentenceChange?: (index: number) => void;
  onClose: () => void;
  note?: string | null;
  /** Số lần nghe mỗi câu (lấy từ tùy chọn cá nhân). */
  defaultRepeats?: number;
};

const REPEATS = [1, 2, 3, 5] as const;

export function ShadowingPlayer({ items, start = 0, play, stop, practice, onSentenceChange, onClose, note, defaultRepeats = 2 }: Props) {
  const [pos, setPos] = useState(() => Math.max(0, items.findIndex((x) => x.index === start)));
  const [repeats, setRepeats] = useState(defaultRepeats);
  const [phase, setPhase] = useState<"listening" | "your-turn">("listening");
  const [round, setRound] = useState(0);
  const runRef = useRef(0);
  const item = items[pos];

  const listen = useCallback(
    async (times: number) => {
      const run = ++runRef.current;
      setPhase("listening");
      for (let k = 0; k < times; k++) {
        setRound(k + 1);
        const r = await play(item.index);
        if (run !== runRef.current || r === "stopped") return;
        if (k < times - 1) await new Promise((res) => setTimeout(res, 600)); // nghỉ ngắn giữa các lần nghe
        if (run !== runRef.current) return;
      }
      setPhase("your-turn");
    },
    [item, play],
  );

  useEffect(() => {
    onSentenceChange?.(item.index);
    const t = setTimeout(() => void listen(repeats), 0);
    const run = runRef;
    return () => {
      clearTimeout(t);
      run.current++;
      stop();
    };
    // Chỉ chạy lại khi đổi câu (không phải khi đổi số lần lặp)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos]);

  const go = (d: number) => {
    runRef.current++;
    stop();
    setPos((p) => Math.min(items.length - 1, Math.max(0, p + d)));
  };

  return (
    <section
      role="dialog"
      aria-label="Luyện đọc nhại"
      data-testid="shadowing"
      data-phase={phase}
      className="fixed inset-x-0 bottom-0 z-50 max-h-[70dvh] overflow-y-auto rounded-t-3xl border-t border-slate-200 bg-white p-4 shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[28rem] sm:rounded-3xl sm:border"
    >
      <div className="mb-2 flex items-center gap-2">
        <Headphones className="h-5 w-5 text-aurora-teal" aria-hidden />
        <h2 className="font-headline text-base font-extrabold">Luyện đọc nhại (Shadowing)</h2>
        <span className="ml-auto font-mono text-xs text-ink-muted" data-testid="shadow-counter">Câu {pos + 1}/{items.length}</span>
        <button type="button" onClick={() => { runRef.current++; stop(); onClose(); }} className="rounded-full p-1 hover:bg-slate-100" aria-label="Đóng luyện đọc nhại"><X className="h-5 w-5" aria-hidden /></button>
      </div>
      {note && <p className="mb-2 text-xs text-amber-700">{note}</p>}
      <p className="rounded-xl bg-teal-50 p-3 text-lg leading-relaxed" lang="en" data-testid="shadow-text">{item.text}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-semibold text-ink-muted">Nghe mỗi câu:</span>
        {REPEATS.map((n) => (
          <button key={n} type="button" aria-pressed={repeats === n} onClick={() => setRepeats(n)} className={`rounded-lg border px-2.5 py-1 font-bold ${repeats === n ? "border-aurora-teal bg-aurora-teal text-white" : "border-slate-200"}`}>
            {n} lần
          </button>
        ))}
        <button type="button" onClick={() => void listen(repeats)} className="btn-ghost ml-auto px-3 py-1.5 text-xs" data-testid="shadow-replay"><Repeat className="h-4 w-4" aria-hidden /> Nghe lại</button>
      </div>
      <p role="status" className="mt-3 text-sm font-semibold" data-testid="shadow-status">
        {phase === "listening" ? `Đang nghe (lần ${round}/${repeats})…` : "Đến lượt em: đọc theo câu trên, ghi âm rồi nghe lại giọng mình."}
      </p>
      {phase === "your-turn" && <div className="mt-3">{practice(item.index)}</div>}
      <div className="mt-4 flex items-center justify-between gap-2">
        <button type="button" onClick={() => go(-1)} disabled={pos === 0} className="btn-ghost px-3 py-2 text-xs"><ChevronLeft className="h-4 w-4" aria-hidden /> Câu trước</button>
        {pos < items.length - 1 ? (
          <button type="button" onClick={() => go(1)} className="btn-primary px-4 py-2 text-sm" data-testid="shadow-next">Em sẵn sàng – câu tiếp theo <ChevronRight className="h-4 w-4" aria-hidden /></button>
        ) : (
          <button type="button" onClick={() => { runRef.current++; stop(); onClose(); }} className="btn-primary px-4 py-2 text-sm">Hoàn thành</button>
        )}
      </div>
    </section>
  );
}
