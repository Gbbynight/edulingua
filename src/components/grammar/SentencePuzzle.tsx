"use client";
import { useRef, useState } from "react";
import { checkPuzzle, type Puzzle } from "@/lib/comparison";
import { SpeakButton } from "@/components/student/SpeakButton";

/** Trò ghép từ thành câu. Luyện tập ngay trên máy, không tính vào kết quả học tập. */
export function SentencePuzzle({ puzzles, title = "Ghép câu so sánh" }: { puzzles: Puzzle[]; title?: string }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<ReturnType<typeof checkPuzzle> | null>(null);
  const p = puzzles[n];
  const last = n === puzzles.length - 1;
  const prompt = useRef<HTMLParagraphElement>(null);
  const answerBox = useRef<HTMLDivElement>(null);
  // Nút vừa bấm biến mất khỏi trang nên phải chuyển tiêu điểm cho người dùng bàn phím
  const go = (i: number) => { setN(i); setPicked([]); setResult(null); prompt.current?.focus(); };
  const change = (v: number[]) => { setPicked(v); setResult(null); };
  const check = () => {
    const r = checkPuzzle(p, picked.map((i) => p.tiles[i]));
    setResult(r);
    if (r.ok) answerBox.current?.focus();
  };
  const tile = "min-h-11 rounded-xl border-2 border-b-4 border-slate-300 bg-white px-3.5 py-1.5 text-lg font-semibold";
  return (
    <div className="card flex flex-col gap-4 p-4 sm:p-5" data-testid="sentence-puzzle">
      <div>
        <h3 className="font-headline text-lg font-bold">{title}</h3>
        <p className="text-sm text-ink-muted">Câu {n + 1}/{puzzles.length}. Chạm vào từ để ghép, chạm lại để bỏ ra. Có một từ thừa. Phần này để luyện, không tính điểm.</p>
      </div>
      <p ref={prompt} tabIndex={-1} className="text-lg font-semibold outline-none">{p.vi}{p.from && <> <span lang="en">{p.from}</span></>}</p>
      <div role="group" aria-label="Câu em đang ghép" data-testid="puzzle-line" className="flex min-h-16 flex-wrap items-center gap-2 border-y-2 border-ke py-2">
        {picked.length === 0 && <span className="text-ink-muted">Câu của em sẽ hiện ở đây.</span>}
        {picked.map((i) => <button key={i} type="button" lang="en" disabled={result?.ok} aria-label={`Bỏ ${p.tiles[i]}`} onClick={() => { change(picked.filter((x) => x !== i)); prompt.current?.focus(); }} className={tile}>{p.tiles[i]}</button>)}
      </div>
      <div role="group" aria-label="Các từ để chọn" data-testid="puzzle-tiles" className="flex flex-wrap gap-2">
        {p.tiles.map((t, i) => {
          const used = picked.includes(i);
          return <button key={i} type="button" lang="en" disabled={used || result?.ok} onClick={() => change([...picked, i])} className={`${tile} ${used ? "opacity-30" : ""}`}>{t}</button>;
        })}
      </div>
      <div ref={answerBox} tabIndex={-1} className="outline-none" aria-live="polite" data-testid="puzzle-result">
        {result && (
          <div className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 font-semibold ${result.ok ? "bg-success-container text-on-success-container" : "bg-warning-container text-on-warning-container"}`}>
            <p className="min-w-0">{result.message}{result.ok && <span lang="en" className="block text-lg">{p.answer.join(" ")}</span>}</p>
            {result.ok && <SpeakButton text={p.answer.join(" ")} touch />}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        {result?.ok
          ? <button key="next" type="button" className="btn-quest" onClick={() => go(last ? 0 : n + 1)}>{last ? "Chơi lại từ đầu" : "Câu tiếp theo"}</button>
          : <button key="check" type="button" className="btn-quest" disabled={picked.length === 0} onClick={check}>Kiểm tra</button>}
        {!result?.ok && !last && <button type="button" className="btn-ghost" onClick={() => go(n + 1)}>Bỏ qua</button>}
      </div>
    </div>
  );
}
