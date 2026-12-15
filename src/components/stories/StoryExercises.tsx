"use client";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, XCircle, Mic, Square, Trash2, Send, Star, MessageSquareText, Loader2 } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { RecorderError, startRecording, type RecorderHandle } from "@/lib/recorder";
import { countWords, keywordsUsed, type PublicItem, type StoryExerciseResult } from "@/lib/story-exercises";

type Ex = { comprehension: PublicItem[]; vocabulary: PublicItem[]; retell: { promptVi: string; guide: string[]; keywords: string[]; minWords: number } };
type Attempt = {
  id: string; answers: Record<string, string | number>; results: StoryExerciseResult[]; score: number; maxScore: number;
  retellText: string | null; hasRetellAudio: boolean; teacherRating: number | null; teacherComment: string | null;
  reviewerName: string | null; reviewedAt: string | null; createdAt: string;
};
const TABS = [["comprehension", "Đọc hiểu"], ["vocabulary", "Từ vựng"], ["retell", "Kể lại"]] as const;
const L = ["A", "B", "C", "D"];

export function StoryExercises({ slug }: { slug: string }) {
  const [ex, setEx] = useState<Ex | null | undefined>(undefined);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [tab, setTab] = useState<(typeof TABS)[number][0]>("comprehension");
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [retell, setRetell] = useState("");
  const [audio, setAudio] = useState<{ wav: Uint8Array; url: string; ms: number } | null>(null);
  const [rec, setRec] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [result, setResult] = useState<{ attempt: Attempt; explanations: Record<string, string> } | null>(null);
  const handle = useRef<RecorderHandle | null>(null);

  useEffect(() => {
    let alive = true;
    apiFetch<{ exercises: Ex | null; attempts: Attempt[] }>(`/api/v1/stories/${slug}/exercises`)
      .then((r) => {
        if (!alive) return;
        setEx(r.exercises);
        setAttempts(r.attempts);
      })
      .catch(() => alive && setEx(null));
    return () => {
      alive = false;
      handle.current?.cancel();
    };
  }, [slug]);

  if (ex === undefined) return <p className="text-sm text-ink-muted">Đang tải bài tập…</p>;
  if (ex === null) return null;

  const items = [...ex.comprehension, ...ex.vocabulary];
  const answered = items.filter((i) => answers[i.id] !== undefined && answers[i.id] !== "").length;
  const words = countWords(retell);
  const used = keywordsUsed(retell, ex.retell.keywords);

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

  async function submit() {
    setBusy(true);
    setErr(null);
    try {
      const form = new FormData();
      form.append("answers", JSON.stringify(answers));
      form.append("retellText", retell);
      if (audio) form.append("retellAudio", new Blob([audio.wav as BlobPart], { type: "audio/wav" }), "retell.wav");
      const r = await apiFetch<{ attempt: Attempt; explanations: Record<string, string> }>(`/api/v1/stories/${slug}/exercises`, { method: "POST", body: form });
      setResult(r);
      setAttempts((a) => [r.attempt, ...a]);
      setTab("comprehension");
    } catch (e) {
      setErr(e instanceof ClientApiError ? (e.details?.retell ?? e.message) : "Không nộp được bài.");
    } finally {
      setBusy(false);
    }
  }

  function again() {
    setResult(null);
    setAnswers({});
    setRetell("");
    setAudio(null);
  }

  const resById = new Map((result?.attempt.results ?? []).map((r) => [r.id, r]));
  const feedback = attempts.find((a) => a.reviewedAt);

  const renderItem = (it: PublicItem, n: number) => {
    const r = resById.get(it.id);
    return (
      <li key={it.id} className={`flex flex-col gap-2 rounded-2xl border p-4 ${r ? (r.correct ? "border-emerald-200 bg-emerald-50/40" : "border-red-200 bg-red-50/40") : "border-slate-200 bg-white"}`} data-testid="ex-item">
        <p className="font-semibold" lang="en">
          <span className="mr-1 font-mono text-xs text-ink-muted">{n}.</span> {it.prompt}
          {it.hintVi && <span className="ml-1 text-xs font-normal text-ink-muted">({it.hintVi})</span>}
        </p>
        {it.kind === "MCQ" ? (
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2" role="radiogroup" aria-label={it.prompt}>
            {it.options!.map((o, i) => (
              <button key={i} type="button" role="radio" aria-checked={answers[it.id] === i} disabled={Boolean(result)}
                onClick={() => setAnswers((a) => ({ ...a, [it.id]: i }))}
                className={`rounded-xl px-3 py-2 text-left text-sm ${answers[it.id] === i ? "border-2 border-aurora-teal bg-teal-50 font-bold" : "border border-slate-200 bg-slate-50 hover:border-aurora-teal"}`}>
                {L[i]}. {o}
              </button>
            ))}
          </div>
        ) : (
          <input value={(answers[it.id] as string) ?? ""} onChange={(e) => setAnswers((a) => ({ ...a, [it.id]: e.target.value }))} disabled={Boolean(result)}
            className="field h-10 max-w-xs font-mono text-sm" aria-label={`Điền từ: ${it.prompt}`} autoCapitalize="none" spellCheck={false} maxLength={60} />
        )}
        {r && (
          <p className={`flex items-start gap-1.5 text-xs ${r.correct ? "text-emerald-700" : "text-red-700"}`}>
            {r.correct ? <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden /> : <XCircle className="h-4 w-4 shrink-0" aria-hidden />}
            <span>{r.correct ? "Đúng." : `Đáp án: ${r.expected.replace(/[.!?]$/, "")}.`} {result?.explanations[it.id]}</span>
          </p>
        )}
      </li>
    );
  };

  return (
    <section className="card flex flex-col gap-4 p-5" aria-labelledby="ex-title" data-testid="story-exercises">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="ex-title" className="font-headline text-xl font-extrabold">Bài tập sau truyện</h2>
        {attempts.length > 0 && <span className="text-xs text-ink-muted" data-testid="ex-history">Đã làm {attempts.length} lần • gần nhất {attempts[0].score}/{attempts[0].maxScore}</span>}
      </div>

      {feedback && (
        <div className="flex flex-col gap-1 rounded-2xl border border-violet-200 bg-violet-50 p-3 text-sm" data-testid="teacher-feedback">
          <p className="flex items-center gap-2 font-bold text-violet-900">
            <MessageSquareText className="h-4 w-4" aria-hidden /> Nhận xét của {feedback.reviewerName ?? "giáo viên"}
            <span className="flex" aria-label={`${feedback.teacherRating} trên 5 sao`}>
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`h-4 w-4 ${i <= (feedback.teacherRating ?? 0) ? "fill-amber-400 text-amber-400" : "text-slate-300"}`} aria-hidden />)}
            </span>
          </p>
          {feedback.teacherComment && <p className="whitespace-pre-line text-violet-900">{feedback.teacherComment}</p>}
        </div>
      )}

      <nav className="flex gap-1.5" aria-label="Phần bài tập">
        {TABS.map(([k, label]) => (
          <button key={k} type="button" onClick={() => setTab(k)} aria-current={tab === k ? "step" : undefined}
            className={`rounded-full px-4 py-1.5 text-sm font-bold ${tab === k ? "bg-aurora-teal text-white" : "bg-slate-100 text-ink-muted hover:bg-slate-200"}`}>
            {label}
          </button>
        ))}
      </nav>

      {tab === "comprehension" && <ol className="flex flex-col gap-2">{ex.comprehension.map((it, i) => renderItem(it, i + 1))}</ol>}
      {tab === "vocabulary" && <ol className="flex flex-col gap-2">{ex.vocabulary.map((it, i) => renderItem(it, i + 1))}</ol>}
      {tab === "retell" && (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold">{ex.retell.promptVi}</p>
          <ul className="list-disc pl-5 text-sm text-ink-muted" lang="en">{ex.retell.guide.map((g) => <li key={g}>{g}</li>)}</ul>
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-bold text-ink-muted">Từ gợi ý:</span>
            {ex.retell.keywords.map((k) => (
              <span key={k} className={`chip border ${used.includes(k) ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-white text-ink-muted"}`} lang="en">{k}</span>
            ))}
          </div>
          <label className="flex flex-col gap-1 text-sm font-bold">
            Bài kể lại của em (viết bằng tiếng Anh)
            <textarea value={retell} onChange={(e) => setRetell(e.target.value)} disabled={Boolean(result)} rows={7} maxLength={4000} className="field font-normal leading-relaxed" lang="en" data-testid="retell-text" />
            <span className={`text-right font-mono text-xs ${words >= ex.retell.minWords ? "text-success" : "text-ink-muted"}`} data-testid="retell-words">{words}/{ex.retell.minWords} từ</span>
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => void toggleRec()} disabled={Boolean(result)} className={`btn-ghost px-3 py-2 text-sm ${rec ? "border-red-300 bg-red-50 text-red-600" : ""}`} data-testid="retell-record">
              {rec ? <Square className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />} {rec ? "Dừng ghi âm" : audio ? "Ghi âm lại phần kể" : "Ghi âm kể lại (không bắt buộc)"}
            </button>
            {audio && !rec && (
              <>
                <audio src={audio.url} controls className="h-9" data-testid="retell-audio"><track kind="captions" /></audio>
                {!result && <button type="button" onClick={() => setAudio(null)} className="rounded-lg p-2 text-error hover:bg-red-50" aria-label="Bỏ bản ghi kể lại"><Trash2 className="h-4 w-4" aria-hidden /></button>}
              </>
            )}
          </div>
          <p className="text-xs text-ink-muted">Phần kể lại do giáo viên đọc/nghe và nhận xét – hệ thống không tự chấm điểm phần này.</p>
        </div>
      )}

      {err && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm text-error">{err}</p>}

      {result ? (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-teal-50 p-4" data-testid="ex-result" role="status">
          <p className="font-headline text-2xl font-extrabold text-aurora-teal">{result.attempt.score}/{result.attempt.maxScore}</p>
          <p className="flex-1 text-sm">câu đọc hiểu & từ vựng đúng. Bài kể lại đã gửi cho giáo viên nhận xét.</p>
          <button type="button" onClick={again} className="btn-ghost px-4 py-2 text-sm">Làm lại</button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-ink-muted">Đã trả lời {answered}/{items.length} câu • kể lại: {words} từ{audio ? " + ghi âm" : ""}</p>
          <button type="button" onClick={() => void submit()} disabled={busy || rec} className="btn-primary px-5 py-2.5 text-sm" data-testid="ex-submit">
            {busy ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />} Nộp bài
          </button>
        </div>
      )}
    </section>
  );
}
