"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { markedParts, wordAudio, type LessonQuestionResult, type LessonScore, type PublicLessonQuestion } from "@/lib/pronunciation-lessons";
import { ClipButton } from "./ClipButton";
import { IpaText } from "./IpaText";

type Check = LessonScore & { results: LessonQuestionResult[] };
const PROMPT = { sound: "Chọn từ có phần gạch chân phát âm khác ba từ còn lại.", stress: "Chọn từ có trọng âm khác ba từ còn lại." };

/** Bài tập cuối bài. Máy chủ chấm; đáp án, phiên âm và giải thích chỉ về máy sau khi nộp. */
export function LessonQuiz({ slug, questions }: { slug: string; questions: PublicLessonQuestion[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [check, setCheck] = useState<Check | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const top = useRef<HTMLDivElement>(null);
  const answered = Object.keys(answers).length;
  const toTop = () => requestAnimationFrame(() => top.current?.focus());

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (answered > 0 && answered < questions.length && !confirming) { setConfirming(true); return; }
    setConfirming(false);
    setBusy(true);
    setError(null);
    try {
      setCheck(await apiFetch<Check>(`/api/v1/pronunciation/${slug}`, { method: "POST", json: { answers } }));
      toTop();
      router.refresh(); // để danh sách bài hiện kết quả mới khi bấm quay lại
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4" data-testid="lesson-quiz">
      <div ref={top} tabIndex={-1} className="outline-none" aria-live="polite">
        {check ? <p className="font-headline text-lg font-bold" data-testid="lesson-score">Em đúng {check.correct}/{check.total} câu</p> : <p className="text-sm text-ink-muted">Làm xong, bấm Nộp bài để xem đáp án, nghe từ và đọc giải thích.</p>}
      </div>
      {questions.map((q, n) => {
        const r = check?.results.find((x) => x.id === q.id);
        return (
          <fieldset key={q.id} disabled={busy} className="card min-w-0 p-4" data-testid="lesson-question" data-correct={r ? String(r.correct) : undefined}>
            <legend className="float-left mb-2 w-full font-semibold">Câu {n + 1}. {PROMPT[q.kind]}</legend>
            <div className="clear-both grid grid-cols-1 gap-2 sm:grid-cols-2">
              {q.options.map((o, i) => {
                const right = r?.answer === i, chosen = (r ? r.given : answers[q.id]) === i;
                const [a, b, c] = markedParts(o);
                return (
                  <div key={o.word} className={`flex min-h-12 items-center gap-2 rounded-2xl border-2 px-3 ${right ? "border-success bg-success-container" : r && chosen ? "border-error bg-error-container" : "border-slate-200"}`}>
                    <label className={`flex min-h-11 min-w-0 flex-1 items-center gap-3 ${r ? "" : "cursor-pointer"}`}>
                      <input type="radio" name={q.id} checked={chosen} disabled={Boolean(check)} onChange={() => { setConfirming(false); setAnswers((v) => ({ ...v, [q.id]: i })); }} className="h-5 w-5 shrink-0 accent-cham" />
                      <span className="min-w-0">{"ABCD"[i]}. <span lang="en" className="text-base font-semibold">{a}<u className="underline decoration-2 underline-offset-4">{b}</u>{c}</span>
                        {r && <span className="ipa ml-2 text-sm">/{r.ipa[i]}/</span>}
                        {r && (right || chosen) && <span className="block text-xs font-semibold">{right ? (chosen ? "Đáp án đúng, em chọn đúng" : "Đáp án đúng") : "Em chọn, chưa đúng"}</span>}
                      </span>
                    </label>
                    {r && <ClipButton src={wordAudio(o.word)} text={o.word} className="my-1" />}
                  </div>
                );
              })}
            </div>
            {r && <p className="mt-3 rounded-2xl bg-info-container px-3 py-2.5 text-on-info-container" data-testid="lesson-explain"><strong>Giải thích:</strong> {r.given === null && "Em chưa trả lời. "}<IpaText>{r.explain}</IpaText></p>}
          </fieldset>
        );
      })}
      {confirming && <p role="alert" className="font-semibold">Em còn {questions.length - answered} câu chưa làm. Làm tiếp, hoặc bấm Nộp luôn (câu bỏ trống tính là sai).</p>}
      {error && <p role="alert" className="font-semibold text-error">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        {check ? (
          <button key="again" type="button" className="btn-ghost" onClick={() => { setCheck(null); setAnswers({}); toTop(); }}>Làm lại</button>
        ) : (
          <>
            <button key="submit" type="submit" className="btn-quest" disabled={busy}>{busy ? "Đang chấm…" : confirming ? "Nộp luôn" : "Nộp bài"}</button>
            <span className="text-sm text-ink-muted tabular">Đã làm {answered}/{questions.length} câu</span>
          </>
        )}
      </div>
    </form>
  );
}
