"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Check, ChevronDown, Headphones, X } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { answerLabel, correctLabel } from "@/lib/exam-labels";
import { LISTEN_PLAYS } from "@/lib/listening";
import { PromptText } from "@/components/ui/MarkedText";
import type { ListeningCheck, ListeningResult, ListeningView } from "@/server/services/listening.service";
import type { ClipPlayer } from "./useClipPlayer";

type Props = { view: ListeningView; player: ClipPlayer; onChecked: (s: Submitted) => void; summary: (c: ListeningCheck) => React.ReactNode; actions: (c: ListeningCheck) => React.ReactNode };

type Given = Record<string, string | number>;
/** Lần nộp gần nhất trong buổi học, để xem lại đáp án ở bước 2. */
export type Submitted = { check: ListeningCheck; given: Given };
const empty = (v: string | number | undefined) => v === undefined || (typeof v === "string" && !v.trim());

function Graded({ q, r, given }: { q: ListeningView["questions"][number]; r: ListeningResult; given: string | number | undefined }) {
  return (
    <div className="flex flex-col gap-2">
      <p className={`flex items-start gap-2 rounded-xl px-3 py-2 ${r.correct ? "bg-success-container text-on-success-container" : "bg-error-container text-on-error-container"}`}>
        {r.correct ? <Check className="mt-0.5 h-5 w-5 shrink-0" aria-label="Đúng" /> : <X className="mt-0.5 h-5 w-5 shrink-0" aria-label="Chưa đúng" />}
        <span>{!r.correct && <>{empty(given) ? "Bỏ trống" : <s lang="en">{answerLabel(q.options, given)}</s>} → </>}<strong lang="en">{correctLabel(q.options, r.answer)}</strong></span>
      </p>
      {r.why && <p className="text-sm">{r.why}</p>}
      {r.translationVi && <p className="text-sm text-ink-muted">{r.translationVi}</p>}
    </div>
  );
}

export function AnswerReview({ view, last }: { view: ListeningView; last: Submitted }) {
  return (
    <details className="group card px-4" data-testid="answer-review">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-bold text-ngoc-dam [&::-webkit-details-marker]:hidden">Xem lại đáp án ({last.check.correct}/{last.check.total})<ChevronDown className="h-5 w-5 group-open:rotate-180" aria-hidden /></summary>
      <ol className="flex flex-col gap-4 pb-4">
        {view.questions.map((q, n) => {
          const r = last.check.results.find((x) => x.questionId === q.id);
          return r && <li key={q.id} className="flex flex-col gap-2"><p className="whitespace-pre-line font-semibold"><span className="text-aurora-blue">Câu {n + 1}.</span> <span lang="en"><PromptText text={q.prompt} /></span></p><Graded q={q} r={r} given={last.given[q.id]} /></li>;
        })}
      </ol>
    </details>
  );
}

/** Nghe tối đa hai lần rồi trả lời như thi thật; dùng ở bước 1 và lần nghe lại. Máy chủ chấm. */
export function ListeningTest({ view, player, onChecked, summary, actions }: Props) {
  const [answers, setAnswers] = useState<Given>({});
  const [plays, setPlays] = useState(0);
  const [resumeAt, setResumeAt] = useState(0);
  const [check, setCheck] = useState<ListeningCheck | null>(null);
  const [given, setGiven] = useState<Given>({});
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const score = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const left = view.questions.filter((q) => empty(answers[q.id])).length;
  const playing = player.playing === "test";

  function listen() {
    player.play("test", {
      start: resumeAt,
      onStop: (done, at) => {
        if (done) setPlays((p) => p + 1);
        setResumeAt(done ? 0 : at);
      },
    });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || check) return;
    if (left > 0 && left < view.questions.length && !confirming) { setConfirming(true); return; }
    setConfirming(false);
    setBusy(true);
    setError(null);
    try {
      const sent = Object.fromEntries(Object.entries(answers).filter(([, v]) => !empty(v)));
      const r = await apiFetch<ListeningCheck>(`/api/v1/listening/${encodeURIComponent(view.id)}`, { method: "POST", json: { answers: sent } });
      player.stop();
      setGiven(sent);
      setCheck(r);
      onChecked({ check: r, given: sent });
      requestAnimationFrame(() => { score.current?.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); });
      router.refresh();
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4" data-testid="listening-test">
      <div ref={score} tabIndex={-1} className="outline-none" aria-live="polite">
        {check ? (
          <div className="card flex flex-col gap-1 p-4" data-testid="listening-score">
            <p className="font-headline text-xl font-bold">Em đúng {check.correct}/{check.total} câu.</p>
            {summary(check)}
          </div>
        ) : (
          <div className="card flex flex-col gap-3 p-4">
            <p>{view.instructions}</p>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="btn-quest" onClick={listen} disabled={playing || plays >= LISTEN_PLAYS}>
                <Headphones className="h-5 w-5" aria-hidden /> {playing ? "Đang phát…" : plays >= LISTEN_PLAYS ? "Đã nghe đủ hai lần" : resumeAt > 0 ? "Nghe tiếp" : plays === 0 ? "Nghe lần 1" : "Nghe lần 2"}
              </button>
              <span className="text-sm text-ink-muted">Đọc câu hỏi trước rồi hãy bấm nghe.</span>
            </div>
          </div>
        )}
      </div>
      {view.passage && <p className="whitespace-pre-line rounded-2xl bg-white p-4" lang="en">{view.passage}</p>}
      <ol className="flex flex-col gap-3">
        {view.questions.map((q, n) => {
          const r = check?.results.find((x) => x.questionId === q.id);
          return (
            <li key={q.id} className="card flex flex-col gap-3 p-4" data-testid="listening-question" data-correct={r ? String(r.correct) : undefined}>
              <p id={`q-${q.id}`} className="whitespace-pre-line font-semibold"><span className="text-aurora-blue">Câu {n + 1}.</span> <span lang="en"><PromptText text={q.prompt} /></span></p>
              {r ? (
                <Graded q={q} r={r} given={given[q.id]} />
              ) : q.options ? (
                <div role="radiogroup" aria-labelledby={`q-${q.id}`} className="grid grid-cols-1 gap-2 sm:grid-cols-2" lang="en">
                  {q.options.map((o, i) => (
                    <label key={i} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cham-2 ${answers[q.id] === i ? "border-cham bg-nen font-semibold" : "border-slate-300 bg-white hover:border-cham-2"}`}>
                      <input type="radio" name={`q-${q.id}`} className="h-5 w-5 shrink-0 accent-[var(--color-cham)]" checked={answers[q.id] === i} disabled={busy} onChange={() => { setConfirming(false); setAnswers((a) => ({ ...a, [q.id]: i })); }} />
                      {answerLabel(q.options, i)}
                    </label>
                  ))}
                </div>
              ) : (
                <input type="text" className="field" lang="en" aria-labelledby={`q-${q.id}`} value={answers[q.id] ?? ""} maxLength={200} disabled={busy} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
                  onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault(); }}
                  onChange={(e) => { setConfirming(false); setAnswers((a) => ({ ...a, [q.id]: e.target.value })); }} />
              )}
            </li>
          );
        })}
      </ol>
      {confirming && <p role="alert" className="font-semibold">Em còn {left} câu chưa trả lời. Làm tiếp, hoặc bấm Nộp luôn (câu bỏ trống tính là sai).</p>}
      {error && <p role="alert" className="font-semibold text-error">{error}</p>}
      <div className="flex flex-wrap gap-3">
        {check ? actions(check) : <button type="submit" className="btn-quest" disabled={busy}>{busy ? "Đang chấm…" : confirming ? "Nộp luôn" : "Nộp bài"}</button>}
      </div>
    </form>
  );
}
