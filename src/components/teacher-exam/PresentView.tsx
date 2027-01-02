"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, List, Maximize, Minimize, X } from "lucide-react";
import { MarkedText, StructureText } from "@/components/ui/MarkedText";
import { isChoice, LETTERS, type ExamContent } from "@/lib/teacher-exam/model";
import { ExamAudio, ExamImage, fileUrl, groupAudio, PassageView } from "./media";
import { AnswerNote } from "./PreviewStep";

const typing = (t: EventTarget | null) => t instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);

/**
 * Trình chiếu chữa bài: mỗi câu một trang, chữ to, dùng được trên TV lớp học.
 * Chỉ nhận nội dung đề, KHÔNG nhận bài làm hay tên học sinh nên không thể hiện nhầm lên màn hình lớp.
 * Cỡ chữ gốc lớn theo bề ngang màn hình, để em ngồi cuối lớp đọc được trên TV.
 * Chuyển câu thì đáp án, giải thích, dịch nghĩa tự ẩn.
 */
export function PresentView({ examId, content, onClose }: { examId: string; content: ExamContent; onClose: () => void }) {
  const slides = useMemo(() => content.groups.flatMap((g) => g.questions.map((q) => ({ g, q }))), [content]);
  const [at, setAt] = useState(0);
  const [size, setSize] = useState(1);
  const [show, setShow] = useState({ answer: false, why: false, vi: false, script: false });
  const [list, setList] = useState(false);
  const [full, setFull] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const jump = (i: number) => {
    setAt(Math.min(slides.length - 1, Math.max(0, i)));
    setShow({ answer: false, why: false, vi: false, script: false });
    setList(false);
    body.current?.scrollTo({ top: 0 });
  };
  const flip = (k: keyof typeof show) => setShow((s) => ({ ...s, [k]: !s[k] }));
  const zoom = (d: number) => setSize((s) => Math.min(2.5, Math.max(0.7, Math.round((s + d) * 100) / 100)));
  const toggleFull = () => void (document.fullscreenElement ? document.exitFullscreen() : box.current?.requestFullscreen?.())?.catch(() => undefined);
  const { g, q } = slides[at];
  const keys = useRef<(e: KeyboardEvent) => void>(() => undefined);
  useEffect(() => {
    keys.current = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Escape") return list ? setList(false) : document.fullscreenElement ? undefined : onClose();
      if (typing(e.target)) return;
      const onAudio = e.target instanceof HTMLMediaElement;
      const k = e.key.toLowerCase();
      if (!onAudio && (k === "arrowright" || k === "pagedown")) jump(at + 1);
      else if (!onAudio && (k === "arrowleft" || k === "pageup")) jump(at - 1);
      else if (k === "home") jump(0);
      else if (k === "end") jump(slides.length - 1);
      else if (k === "d") flip("answer");
      else if (k === "g" && q.explanation) flip("why");
      else if (k === "n" && q.translation) flip("vi");
      else if (k === "l") setList(!list);
      else if (k === "f") toggleFull();
      else if (k === "+" || k === "=") zoom(0.15);
      else if (k === "-") zoom(-0.15);
      else if (k === "p") {
        const a = body.current?.querySelector("audio");
        if (a) void (a.paused ? a.play().catch(() => undefined) : a.pause());
      } else return;
      e.preventDefault();
    };
  });
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    const h = (e: KeyboardEvent) => keys.current(e);
    const f = () => setFull(document.fullscreenElement !== null);
    addEventListener("keydown", h);
    document.addEventListener("fullscreenchange", f);
    document.body.style.overflow = "hidden";
    box.current?.focus();
    return () => {
      removeEventListener("keydown", h);
      document.removeEventListener("fullscreenchange", f);
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
      document.body.style.overflow = "";
      before?.focus?.();
    };
  }, []);
  const src = q.audioId ? fileUrl(examId, q.audioId) : groupAudio(examId, g);
  const btn = "inline-flex min-h-12 items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 font-bold text-ink disabled:opacity-40 sm:px-4";
  const toggle = (k: keyof typeof show, name: string, key?: string) => <button type="button" className={`${btn} ${show[k] ? "border-cham bg-info-container" : ""}`} aria-pressed={show[k]} title={key && `Phím ${key}`} onClick={() => flip(k)} data-testid={`p-${k}`}>{show[k] ? "Ẩn" : "Hiện"} {name}</button>;
  return createPortal(
    <div ref={box} role="dialog" aria-modal aria-label="Trình chiếu chữa bài" tabIndex={-1} className="fixed inset-0 z-50 flex flex-col bg-white outline-none" data-testid="present-view">
      <div className="flex items-center justify-between gap-3 border-b border-ke px-3 py-2 sm:px-4">
        <p className="min-w-0 truncate font-bold">{[g.section, g.title].filter(Boolean).join(" • ") || "Trình chiếu"}</p>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button type="button" className={btn} aria-label="Chữ nhỏ hơn" disabled={size <= 0.7} onClick={() => zoom(-0.15)}>A−</button>
          <button type="button" className={btn} aria-label="Chữ to hơn" disabled={size >= 2.5} onClick={() => zoom(0.15)}>A+</button>
          <button type="button" className={`${btn} max-sm:hidden`} onClick={toggleFull} data-testid="p-full">{full ? <Minimize className="h-5 w-5" aria-hidden /> : <Maximize className="h-5 w-5" aria-hidden />} {full ? "Thu nhỏ" : "Toàn màn hình"}</button>
          <button type="button" className={btn} onClick={onClose} aria-label="Thoát trình chiếu"><X className="h-5 w-5" aria-hidden /><span className="hidden sm:inline">Thoát</span></button>
        </div>
      </div>
      {list && (
        <div className="max-h-[50vh] overflow-auto border-b border-ke bg-nen p-4" data-testid="p-list">
          <ul className="flex flex-wrap gap-2">
            {slides.map((s, i) => <li key={s.q.id}><button type="button" aria-current={i === at || undefined} onClick={() => jump(i)} className={`min-h-12 min-w-12 rounded-xl border px-3 text-lg font-bold ${i === at ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>{s.q.number || i + 1}</button></li>)}
          </ul>
        </div>
      )}
      <div ref={body} className="flex-1 overflow-auto p-4 sm:p-8" style={{ fontSize: `calc(${size} * max(1.5rem, 1.9vw))` }}>
        {src && <div className="mb-4"><ExamAudio key={src} src={src} label="Bài nghe" /></div>}
        <div className={g.passage.length ? "grid gap-6 lg:grid-cols-2" : ""}>
          {g.passage.length > 0 && <div className="de-thi rounded-2xl bg-nen p-4 text-[0.75em] lg:max-h-[65vh] lg:overflow-auto"><PassageView passage={g.passage} examId={examId} /></div>}
          <div className="de-thi min-w-0 text-[1em]" aria-live="polite">
            {g.instructions && <p className="mb-3 whitespace-pre-line text-[0.75em] italic"><MarkedText text={g.instructions} /></p>}
            <p className="whitespace-pre-line break-words"><strong>{q.number}.</strong> <MarkedText text={q.prompt} /></p>
            {q.imageIds.map((id) => <ExamImage key={id} examId={examId} id={id} className="my-3 max-h-[45vh] max-w-full" />)}
            {isChoice(q.type) && (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {q.options.map((o, i) => <li key={i} className={`break-words rounded-2xl border-2 px-4 py-2 ${show.answer && q.correct.includes(i) ? "border-success bg-success-container font-bold" : "border-slate-300"}`}><strong>{LETTERS[i]}.</strong> <MarkedText text={o} /></li>)}
              </ul>
            )}
            {show.answer && <div className="mt-4 text-[1em] [&_*]:text-[1em]" data-testid="p-answer-box"><AnswerNote q={q} hideExplanation /></div>}
            {show.vi && <p className="mt-4 whitespace-pre-line text-[0.85em]"><strong>Dịch nghĩa:</strong> {q.translation}</p>}
            {show.why && <p className="mt-4 whitespace-pre-line text-[0.85em]"><StructureText text={q.explanation} /></p>}
            {show.script && <p className="mt-4 whitespace-pre-line rounded-2xl bg-nen p-4 text-[0.75em]">{g.transcript}</p>}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5 border-t border-ke px-2 py-2 sm:gap-2 sm:px-4 sm:py-3">
        <button type="button" className={btn} disabled={at === 0} onClick={() => jump(at - 1)}><ChevronLeft className="h-5 w-5" aria-hidden /> Câu trước</button>
        <button type="button" className={`${btn} tabular`} aria-expanded={list} aria-label={`Chọn câu, đang ở câu ${at + 1} trên ${slides.length}`} onClick={() => setList(!list)} data-testid="p-pick"><List className="h-5 w-5" aria-hidden /> {at + 1} / {slides.length}</button>
        <button type="button" className={btn} disabled={at === slides.length - 1} onClick={() => jump(at + 1)}>Câu sau <ChevronRight className="h-5 w-5" aria-hidden /></button>
        {toggle("answer", "đáp án", "D")}
        {q.explanation && toggle("why", "giải thích", "G")}
        {q.translation && toggle("vi", "dịch nghĩa", "N")}
        {g.transcript && toggle("script", "lời bài nghe")}
        <p className="hidden w-full text-center text-sm text-ink-muted lg:block">Phím tắt: ← → chuyển câu, D đáp án, G giải thích, N dịch nghĩa, P phát bài nghe, L danh sách câu, F toàn màn hình, + − cỡ chữ.</p>
      </div>
    </div>,
    document.body,
  );
}

/** Trang trình chiếu riêng: thoát thì về `back`. */
export function PresentPage({ files, content, back }: { files: string; content: ExamContent; back: string }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- createPortal cần document, chỉ vẽ sau khi trang đã lên
  useEffect(() => setReady(true), []);
  return ready ? <PresentView examId={files} content={content} onClose={() => router.push(back)} /> : <p className="p-6">Đang mở trình chiếu…</p>;
}
