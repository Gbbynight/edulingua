"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2, XCircle, AlertCircle, Mic, Square, Trash2, Send, Star, MessageSquareText, Loader2, BookOpenText,
  RotateCcw, ListChecks, Quote, Sparkles, Search,
} from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { RecorderError, startRecording, type RecorderHandle } from "@/lib/recorder";
import { countWords, encouragement, keywordsUsed, RUBRIC, type PublicItem, type RetellRubric, type StoryExerciseResult } from "@/lib/story-exercises";
import { Illustration } from "@/components/ui/Illustration";

type Ex = { comprehension: PublicItem[]; vocabulary: PublicItem[]; retell: { promptVi: string; guide: string[]; keywords: string[]; minWords: number } };
type Sec = { correct: number; total: number; unanswered: number };
type Attempt = {
  id: string; answers: Record<string, string | number>; results: StoryExerciseResult[]; score: number; maxScore: number;
  retellText: string | null; hasRetellAudio: boolean; teacherRating: number | null; teacherComment: string | null;
  teacherRubric: RetellRubric | null; rubricTotal: number | null; reviewerName: string | null; reviewedAt: string | null;
  createdAt: string; sections: { comprehension: Sec; vocabulary: Sec };
};
type Review = Record<string, { explanation: string; evidence: string | null; answer?: number; accepted?: string[] }>;
type Tab = "comprehension" | "vocabulary" | "retell";

const TABS: [Tab, string][] = [["comprehension", "Đọc hiểu"], ["vocabulary", "Từ vựng"], ["retell", "Kể lại"]];
const L = ["A", "B", "C", "D"];

/** Từ cần ôn của một câu từ vựng: đáp án điền từ, hoặc từ trong ngoặc kép ở đề. */
function targetWord(it: PublicItem, rv?: Review[string]) {
  if (it.kind === "GAP") return rv?.accepted?.[0] ?? null;
  return /“([^”]+)”/.exec(it.prompt)?.[1] ?? null;
}

export function StoryExercises({ slug, imageKey }: { slug: string; imageKey?: string | null }) {
  const [ex, setEx] = useState<Ex | null | undefined>(undefined);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reload, setReload] = useState(0);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [review, setReview] = useState<Review | null>(null);
  const [shown, setShown] = useState<Attempt | null>(null); // lượt đang xem kết quả
  const [tab, setTab] = useState<Tab>("comprehension");
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [retell, setRetell] = useState("");
  const [audio, setAudio] = useState<{ wav: Uint8Array; url: string; ms: number } | null>(null);
  const [rec, setRec] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [confirm, setConfirm] = useState(false);
  const handle = useRef<RecorderHandle | null>(null);
  const topRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let alive = true;
    apiFetch<{ exercises: Ex | null; attempts: Attempt[]; review: Review | null }>(`/api/v1/stories/${slug}/exercises`)
      .then((r) => {
        if (!alive) return;
        setLoadError(null);
        setEx(r.exercises);
        setAttempts(r.attempts);
        setReview(r.review);
        if (r.attempts.length) setShown(r.attempts[0]);
      })
      // Lỗi tải ≠ "truyện chưa có bài tập": báo rõ và cho thử lại (không ẩn phần bài tập)
      .catch((e: unknown) => {
        if (!alive) return;
        setLoadError(e instanceof Error ? e.message : "Không tải được bài tập.");
      });
    return () => {
      alive = false;
      handle.current?.cancel();
    };
  }, [slug, reload]);

  const items = useMemo(() => (ex ? [...ex.comprehension, ...ex.vocabulary] : []), [ex]);
  if (loadError && ex === undefined)
    return (
      <div role="alert" className="card flex flex-wrap items-center gap-3 border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" data-testid="exercises-load-error">
        <span>Chưa tải được bài tập: {loadError}</span>
        <button type="button" className="btn-ghost px-3 py-1.5 text-xs" onClick={() => setReload((n) => n + 1)}>Thử lại</button>
      </div>
    );
  if (ex === undefined) return <p className="text-sm text-ink-muted">Đang tải bài tập…</p>;
  if (ex === null) return null;

  const isAnswered = (id: string) => answers[id] !== undefined && String(answers[id]).trim() !== "";
  const answered = items.filter((i) => isAnswered(i.id)).length;
  const words = countWords(retell);
  const used = keywordsUsed(retell, ex.retell.keywords);
  const retellOk = words >= Math.min(15, ex.retell.minWords) || Boolean(audio);
  const unansweredList = (sec: "comprehension" | "vocabulary") => ex[sec].map((it, i) => (isAnswered(it.id) ? null : i + 1)).filter((x): x is number => x !== null);
  const totalSteps = items.length + 1;
  const doneSteps = answered + (retellOk ? 1 : 0);
  const resById = new Map((shown?.results ?? []).map((r) => [r.id, r]));
  const viewing = Boolean(shown);
  const enc = shown ? encouragement(shown.score, shown.maxScore) : null;
  const wrongVocab = shown && review ? ex.vocabulary.filter((it) => resById.get(it.id) && !resById.get(it.id)!.correct) : [];
  const feedback = attempts.find((a) => a.reviewedAt);

  async function toggleRec() {
    setErr(null);
    if (rec) {
      const h = handle.current;
      handle.current = null;
      setRec(false);
      if (!h) return;
      try {
        const r = await h.stop();
        setAudio({ wav: r.wav, url: r.url, ms: r.durationMs });
      } catch (e) {
        setErr(e instanceof RecorderError ? e.message : "Không ghi âm được.");
      }
      return;
    }
    try {
      handle.current = await startRecording(120_000, () => void toggleRec());
      setRec(true);
    } catch (e) {
      setErr(e instanceof RecorderError ? e.message : "Không bật được micro.");
    }
  }

  function trySubmit() {
    setErr(null);
    if (!retellOk) {
      setTab("retell");
      setErr(`Em hãy viết ít nhất khoảng ${Math.min(15, ex!.retell.minWords)} từ hoặc ghi âm phần kể lại trước khi nộp.`);
      return;
    }
    if (answered < items.length) setConfirm(true);
    else void submit();
  }

  async function submit() {
    setConfirm(false);
    setBusy(true);
    setErr(null);
    try {
      const form = new FormData();
      form.append("answers", JSON.stringify(answers));
      form.append("retellText", retell);
      if (audio) form.append("retellAudio", new Blob([audio.wav as BlobPart], { type: "audio/wav" }), "retell.wav");
      const r = await apiFetch<{ attempt: Attempt; review: Review }>(`/api/v1/stories/${slug}/exercises`, { method: "POST", body: form });
      setReview(r.review);
      setAttempts((a) => [r.attempt, ...a]);
      setShown(r.attempt);
      setTab("comprehension");
      setOnlyWrong(false);
      topRef.current?.scrollIntoView({ block: "start" });
    } catch (e) {
      setErr(e instanceof ClientApiError ? (e.details?.retell ?? e.message) : "Không nộp được bài.");
    } finally {
      setBusy(false);
    }
  }

  function again() {
    setShown(null);
    setOnlyWrong(false);
    setAnswers({});
    setRetell("");
    setAudio(null);
    setTab("comprehension");
    topRef.current?.scrollIntoView({ block: "start" });
  }

  function goFirstUnanswered() {
    setConfirm(false);
    setTab(unansweredList("comprehension").length ? "comprehension" : "vocabulary");
  }

  const showEvidence = (text: string) => window.dispatchEvent(new CustomEvent("edulingua:show-evidence", { detail: text }));
  const rereadStory = () => document.getElementById("story-text")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const renderItem = (it: PublicItem, n: number) => {
    const r = viewing ? resById.get(it.id) : undefined;
    const rv = viewing ? review?.[it.id] : undefined;
    const state: "correct" | "wrong" | "unanswered" | null = r ? (r.correct ? "correct" : r.given === null || r.given === "" ? "unanswered" : "wrong") : null;
    if (onlyWrong && state === "correct") return null;
    const given = viewing ? shown!.answers[it.id] : answers[it.id];
    const box = { correct: "border-emerald-300 bg-emerald-50/60", wrong: "border-red-300 bg-red-50/50", unanswered: "border-orange-300 bg-orange-50/60" } as const;
    return (
      <li key={it.id} data-state={state ?? "open"} className={`flex flex-col gap-2 rounded-2xl border-2 p-4 transition-colors motion-reduce:transition-none ${state ? box[state] : isAnswered(it.id) ? "border-teal-200 bg-white" : "border-slate-200 bg-white"}`} data-testid="ex-item">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold" lang="en">
            <span className="mr-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 font-mono text-xs text-ink-muted">{n}</span>
            {it.prompt}
            {it.hintVi && <span className="ml-1 text-xs font-normal text-ink-muted">({it.hintVi})</span>}
          </p>
          {state === "correct" && <span className="chip shrink-0 bg-emerald-100 text-emerald-800" data-testid="state-label"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Đúng</span>}
          {state === "wrong" && <span className="chip shrink-0 bg-red-100 text-red-700" data-testid="state-label"><XCircle className="h-3.5 w-3.5" aria-hidden /> Sai</span>}
          {state === "unanswered" && <span className="chip shrink-0 bg-orange-100 text-orange-800" data-testid="state-label"><AlertCircle className="h-3.5 w-3.5" aria-hidden /> Chưa trả lời</span>}
        </div>
        {it.kind === "MCQ" ? (
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2" role="radiogroup" aria-label={it.prompt}>
            {it.options!.map((o, i) => {
              const chosen = given === i;
              const isKey = viewing && rv?.answer === i;
              const cls = viewing
                ? isKey
                  ? "border-2 border-emerald-500 bg-emerald-100 font-bold text-emerald-900"
                  : chosen
                    ? "border-2 border-red-400 bg-red-100 font-semibold text-red-800"
                    : "border border-slate-200 bg-white/70 text-ink-muted"
                : chosen
                  ? "border-2 border-aurora-teal bg-teal-50 font-bold"
                  : "border border-slate-200 bg-slate-50 hover:border-aurora-teal";
              return (
                <button key={i} type="button" role="radio" aria-checked={chosen} disabled={viewing}
                  onClick={() => setAnswers((a) => ({ ...a, [it.id]: i }))}
                  className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition motion-reduce:transition-none ${!viewing ? "active:scale-[0.99]" : ""} ${cls}`}>
                  <span className={viewing && chosen && !isKey ? "line-through decoration-red-400/70" : ""}>{L[i]}. {o}</span>
                  {viewing && isKey && <span className="shrink-0 text-[11px] font-extrabold text-emerald-700" data-testid="key-badge">✓ Đáp án đúng{chosen ? " • Em chọn" : ""}</span>}
                  {viewing && chosen && !isKey && <span className="shrink-0 text-[11px] font-extrabold text-red-700" data-testid="chosen-badge">✗ Em chọn</span>}
                </button>
              );
            })}
          </div>
        ) : viewing ? (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className={`rounded-lg border-2 px-3 py-1.5 font-mono ${state === "correct" ? "border-emerald-500 bg-emerald-100 text-emerald-900" : state === "wrong" ? "border-red-400 bg-red-100 text-red-800 line-through" : "border-orange-300 bg-orange-100 text-orange-800"}`}>
              {given !== undefined && String(given).trim() ? String(given) : "(bỏ trống)"}
            </span>
            {state !== "correct" && rv?.accepted && <span className="rounded-lg border-2 border-emerald-500 bg-emerald-100 px-3 py-1.5 font-mono font-bold text-emerald-900" data-testid="key-badge">✓ {rv.accepted[0]}</span>}
          </div>
        ) : (
          <input value={(answers[it.id] as string) ?? ""} onChange={(e) => setAnswers((a) => ({ ...a, [it.id]: e.target.value }))}
            className="field max-w-xs font-mono" aria-label={`Điền từ: ${it.prompt}`} autoCapitalize="none" spellCheck={false} maxLength={60} />
        )}
        {viewing && rv && (
          <div className="flex flex-col gap-1.5 rounded-xl bg-white/80 p-3 text-xs">
            <p className="text-ink">{rv.explanation}</p>
            {rv.evidence && (
              <p className="flex flex-wrap items-start gap-1.5 text-ink-muted" data-testid="evidence">
                <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                <span className="italic" lang="en">{rv.evidence}</span>
                <button type="button" onClick={() => showEvidence(rv.evidence!)} className="font-bold text-aurora-blue hover:underline">Xem trong truyện</button>
              </p>
            )}
          </div>
        )}
      </li>
    );
  };

  const sectionCount = (sec: "comprehension" | "vocabulary") =>
    viewing ? `${shown!.sections[sec].correct}/${shown!.sections[sec].total}` : `${ex[sec].filter((i) => isAnswered(i.id)).length}/${ex[sec].length}`;
  const blank = shown ? shown.sections.comprehension.unanswered + shown.sections.vocabulary.unanswered : 0;

  return (
    <section ref={topRef} className="card flex scroll-mt-20 flex-col gap-4 p-4 sm:p-6" aria-labelledby="ex-title" data-testid="story-exercises">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="ex-title" className="flex items-center gap-2 font-headline text-xl font-extrabold"><ListChecks className="h-5 w-5 text-aurora-teal" aria-hidden /> Bài tập sau truyện</h2>
        {attempts.length > 0 && <span className="text-xs text-ink-muted" data-testid="ex-history">Đã làm {attempts.length} lần • gần nhất {attempts[0].score}/{attempts[0].maxScore}</span>}
      </div>

      {viewing && enc && (
        <div className="flex flex-col gap-4 overflow-hidden rounded-3xl border border-teal-100 bg-gradient-to-br from-teal-50 to-white p-4 sm:flex-row sm:items-center sm:p-5" data-testid="ex-result" role="status">
          {imageKey && <Illustration assetKey={imageKey} className="hidden h-28 w-28 shrink-0 rounded-2xl object-cover sm:block" />}
          <div className="flex flex-1 flex-col gap-2">
            <p className="font-headline text-xl font-extrabold text-teal-900" data-testid="encouragement">{enc.title}</p>
            <p className="text-sm text-ink">{enc.text}</p>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="rounded-xl bg-white px-3 py-1.5 font-bold shadow-sm" data-testid="score-comprehension">Đọc hiểu <span className="font-mono text-aurora-teal">{shown!.sections.comprehension.correct}/{shown!.sections.comprehension.total}</span></span>
              <span className="rounded-xl bg-white px-3 py-1.5 font-bold shadow-sm" data-testid="score-vocabulary">Từ vựng <span className="font-mono text-aurora-teal">{shown!.sections.vocabulary.correct}/{shown!.sections.vocabulary.total}</span></span>
              <span className="rounded-xl bg-white px-3 py-1.5 font-bold shadow-sm">Tổng <span className="font-mono">{shown!.score}/{shown!.maxScore}</span></span>
              {blank > 0 && <span className="rounded-xl bg-orange-50 px-3 py-1.5 font-bold text-orange-800">{blank} câu bỏ trống</span>}
            </div>
            <p className="text-xs text-ink-muted">Phần kể lại đã gửi cho giáo viên nhận xét theo 4 tiêu chí.</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {shown!.score < shown!.maxScore && (
                <button type="button" onClick={() => { setOnlyWrong((v) => !v); setTab(shown!.sections.comprehension.correct < shown!.sections.comprehension.total ? "comprehension" : "vocabulary"); }}
                  aria-pressed={onlyWrong} className="btn-ghost px-3 py-2 text-xs" data-testid="only-wrong">
                  <XCircle className="h-4 w-4" aria-hidden /> {onlyWrong ? "Xem tất cả câu" : "Xem lại câu sai"}
                </button>
              )}
              <button type="button" onClick={rereadStory} className="btn-ghost px-3 py-2 text-xs"><BookOpenText className="h-4 w-4" aria-hidden /> Đọc lại truyện</button>
              {wrongVocab.length > 0 && (
                <button type="button" onClick={() => { setTab("vocabulary"); setOnlyWrong(true); }} className="btn-ghost px-3 py-2 text-xs" data-testid="review-vocab"><Sparkles className="h-4 w-4" aria-hidden /> Ôn từ sai ({wrongVocab.length})</button>
              )}
              <button type="button" onClick={again} className="btn-primary px-3 py-2 text-xs" data-testid="ex-again"><RotateCcw className="h-4 w-4" aria-hidden /> Làm lại bài</button>
            </div>
          </div>
        </div>
      )}

      {feedback && (
        <div className="flex flex-col gap-2 rounded-2xl border border-violet-200 bg-violet-50 p-4 text-sm" data-testid="teacher-feedback">
          <p className="flex flex-wrap items-center gap-2 font-bold text-violet-900">
            <MessageSquareText className="h-4 w-4" aria-hidden /> Nhận xét của {feedback.reviewerName ?? "giáo viên"} về phần kể lại
            {feedback.rubricTotal !== null ? (
              <span className="rounded-full bg-white px-2 py-0.5 font-mono text-xs">{feedback.rubricTotal}/16 điểm</span>
            ) : (
              feedback.teacherRating && (
                <span className="flex" aria-label={`${feedback.teacherRating} trên 5 sao`}>
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`h-4 w-4 ${i <= feedback.teacherRating! ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} aria-hidden />)}
                </span>
              )
            )}
          </p>
          {feedback.teacherRubric && (
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2" data-testid="rubric-view">
              {RUBRIC.map((c) => (
                <li key={c.key} className="rounded-xl bg-white px-3 py-2 text-xs">
                  <span className="font-bold">{c.label}: {feedback.teacherRubric![c.key]}/4</span>
                  <span className="block text-ink-muted">{c.levels[feedback.teacherRubric![c.key] - 1]}</span>
                </li>
              ))}
            </ul>
          )}
          {feedback.teacherComment && <p className="whitespace-pre-line text-violet-950">{feedback.teacherComment}</p>}
        </div>
      )}

      {!viewing && (
        <div className="flex flex-col gap-1.5" data-testid="ex-progress">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-muted">
            <span>Đã hoàn thành <b className="text-ink">{answered}/{items.length}</b> câu • Kể lại: {retellOk ? <b className="text-emerald-700">xong</b> : "chưa xong"}</span>
            <span className="font-mono">{Math.round((doneSteps / totalSteps) * 100)}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuemin={0} aria-valuemax={totalSteps} aria-valuenow={doneSteps} aria-label="Tiến trình làm bài">
            <div className="h-full rounded-full bg-gradient-to-r from-aurora-teal to-emerald-400 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${(doneSteps / totalSteps) * 100}%` }} />
          </div>
        </div>
      )}

      <nav className="flex gap-1.5 overflow-x-auto" aria-label="Phần bài tập">
        {TABS.map(([k, label]) => (
          <button key={k} type="button" onClick={() => setTab(k)} aria-current={tab === k ? "step" : undefined}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold transition motion-reduce:transition-none ${tab === k ? "bg-aurora-teal text-white" : "bg-slate-100 text-ink-muted hover:bg-slate-200"}`}>
            {label}
            {k !== "retell" ? (
              <span className={`rounded-full px-1.5 font-mono text-[11px] ${tab === k ? "bg-white text-aurora-teal" : "bg-white"}`}>{sectionCount(k)}</span>
            ) : retellOk || viewing ? (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
            ) : null}
          </button>
        ))}
      </nav>

      {onlyWrong && <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-900">Đang hiện các câu sai hoặc bỏ trống kèm dẫn chứng trong truyện.</p>}
      {tab === "comprehension" && <ol className="flex flex-col gap-2.5">{ex.comprehension.map((it, i) => renderItem(it, i + 1))}</ol>}
      {tab === "vocabulary" && (
        <>
          <ol className="flex flex-col gap-2.5">{ex.vocabulary.map((it, i) => renderItem(it, i + 1))}</ol>
          {viewing && onlyWrong && wrongVocab.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 p-3 text-xs" data-testid="vocab-review-links">
              <span className="font-bold">Tra lại trong từ điển:</span>
              {wrongVocab.map((it) => {
                const w = targetWord(it, review?.[it.id]);
                return w ? (
                  <Link key={it.id} href={`/student/dictionary?q=${encodeURIComponent(w)}`} className="chip border border-blue-200 bg-blue-50 text-aurora-blue hover:underline" lang="en">
                    <Search className="h-3 w-3" aria-hidden /> {w}
                  </Link>
                ) : null;
              })}
            </div>
          )}
        </>
      )}
      {tab === "retell" && (
        <div className="flex flex-col gap-3">
          {viewing ? (
            <div className="flex flex-col gap-2 rounded-2xl border border-slate-200 p-4">
              <p className="text-xs font-bold text-ink-muted">Bài kể lại em đã nộp</p>
              <p className="whitespace-pre-line text-sm leading-relaxed" lang="en">{shown!.retellText ?? "(không viết – đã ghi âm)"}</p>
              {shown!.hasRetellAudio && <audio controls preload="none" src={`/api/v1/story-attempts/${shown!.id}/retell-audio`} className="h-9"><track kind="captions" /></audio>}
            </div>
          ) : (
            <>
              <p className="text-sm font-semibold">{ex.retell.promptVi}</p>
              <ul className="list-disc pl-5 text-sm text-ink-muted" lang="en">{ex.retell.guide.map((g) => <li key={g}>{g}</li>)}</ul>
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-bold text-ink-muted">Từ gợi ý:</span>
                {ex.retell.keywords.map((k) => (
                  <span key={k} className={`chip border transition-colors motion-reduce:transition-none ${used.includes(k) ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-white text-ink-muted"}`} lang="en">{used.includes(k) && "✓ "}{k}</span>
                ))}
              </div>
              <label className="flex flex-col gap-1 text-sm font-bold">
                Bài kể lại của em (viết bằng tiếng Anh)
                <textarea value={retell} onChange={(e) => setRetell(e.target.value)} rows={7} maxLength={4000} className="field font-normal leading-relaxed" lang="en" data-testid="retell-text" />
                <span className={`text-right font-mono text-xs ${words >= ex.retell.minWords ? "text-success" : "text-ink-muted"}`} data-testid="retell-words">{words}/{ex.retell.minWords} từ</span>
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => void toggleRec()} className={`btn-ghost px-3 py-2 text-sm ${rec ? "border-red-300 bg-red-50 text-red-600" : ""}`} data-testid="retell-record">
                  {rec ? <Square className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />} {rec ? "Dừng ghi âm" : audio ? "Ghi âm lại phần kể" : "Ghi âm kể lại (không bắt buộc)"}
                </button>
                {audio && !rec && (
                  <>
                    <audio src={audio.url} controls className="h-9" data-testid="retell-audio"><track kind="captions" /></audio>
                    <button type="button" onClick={() => setAudio(null)} className="rounded-lg p-2 text-error hover:bg-red-50" aria-label="Bỏ bản ghi kể lại"><Trash2 className="h-4 w-4" aria-hidden /></button>
                  </>
                )}
              </div>
              <p className="text-xs text-ink-muted">Phần kể lại do giáo viên đọc/nghe và nhận xét theo 4 tiêu chí – hệ thống không tự chấm điểm phần này.</p>
            </>
          )}
        </div>
      )}

      {err && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-error">{err}</p>}

      {!viewing && (
        <div className="sticky bottom-20 z-10 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-sm lg:bottom-3">
          <p className="text-xs text-ink-muted">Đã trả lời {answered}/{items.length} câu • kể lại: {words} từ{audio ? " + ghi âm" : ""}</p>
          <button type="button" onClick={trySubmit} disabled={busy || rec} className="btn-primary px-5 py-2.5 text-sm" data-testid="ex-submit">
            {busy ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />} Nộp bài
          </button>
        </div>
      )}

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-4" role="alertdialog" aria-modal="true" aria-labelledby="unans-title" data-testid="unanswered-dialog">
          <div className="flex w-full max-w-md flex-col gap-3 rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
            <h3 id="unans-title" className="flex items-center gap-2 font-headline text-lg font-extrabold text-orange-700"><AlertCircle className="h-5 w-5" aria-hidden /> Còn {items.length - answered} câu chưa trả lời</h3>
            <ul className="text-sm text-ink">
              {unansweredList("comprehension").length > 0 && <li>Đọc hiểu: câu {unansweredList("comprehension").join(", ")}</li>}
              {unansweredList("vocabulary").length > 0 && <li>Từ vựng: câu {unansweredList("vocabulary").join(", ")}</li>}
            </ul>
            <p className="text-xs text-ink-muted">Câu bỏ trống sẽ được tính là chưa trả lời (không có điểm).</p>
            <div className="flex flex-wrap justify-end gap-2">
              <button type="button" onClick={goFirstUnanswered} className="btn-primary px-4 py-2 text-sm" autoFocus>Làm tiếp</button>
              <button type="button" onClick={() => void submit()} className="btn-ghost px-4 py-2 text-sm" data-testid="submit-anyway">Vẫn nộp bài</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
