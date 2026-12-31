"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Eye, EyeOff, Maximize, Minimize, Lightbulb } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { MarkedText, PromptText, StructureText } from "@/components/ui/MarkedText";
import { PresenterAudio } from "@/components/exam/PresenterAudio";
import { ExplanationDetailView } from "@/components/exam/ExplanationDetail";
import { answerLabel, correctLabel, sourceNoteFor } from "@/lib/exam-labels";
import type { ExplanationDetail, QuestionAnswer } from "@/server/db/schema";

type Group = { id: string; part: string; title: string; instructions: string; passage: string | null; audioUrl: string | null; hasTranscript: boolean };
type Question = { id: string; position: number; groupId: string | null; section: string; type: "MCQ" | "TEXT" | "ESSAY"; prompt: string; options: string[] | null; points: number };
type Reveal = { answer: QuestionAnswer; explanationVi: string; detail: ExplanationDetail | null; rubric: string | null; transcript: string | null };

/**
 * Chế độ giáo viên trình chiếu (v0.12): từng câu một, nút Hiện/Ẩn đáp án và Hiện/Ẩn giải thích, toàn màn hình,
 * phím ← → chuyển câu. Đáp án KHÔNG có sẵn trong trang: chỉ tải từ máy chủ khi giáo viên bấm "Hiện".
 */
export function Presenter({ code, title, sourceNote, status, groups, questions }: { code: string; title: string; sourceNote: string | null; status: string; groups: Group[]; questions: Question[] }) {
  const [idx, setIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showExplain, setShowExplain] = useState(false);
  const [cache, setCache] = useState<Record<string, Reveal>>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [full, setFull] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const q = questions[idx];
  const g = groups.find((x) => x.id === q?.groupId) ?? null;
  const data = q ? cache[q.id] : undefined;

  const go = useCallback((d: number) => {
    setIdx((i) => Math.min(questions.length - 1, Math.max(0, i + d)));
    setShowAnswer(false);
    setShowExplain(false);
    setError(null);
  }, [questions.length]);

  const ensure = useCallback(async () => {
    if (!q || cache[q.id]) return true;
    setLoading(true);
    setError(null);
    try {
      const r = await apiFetch<Reveal>(`/api/v1/exams/${encodeURIComponent(code)}/present/${q.id}`);
      setCache((c) => ({ ...c, [q.id]: r }));
      return true;
    } catch (e) {
      setError(e instanceof ClientApiError ? e.message : "Không tải được đáp án. Thử lại.");
      return false;
    } finally {
      setLoading(false);
    }
  }, [q, cache, code]);

  const toggleAnswer = async () => { if (showAnswer) setShowAnswer(false); else if (await ensure()) setShowAnswer(true); };
  const toggleExplain = async () => { if (showExplain) setShowExplain(false); else if (await ensure()) setShowExplain(true); };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(-1); }
    };
    const root = box.current;
    window.addEventListener("keydown", onKey);
    const onFs = () => setFull(document.fullscreenElement === root);
    document.addEventListener("fullscreenchange", onFs);
    return () => { window.removeEventListener("keydown", onKey); document.removeEventListener("fullscreenchange", onFs); };
  }, [go]);

  const toggleFull = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await box.current?.requestFullscreen();
    } catch {
      setError("Trình duyệt này không cho bật toàn màn hình. Thầy/cô có thể nhấn F11.");
    }
  };

  if (!q) return <p className="card p-6">Bộ đề chưa có câu hỏi.</p>;
  const correctIdx = showAnswer && data?.answer.correctIndex !== undefined ? data.answer.correctIndex : -1;

  return (
    <div ref={box} tabIndex={-1} className={`de-thi flex flex-col gap-4 outline-none ${full ? "overflow-y-auto bg-nen p-8" : ""}`} data-testid="presenter">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-bold text-ngoc-dam">{code}{status === "DRAFT" ? " · Bản nháp – học sinh chưa thấy" : status === "IN_REVIEW" ? " · Thử nghiệm – đáp án đang chờ rà soát" : ""}</p>
          <h1 className="font-headline text-xl font-bold sm:text-2xl">{title}</h1>
          {sourceNoteFor(sourceNote, status) && <p className="text-xs text-ink-muted">{sourceNoteFor(sourceNote, status)}</p>}
        </div>
        <button type="button" onClick={toggleFull} className="btn-ghost min-h-11" data-testid="present-fullscreen">
          {full ? <Minimize className="h-4 w-4" aria-hidden /> : <Maximize className="h-4 w-4" aria-hidden />} {full ? "Thoát toàn màn hình" : "Toàn màn hình"}
        </button>
      </div>

      {g && (
        <section className="rounded-2xl bg-surface p-4 shadow-[0_1px_3px_rgb(27_42_74/0.12)]">
          <p className={`font-headline font-semibold ${full ? "text-2xl" : "text-lg"}`}>{g.title}</p>
          <p className={`text-ink-muted ${full ? "text-lg" : "text-sm"}`}>{g.instructions}</p>
          {g.passage && <p className={`mt-2 whitespace-pre-line leading-relaxed ${full ? "text-xl" : "text-base"}`}>{g.passage}</p>}
          {/* key theo bài: chuyển câu trong cùng bài nghe thì vẫn phát tiếp, sang bài khác thì dừng */}
          {g.audioUrl && <PresenterAudio key={g.id} src={g.audioUrl} large={full} />}
          {g.part === "LISTENING" && !g.audioUrl && <p className="mt-2 text-sm font-semibold" data-testid="present-no-audio">Bài này chưa có file nghe.{g.hasTranscript && " Thầy/cô bấm “Hiện giải thích” để xem lời thoại."}</p>}
        </section>
      )}

      <section className="flex flex-col gap-7 rounded-2xl bg-surface p-6 sm:p-8 shadow-[0_1px_3px_rgb(27_42_74/0.12)]" aria-live="polite">
        <p className="text-sm font-bold text-ink-muted" data-testid="present-counter">Câu {idx + 1}/{questions.length} · {q.section}</p>
        <p className={`whitespace-pre-line font-semibold leading-normal ${full ? "text-5xl" : "text-3xl"}`}>
          <PromptText text={q.prompt} fix={showAnswer && q.type === "TEXT" ? data?.answer.accepted?.[0] : null} />
        </p>
        {q.options && (
          <ol className={`grid gap-4 ${q.options.length > 2 ? "sm:grid-cols-2" : ""}`}>
            {q.options.map((o, k) => {
              const ok = k === correctIdx;
              const wrong = correctIdx >= 0 && !ok;
              return (
                <li key={k} className={`rounded-xl border-2 px-6 py-5 ${full ? "text-4xl" : "text-2xl"} ${ok ? "border-ngoc-dam bg-[#DDEFEC] font-bold" : wrong ? "border-[#B00000] bg-[#FDECEC] text-[#B00000]" : "border-ke"}`} data-testid={ok ? "present-correct" : wrong ? "present-wrong" : undefined}>
                  {ok && <span className="mr-2 text-ngoc-dam" aria-label="Đáp án đúng">✓</span>}
                  {wrong && <span className="mr-2" aria-label="Phương án sai">✗</span>}
                  <MarkedText text={answerLabel(q.options, k)} />
                </li>
              );
            })}
          </ol>
        )}
        {showAnswer && data && q.type !== "MCQ" && (
          <p className={`rounded-xl border-2 border-ngoc-dam bg-[#DDEFEC] px-5 py-4 font-bold ${full ? "text-4xl" : "text-2xl"}`} data-testid="present-correct">
            ✓ {q.type === "ESSAY" ? "Gợi ý chấm: " + (data.rubric ?? "") : <MarkedText text={correctLabel(q.options, data.answer)} />}
          </p>
        )}
        {showExplain && data && (
          <div className="flex flex-col gap-5" data-testid="present-explanation">
            <p className={`rounded-xl bg-nen px-5 py-4 ${full ? "text-3xl" : "text-2xl"}`}>💡 <StructureText text={data.explanationVi} /></p>
            {data.detail && <ExplanationDetailView detail={data.detail} options={q.options} size={full ? "2xl" : "xl"} />}
            {data.transcript && <details className="rounded-xl bg-nen p-3 text-sm"><summary className="cursor-pointer font-bold">Lời thoại bài nghe</summary><p className="mt-2 whitespace-pre-line">{data.transcript}</p></details>}
          </div>
        )}
        {error && <p role="alert" className="rounded-xl bg-[#FDF0E6] p-3 text-sm font-semibold text-[#6B2C08]">{error}</p>}
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => go(-1)} disabled={idx === 0} className="btn-ghost min-h-12" aria-label="Câu trước"><ChevronLeft className="h-5 w-5" aria-hidden /> Câu trước</button>
        <button type="button" onClick={toggleAnswer} disabled={loading} className="btn-primary min-h-12" data-testid="present-toggle-answer" aria-pressed={showAnswer}>
          {showAnswer ? <EyeOff className="h-5 w-5" aria-hidden /> : <Eye className="h-5 w-5" aria-hidden />} {showAnswer ? "Ẩn đáp án" : "Hiện đáp án"}
        </button>
        <button type="button" onClick={toggleExplain} disabled={loading} className="btn-ghost min-h-12" data-testid="present-toggle-explain" aria-pressed={showExplain}>
          <Lightbulb className="h-5 w-5" aria-hidden /> {showExplain ? "Ẩn giải thích" : "Hiện giải thích"}
        </button>
        <button type="button" onClick={() => go(1)} disabled={idx === questions.length - 1} className="btn-ghost min-h-12" aria-label="Câu sau">Câu sau <ChevronRight className="h-5 w-5" aria-hidden /></button>
        <span className="text-xs text-ink-muted">Phím ← → để chuyển câu</span>
      </div>
    </div>
  );
}
