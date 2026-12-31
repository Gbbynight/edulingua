"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { PART_LABEL, type GrammarPart, textLang, type TestVerdict, VERDICT_TEXT, type LevelBest, type PublicQuestion, type QuestionResult } from "@/lib/grammar";

type Check = { correct: number; total: number; results: QuestionResult[]; verdict?: TestVerdict };
type LevelState = { answers: Record<string, string>; check: Check | null };
const EMPTY: LevelState = { answers: {}, check: null };

/** Bài tập của chuyên đề (parts = ba mức, có thể thêm bài kiểm tra) hoặc bài ôn tập cuối chặng (parts = ["review"]). Máy chủ chấm; đáp án và giải thích chỉ về máy sau khi nộp. */
export function GrammarQuiz({ grade, slug, questions, parts, best: saved }: { parts: GrammarPart[]; grade: number; slug: string; questions: PublicQuestion[]; best: LevelBest }) {
  const [level, setLevel] = useState<GrammarPart>(parts[0]);
  const [state, setState] = useState<Partial<Record<GrammarPart, LevelState>>>({});
  const [best, setBest] = useState(saved);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const router = useRouter();
  const top = useRef<HTMLDivElement>(null);
  const list = questions.filter((q) => q.level === level);
  const { answers, check } = state[level] ?? EMPTY;
  const answered = list.filter((q) => answers[q.id]?.trim()).length;
  const nextLevel = parts[parts.indexOf(level) + 1];

  const put = (l: GrammarPart, v: Partial<LevelState>) => setState((s) => ({ ...s, [l]: { ...(s[l] ?? EMPTY), ...v } }));
  const answer = (id: string, v: string) => { setConfirming(false); setState((s) => ({ ...s, [level]: { ...(s[level] ?? EMPTY), answers: { ...s[level]?.answers, [id]: v } } })); };
  const toTop = () => requestAnimationFrame(() => top.current?.focus());

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (answered > 0 && answered < list.length && !confirming) { setConfirming(true); return; }
    setConfirming(false);
    setBusy(true);
    setError(null);
    const l = level;
    try {
      const r = await apiFetch<Check>(`/api/v1/grammar/${grade}/${slug}`, { method: "POST", json: { level: l, answers } });
      put(l, { check: r });
      setBest((b) => (b[l] && b[l]!.correct / b[l]!.total >= r.correct / r.total ? b : { ...b, [l]: { correct: r.correct, total: r.total } }));
      toTop();
      router.refresh(); // để trang danh sách không hiện tiến độ cũ khi bấm quay lại
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Có lỗi xảy ra, vui lòng thử lại.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4" data-testid="grammar-quiz">
      {parts.length > 1 && <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn phần bài tập">
        {parts.map((l) => (
          <button key={l} type="button" disabled={busy} aria-pressed={l === level} onClick={() => { setLevel(l); setError(null); setConfirming(false); }} className={`min-h-11 rounded-2xl border-2 px-4 py-1.5 text-left text-sm font-bold ${l === level ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>
            {PART_LABEL[l]}{best[l] && <span className="font-semibold"> · tốt nhất {best[l]!.correct}/{best[l]!.total}</span>}
          </button>
        ))}
      </div>}
      <div ref={top} tabIndex={-1} className="outline-none" aria-live="polite">
        {check ? (
          <>
            <p className="font-headline text-lg font-bold" data-testid="grammar-score">{PART_LABEL[level]}: em đúng {check.correct}/{check.total} câu</p>
            {check.verdict && <p className="font-semibold" data-testid="grammar-verdict">{VERDICT_TEXT[check.verdict]}</p>}
          </>
        ) : (
          <p className="text-sm text-ink-muted">{level === "test" && `Bài kiểm tra ${list.length} câu, khoảng 18 phút, em nên làm sau khi xong ba mức. Đạt khi đúng từ 12 câu và mỗi mức đúng từ 3 câu. `}Làm xong, bấm Nộp bài để xem đáp án và giải thích.</p>
        )}
      </div>
      <form onSubmit={submit} className="flex flex-col gap-4">
        {list.map((q, n) => {
          const r = check?.results.find((x) => x.id === q.id);
          const given = answers[q.id] ?? "";
          return (
            <fieldset key={q.id} disabled={busy || Boolean(check)} className="card min-w-0 p-4 sm:p-5" data-testid="grammar-question" data-correct={r ? String(r.correct) : undefined}>
              <legend className="float-left mb-2 w-full font-semibold">Câu {n + 1}. {q.prompt}</legend>
              {q.options ? (
                <div className="clear-both flex flex-col gap-2">
                  {q.options.map((o) => {
                    const right = r?.answer === o.id, chosen = given === o.id;
                    return (
                      <label key={o.id} className={`flex min-h-11 items-start gap-3 rounded-2xl border-2 px-3 py-2.5 ${right ? "border-success bg-success-container" : r && chosen ? "border-error bg-error-container" : "border-slate-200"} ${r ? "" : "cursor-pointer hover:border-cham-2"}`}>
                        <input type="radio" name={q.id} value={o.id} checked={chosen} onChange={() => answer(q.id, o.id)} className="mt-0.5 h-5 w-5 shrink-0 accent-cham" />
                        <span className="min-w-0">
                          {o.id}. <span lang={textLang(o.text)}>{o.text}</span>
                          {r && <span className="block text-sm">{right ? `Đáp án đúng${chosen ? ", em chọn đúng" : ""}.` : `${chosen ? "Em chọn, chưa đúng. " : ""}${r.why?.[o.id] ?? ""}`}</span>}
                        </span>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <div className="clear-both">
                  <input type="text" className="field max-w-md" aria-label={`Câu trả lời câu ${n + 1}`} value={given} maxLength={300} lang="en" enterKeyHint="done" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }} onChange={(e) => answer(q.id, e.target.value)} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
                  {r && <p className="mt-2">{r.correct ? "Đúng." : given.trim() ? "Chưa đúng." : "Em chưa trả lời."} Đáp án: <strong lang="en" className="text-on-success-container">{r.answer}</strong></p>}
                </div>
              )}
              {r && <p className="mt-3 rounded-2xl bg-info-container px-3 py-2.5 text-on-info-container" data-testid="grammar-explain"><strong>Giải thích:</strong> {r.explain}{r.review && !r.correct && <> <Link href={`/student/grammar/${grade}/${r.review.slug}`} className="font-bold underline underline-offset-2">Xem lại: {r.review.title}</Link></>}</p>}
            </fieldset>
          );
        })}
        {confirming && <p role="alert" className="font-semibold">Em còn {list.length - answered} câu chưa làm. Làm tiếp, hoặc bấm Nộp luôn (câu bỏ trống tính là sai).</p>}
        {error && <p role="alert" className="font-semibold text-error">{error}</p>}
        <div className="flex flex-wrap items-center gap-3">
          {check ? (
            <>
              <button key="again" type="button" className="btn-ghost" onClick={() => { put(level, EMPTY); toTop(); }}>Làm lại</button>
              {nextLevel && <button key="next" type="button" className="btn-quest" onClick={() => { setLevel(nextLevel); toTop(); }}>{nextLevel === "test" ? "Làm bài kiểm tra" : `Sang mức ${PART_LABEL[nextLevel]}`}</button>}
            </>
          ) : (
            <>
              <button key="submit" type="submit" className="btn-quest" disabled={busy}>{busy ? "Đang chấm…" : confirming ? "Nộp luôn" : "Nộp bài"}</button>
              <span className="text-sm text-ink-muted tabular">Đã làm {answered}/{list.length} câu</span>
            </>
          )}
        </div>
      </form>
    </div>
  );
}
