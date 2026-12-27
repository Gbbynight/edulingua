"use client";
import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { BookOpenText, CheckCircle2, Headphones, Repeat, Sparkles, XCircle } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { MarkedText, PromptText, StructureText } from "@/components/ui/MarkedText";
import { ExplanationDetailView } from "@/components/exam/ExplanationDetail";
import { answerLabel, correctLabel } from "@/lib/exam-labels";
import type { AnswerFeedback, QuestionPayload } from "@/server/services/review.service";

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const fmt = new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" });

type Item = { q: QuestionPayload; mode: "REVIEW" | "PRACTICE"; sourceQuestionId?: string };

const newId = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now().toString(16)}-0000-4000-8000-${Math.random().toString(16).slice(2, 14).padEnd(12, "0")}`);

/**
 * v0.13 Smart Review – phiên ôn: mỗi màn hình một câu. Máy chủ chấm và tính lịch ôn; đáp án, lời giải chỉ nhận
 * sau khi gửi câu trả lời. Mỗi lần "Kiểm tra" có một mã yêu cầu; bấm lại sau khi mất mạng dùng lại đúng mã đó,
 * nên không bao giờ bị ghi hai lượt. Không lưu gì trên máy (đổi tài khoản không lẫn tiến độ).
 */
export function ReviewSession({ initial, backHref }: { initial: QuestionPayload[]; backHref: string }) {
  const [items, setItems] = useState<Item[]>(() => initial.map((q) => ({ q, mode: "REVIEW" as const })));
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [similarMsg, setSimilarMsg] = useState<string | null>(null);
  const [similarBusy, setSimilarBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [tally, setTally] = useState({ answered: 0, correct: 0, mastered: 0, practice: 0 });
  const requestId = useRef<string>(newId());
  const practiced = useRef(new Set<string>());

  const item = items[idx];
  const reviewTotal = useMemo(() => items.filter((i) => i.mode === "REVIEW").length, [items]);
  const reviewPos = useMemo(() => items.slice(0, idx + 1).filter((i) => i.mode === "REVIEW").length, [items, idx]);

  const resetForNext = useCallback(() => {
    setChoice(null);
    setText("");
    setFeedback(null);
    setError(null);
    setSimilarMsg(null);
    requestId.current = newId();
  }, []);

  if (!item || done) {
    return (
      <section className="flex flex-col items-start gap-4 rounded-3xl bg-white p-6 shadow-sm" data-testid="review-summary" aria-live="polite">
        <h2 className="font-headline text-2xl font-semibold">{tally.answered ? "Xong phiên ôn!" : "Phiên ôn đã kết thúc"}</h2>
        {tally.answered > 0 && (
          <p className="text-base">
            Em đã trả lời <strong className="tabular">{tally.answered}</strong> câu, đúng <strong className="tabular text-ngoc-dam">{tally.correct}</strong> câu
            {tally.practice > 0 ? <> (trong đó {tally.practice} câu luyện thêm)</> : null}
            {tally.mastered > 0 ? <>, ghi nhớ thêm <strong className="tabular">{tally.mastered}</strong> câu</> : null}.
          </p>
        )}
        <p className="text-sm text-ink-muted">Câu làm đúng sẽ quay lại theo lịch 1–3–7–14–30 ngày; câu còn sai được ôn lại sớm.</p>
        <Link href={backHref} className="btn-primary" data-testid="review-back">Về Smart Review</Link>
      </section>
    );
  }

  const q = item.q;
  const given: number | string | null = q.type === "MCQ" ? choice : text.trim() ? text : null;

  async function check() {
    if (given === null || busy) return;
    setBusy(true);
    setError(null);
    try {
      const { feedback: fb } = await apiFetch<{ feedback: AnswerFeedback }>("/api/v1/review/answer", {
        method: "POST",
        json: { questionId: q.questionId, given, requestId: requestId.current, mode: item.mode, sourceQuestionId: item.sourceQuestionId ?? null },
      });
      setFeedback(fb);
      if (!fb.duplicate) setTally((t) => ({ answered: t.answered + 1, correct: t.correct + (fb.correct ? 1 : 0), mastered: t.mastered + (fb.mastered && fb.advanced ? 1 : 0), practice: t.practice + (item.mode === "PRACTICE" ? 1 : 0) }));
    } catch (e) {
      // Không ghi nhận gì khi lỗi: giữ câu trả lời, bấm "Kiểm tra" lại dùng đúng mã yêu cầu cũ
      setError(e instanceof ClientApiError ? (e.code === "NETWORK" ? "Mất kết nối – câu trả lời CHƯA được ghi. Kiểm tra mạng rồi bấm “Kiểm tra” lại." : e.message) : "Có lỗi xảy ra, em thử lại nhé.");
    } finally {
      setBusy(false);
    }
  }

  function next() {
    if (idx + 1 >= items.length) setDone(true);
    else setIdx(idx + 1);
    resetForNext();
  }

  async function loadSimilar() {
    const sourceId = item.mode === "PRACTICE" ? item.sourceQuestionId! : q.questionId;
    setSimilarBusy(true);
    setSimilarMsg(null);
    try {
      const r = await apiFetch<{ questions: QuestionPayload[]; reason: string | null }>(`/api/v1/review/similar?questionId=${encodeURIComponent(sourceId)}`);
      const fresh = r.questions.filter((x) => !practiced.current.has(x.questionId) && !items.some((i) => i.q.questionId === x.questionId));
      if (!fresh.length) {
        setSimilarMsg(r.reason === "UNCLASSIFIED" ? "Câu này chưa được phân loại kiến thức nên chưa tìm được câu tương tự." : "Ngân hàng đề hiện chưa có câu tương tự đã được duyệt cho câu này.");
        return;
      }
      fresh.forEach((x) => practiced.current.add(x.questionId));
      setItems((prev) => [...prev.slice(0, idx + 1), ...fresh.map((x) => ({ q: x, mode: "PRACTICE" as const, sourceQuestionId: sourceId })), ...prev.slice(idx + 1)]);
      setSimilarMsg(`Đã thêm ${fresh.length} câu luyện thêm ngay sau câu này.`);
    } catch (e) {
      setSimilarMsg(e instanceof ClientApiError ? e.message : "Chưa tải được câu tương tự.");
    } finally {
      setSimilarBusy(false);
    }
  }

  const pct = Math.round(((idx + (feedback ? 1 : 0)) / items.length) * 100);
  const promptId = `prompt-${q.questionId}`;

  return (
    <div className="flex flex-col gap-4" data-testid="review-session">
      <div className="flex flex-col gap-2 rounded-3xl bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold tabular" data-testid="review-progress">
            {item.mode === "PRACTICE" ? "Luyện thêm" : `Câu ${reviewPos}/${reviewTotal}`}
          </span>
          <button type="button" onClick={() => setDone(true)} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-bold text-ink-muted hover:bg-nen" data-testid="review-end">Kết thúc phiên</button>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#E6EAE2]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ phiên ôn">
          <div className="h-full rounded-full bg-ngoc transition-[width] motion-reduce:transition-none" style={{ width: `${Math.max(pct, 3)}%` }} />
        </div>
      </div>

      <article className="de-thi flex flex-col gap-5 rounded-3xl bg-white p-5 shadow-sm sm:p-7" data-testid="review-question" data-mode={item.mode}>
        <div className="flex flex-wrap items-center gap-2 font-sans text-xs font-bold">
          {item.mode === "PRACTICE" && <span className="chip bg-violet-100 text-violet-900">Câu tương tự</span>}
          <span className="chip bg-sky-50 text-sky-900">{q.tagLabel}</span>
          <span className="text-ink-muted">{q.setCode} · Lớp {q.grade} · {q.section}</span>
        </div>
        {q.context && (
          <div className="flex flex-col gap-2 rounded-2xl bg-slate-50 p-4">
            <p className="font-sans text-sm font-bold">{q.context.title}</p>
            {q.context.instructions && <p className="font-sans text-sm text-ink-muted">{q.context.instructions}</p>}
            {q.context.listening && <ListenBox questionId={q.questionId} audioUrl={q.context.listening.audioUrl} hasTts={q.context.listening.hasTts} />}
            {q.context.passage && (
              <div className="max-h-80 overflow-y-auto whitespace-pre-line text-lg leading-relaxed" data-testid="review-passage">
                <BookOpenText className="mb-1 h-4 w-4 text-aurora-teal" aria-hidden />
                {q.context.passage}
              </div>
            )}
          </div>
        )}
        <p id={promptId} className="whitespace-pre-line text-2xl font-semibold leading-normal" data-testid="review-prompt">
          <PromptText text={q.prompt} />
        </p>
        {q.type === "MCQ" && q.options ? (
          <div className={`grid gap-3 ${q.options.length === 2 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`} role="radiogroup" aria-labelledby={promptId}>
            {q.options.map((opt, i) => {
              const chosen = choice === i;
              const isRight = feedback?.answer.correctIndex === i;
              const isWrongChoice = feedback && chosen && !feedback.correct;
              const label = /^[A-D]\. /.test(opt) ? opt : `${LETTERS[i]}. ${opt}`;
              return (
                <button key={i} type="button" role="radio" aria-checked={chosen} disabled={!!feedback || busy} onClick={() => setChoice(i)} data-testid="review-option"
                  className={`min-h-14 rounded-xl px-4 py-3 text-left text-xl ${feedback ? (isRight ? "border-2 border-emerald-600 bg-emerald-50 font-bold text-emerald-900" : isWrongChoice ? "border-2 border-red-600 bg-red-50 font-bold text-red-800" : "border border-slate-200 bg-slate-50 opacity-70") : chosen ? "border-2 border-aurora-blue bg-blue-50 font-bold text-aurora-blue" : "border border-slate-200 bg-slate-50 font-medium hover:border-aurora-blue"}`}>
                  <MarkedText text={label} />
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-1.5 font-sans">
            <label htmlFor={`ans-${q.questionId}`} className="label">Câu trả lời của em</label>
            <input id={`ans-${q.questionId}`} className="field min-h-14 font-serif text-xl sm:max-w-lg" value={text} disabled={!!feedback || busy}
              onChange={(e) => setText(e.target.value.slice(0, 200))} onKeyDown={(e) => e.key === "Enter" && !feedback && void check()} autoComplete="off" autoCapitalize="none" spellCheck={false} data-testid="review-input" />
          </div>
        )}

        {error && <p role="alert" className="rounded-xl bg-error-container px-3 py-2 font-sans text-sm text-on-error-container" data-testid="review-error">{error}</p>}

        {feedback && <FeedbackPanel fb={feedback} />}

        <div className="flex flex-wrap items-center gap-3 font-sans">
          {!feedback ? (
            <button type="button" onClick={() => void check()} disabled={given === null || busy} className="btn-primary" data-testid="review-check">
              {busy ? "Đang chấm…" : "Kiểm tra"}
            </button>
          ) : (
            <>
              <button type="button" onClick={next} className="btn-primary" data-testid="review-next">{idx + 1 >= items.length ? "Xem kết quả" : "Tiếp tục"}</button>
              {!feedback.correct && (
                <button type="button" onClick={() => void loadSimilar()} disabled={similarBusy} className="btn-ghost" data-testid="review-similar">
                  <Repeat className="h-4 w-4" aria-hidden /> {similarBusy ? "Đang tìm…" : "Luyện thêm câu tương tự"}
                </button>
              )}
            </>
          )}
        </div>
        {similarMsg && <p className="font-sans text-sm text-ink-muted" role="status" data-testid="review-similar-msg">{similarMsg}</p>}
      </article>
    </div>
  );
}

function FeedbackPanel({ fb }: { fb: AnswerFeedback }) {
  return (
    <section className={`flex flex-col gap-3 rounded-2xl border-l-[6px] p-4 ${fb.correct ? "border-l-emerald-600 bg-emerald-50/60" : "border-l-red-600 bg-red-50/60"}`} aria-live="polite" data-testid="review-feedback" data-correct={fb.correct}>
      <p className={`flex items-center gap-2 font-sans text-lg font-extrabold ${fb.correct ? "text-emerald-800" : "text-red-800"}`}>
        {fb.correct ? <CheckCircle2 className="h-6 w-6" aria-hidden /> : <XCircle className="h-6 w-6" aria-hidden />}
        {fb.correct ? "Đúng rồi!" : "Chưa đúng"}
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        <p>Câu trả lời của em: <strong className={fb.correct ? "text-success" : "text-error"}><MarkedText text={answerLabel(fb.options, fb.given)} /></strong></p>
        <p>Đáp án đúng: <strong className="text-success"><MarkedText text={correctLabel(fb.options, fb.answer)} /></strong></p>
      </div>
      {fb.explanationVi ? <p className="rounded-xl bg-white px-4 py-3">💡 <StructureText text={fb.explanationVi} /></p> : <p className="font-sans text-sm text-ink-muted">Câu này chưa có lời giải. Em hỏi thầy cô nhé.</p>}
      {fb.explanationDetail && <ExplanationDetailView detail={fb.explanationDetail} options={fb.options} />}
      <p className="flex items-start gap-2 font-sans text-sm font-semibold" data-testid="review-next-time">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#7A3409]" aria-hidden />
        <span>{scheduleLine(fb)}</span>
      </p>
    </section>
  );
}

function scheduleLine(fb: AnswerFeedback): string {
  if (fb.mode === "PRACTICE") return fb.correct ? "Câu luyện thêm – không tính vào điểm thi và lịch ôn." : "Câu luyện thêm làm sai đã được đưa vào Smart Review để em ôn lại.";
  if (fb.mastered && fb.advanced) return "Em đã ghi nhớ câu này! Câu sẽ không còn trong lịch ôn (làm sai lại sẽ được ôn tiếp).";
  if (fb.mastered) return "Câu này em đã ghi nhớ từ trước.";
  if (!fb.correct) return fb.reactivated ? "Câu đã ghi nhớ bị sai lại – lịch ôn được mở lại, em ôn lại sớm nhé." : "Câu này quay về mốc đầu và được ôn lại sớm.";
  const when = fb.nextReviewAt ? fmt.format(new Date(fb.nextReviewAt)) : "";
  if (fb.early) return `Ôn sớm – mốc ghi nhớ giữ nguyên. Lần ôn tiếp theo: ${when}.`;
  return `Lần ôn tiếp theo: ${when}.`;
}

function ListenBox({ questionId, audioUrl, hasTts }: { questionId: string; audioUrl: string | null; hasTts: boolean }) {
  const [msg, setMsg] = useState<string | null>(null);
  if (audioUrl) return <audio controls preload="none" src={audioUrl} className="w-full" aria-label="Bài nghe" />;
  if (!hasTts) return <p className="font-sans text-sm text-ink-muted">Bài nghe chưa có tệp âm thanh.</p>;
  async function play() {
    setMsg(null);
    try {
      const r = await apiFetch<{ ttsText: string | null }>(`/api/v1/review/listen?questionId=${encodeURIComponent(questionId)}`);
      if (!r.ttsText || typeof window === "undefined" || !("speechSynthesis" in window)) return setMsg("Máy này chưa đọc được bài nghe bằng giọng máy.");
      const u = new SpeechSynthesisUtterance(r.ttsText);
      u.lang = "en-US";
      u.rate = 0.9;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch (e) {
      setMsg(e instanceof ClientApiError ? e.message : "Chưa phát được bài nghe.");
    }
  }
  return (
    <div className="flex flex-wrap items-center gap-2 font-sans">
      <button type="button" onClick={() => void play()} className="btn-ghost"><Headphones className="h-4 w-4" aria-hidden /> Nghe (giọng máy)</button>
      {msg && <span className="text-sm text-ink-muted">{msg}</span>}
    </div>
  );
}
