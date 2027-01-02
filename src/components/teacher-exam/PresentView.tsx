"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { MarkedText, StructureText } from "@/components/ui/MarkedText";
import { isChoice, LETTERS, type ExamContent } from "@/lib/teacher-exam/model";
import { ExamAudio, ExamImage, fileUrl, groupAudio, PassageView } from "./media";
import { AnswerNote } from "./PreviewStep";

/** Trình chiếu thử: mỗi câu một trang, chữ to, hiện đáp án khi bấm. Phím ← → để chuyển câu, Esc để thoát. */
export function PresentView({ examId, content, onClose }: { examId: string; content: ExamContent; onClose: () => void }) {
  const slides = useMemo(() => content.groups.flatMap((g) => g.questions.map((q) => ({ g, q }))), [content]);
  const [at, setAt] = useState(0);
  const [size, setSize] = useState(1);
  const [answer, setAnswer] = useState(false);
  const [why, setWhy] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const go = (d: number) => {
    setAt((i) => Math.min(slides.length - 1, Math.max(0, i + d)));
    setAnswer(false);
    setWhy(false);
  };
  const keys = useRef<(e: KeyboardEvent) => void>(() => undefined);
  useEffect(() => {
    keys.current = (e) => {
      if (e.key === "Escape") onClose();
      const t = e.target as HTMLElement;
      if (/^(INPUT|AUDIO|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") go(1);
      if (e.key === "ArrowLeft" || e.key === "PageUp") go(-1);
    };
  });
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const h = (e: KeyboardEvent) => keys.current(e);
    addEventListener("keydown", h);
    document.body.style.overflow = "hidden";
    box.current?.focus();
    return () => {
      removeEventListener("keydown", h);
      document.body.style.overflow = "";
      before?.focus?.();
    };
  }, []);
  const { g, q } = slides[at];
  const src = q.audioId ? fileUrl(examId, q.audioId) : groupAudio(examId, g);
  const btn = "inline-flex min-h-12 items-center gap-1 rounded-xl border border-slate-300 bg-white px-4 font-bold text-ink disabled:opacity-40";
  return createPortal(
    <div ref={box} role="dialog" aria-modal aria-label="Xem thử trình chiếu" tabIndex={-1} className="fixed inset-0 z-50 flex flex-col bg-white outline-none" data-testid="present-view">
      <div className="flex items-center justify-between gap-3 border-b border-ke px-4 py-2">
        <p className="min-w-0 truncate font-bold">{[g.section, g.title].filter(Boolean).join(" • ") || "Trình chiếu"}</p>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" className={btn} aria-label="Chữ nhỏ hơn" disabled={size <= 0.7} onClick={() => setSize((s) => s - 0.15)}>A−</button>
          <button type="button" className={btn} aria-label="Chữ to hơn" disabled={size >= 2.2} onClick={() => setSize((s) => s + 0.15)}>A+</button>
          <button type="button" className={btn} onClick={onClose} aria-label="Thoát trình chiếu"><X className="h-5 w-5" aria-hidden /><span className="hidden sm:inline">Thoát</span></button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4 sm:p-8" style={{ fontSize: `${size * 1.5}rem` }}>
        {src && <div className="mb-4"><ExamAudio key={src} src={src} label="Bài nghe" /></div>}
        <div className={g.passage.length ? "grid gap-6 lg:grid-cols-2" : ""}>
          {g.passage.length > 0 && <div className="de-thi rounded-2xl bg-nen p-4 text-[0.75em] lg:max-h-[65vh] lg:overflow-auto"><PassageView passage={g.passage} examId={examId} /></div>}
          <div className="de-thi text-[1em]" aria-live="polite">
            {g.instructions && <p className="mb-3 whitespace-pre-line text-[0.75em] italic"><MarkedText text={g.instructions} /></p>}
            <p className="whitespace-pre-line break-words"><strong>{q.number}.</strong> <MarkedText text={q.prompt} /></p>
            {q.imageIds.map((id) => <ExamImage key={id} examId={examId} id={id} className="my-3 max-h-[45vh] max-w-full" />)}
            {isChoice(q.type) && (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {q.options.map((o, i) => <li key={i} className={`break-words rounded-2xl border-2 px-4 py-2 ${answer && q.correct.includes(i) ? "border-success bg-success-container font-bold" : "border-slate-300"}`}><strong>{LETTERS[i]}.</strong> <MarkedText text={o} /></li>)}
              </ul>
            )}
            {answer && <div className="mt-4"><AnswerNote q={q} hideExplanation /></div>}
            {why && <p className="mt-4 whitespace-pre-line text-[0.85em]"><StructureText text={q.explanation} /></p>}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-ke px-4 py-3">
        <button type="button" className={btn} disabled={at === 0} onClick={() => go(-1)}><ChevronLeft className="h-5 w-5" aria-hidden /> Câu trước</button>
        <span className="min-w-20 text-center font-bold tabular">{at + 1} / {slides.length}</span>
        <button type="button" className={btn} disabled={at === slides.length - 1} onClick={() => go(1)}>Câu sau <ChevronRight className="h-5 w-5" aria-hidden /></button>
        <button type="button" className={btn} aria-pressed={answer} onClick={() => setAnswer(!answer)}>{answer ? "Ẩn đáp án" : "Hiện đáp án"}</button>
        {q.explanation && <button type="button" className={btn} aria-pressed={why} onClick={() => setWhy(!why)}>{why ? "Ẩn giải thích" : "Hiện giải thích"}</button>}
      </div>
    </div>,
    document.body,
  );
}
