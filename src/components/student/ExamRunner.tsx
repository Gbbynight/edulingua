"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Timer, ChevronLeft, ChevronRight, Send, CloudCheck, CloudOff, Loader2, X, BookOpenText } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { draftDelete, draftGet, draftSet } from "@/lib/offline-store";
import { MarkedText, PromptText } from "@/components/ui/MarkedText";
import { ListeningPlayer } from "./ListeningPlayer";
import { EXAM_PARTS } from "@/lib/curriculum";
import { wordCount } from "@/lib/grading";

export type RunnerQuestion = {
  id: string;
  position: number;
  section: string;
  skill: string;
  type: "MCQ" | "TEXT" | "ESSAY";
  prompt: string;
  options: string[] | null;
  points: number;
  groupId: string | null;
};
export type RunnerGroup = {
  id: string;
  part: string;
  title: string;
  instructions: string;
  passage: string | null;
  audioUrl: string | null;
  hasTranscript: boolean;
  maxPlays: number;
  playsUsed: number;
};
type Answers = Record<string, string | number | null>;
type Props = {
  attemptId: string;
  setCode: string;
  setTitle: string;
  /** Bộ đề đang ở trạng thái Thử nghiệm (giáo viên còn rà soát). */
  trial: boolean;
  groups: RunnerGroup[];
  questions: RunnerQuestion[];
  initialAnswers: Answers;
  deadlineAt: string;
  serverNow: string;
};
type SaveState = { kind: "idle" | "saving" | "saved" | "offline" | "error"; at?: Date; message?: string };

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const AUTOSAVE_MS = 1200;
const isAnswered = (v: Answers[string] | undefined) => v !== undefined && v !== null && String(v).trim() !== "";

function fmtClock(sec: number) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${h ? `${h}:` : ""}${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function ExamRunner({ attemptId, setCode, setTitle, trial, groups, questions, initialAnswers, deadlineAt, serverNow }: Props) {
  const router = useRouter();
  const draftKey = `attempt:${attemptId}`;
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [current, setCurrent] = useState(0); // chỉ số nhóm câu hỏi
  const [save, setSave] = useState<SaveState>({ kind: "idle" });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [offset] = useState(() => new Date(serverNow).getTime() - Date.now());
  const deadline = useMemo(() => new Date(deadlineAt).getTime(), [deadlineAt]);
  const [left, setLeft] = useState(() => Math.max(0, Math.floor((deadline - (Date.now() + offset)) / 1000)));
  const pending = useRef<Answers>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const submittedRef = useRef(false);

  // Đề cũ không có nhóm → gom toàn bộ câu vào 1 nhóm
  const allGroups: RunnerGroup[] = useMemo(
    () =>
      groups.length
        ? groups
        : [{ id: "_all", part: "LANGUAGE", title: setTitle, instructions: "", passage: null, audioUrl: null, hasTranscript: false, maxPlays: 0, playsUsed: 0 }],
    [groups, setTitle],
  );
  const groupOf = useCallback((q: RunnerQuestion) => (groups.length ? (q.groupId ?? groups[0].id) : "_all"), [groups]);
  const byGroup = useMemo(() => {
    const m = new Map<string, RunnerQuestion[]>();
    for (const g of allGroups) m.set(g.id, []);
    for (const q of questions) m.get(groupOf(q))?.push(q);
    return m;
  }, [allGroups, groupOf, questions]);
  const numberOf = useMemo(() => new Map(questions.map((q, i) => [q.id, i + 1])), [questions]);

  // Khôi phục bản nháp trên máy (nếu mất mạng trước khi kịp lưu lên server)
  useEffect(() => {
    draftGet<{ answers: Answers }>(draftKey).then((d) => {
      if (!d) return;
      const unsynced: Answers = {};
      for (const [k, v] of Object.entries(d.answers)) if (initialAnswers[k] !== v) unsynced[k] = v;
      if (Object.keys(unsynced).length) {
        setAnswers((a) => ({ ...a, ...unsynced }));
        pending.current = { ...pending.current, ...unsynced };
        setSave({ kind: "offline", message: "Đã khôi phục bài làm lưu trên máy, đang đồng bộ…" });
      }
    });
  }, [draftKey, initialAnswers]);

  const flush = useCallback(async () => {
    const batch = pending.current;
    if (!Object.keys(batch).length || submittedRef.current) return;
    pending.current = {};
    setSave({ kind: "saving" });
    try {
      await apiFetch(`/api/v1/attempts/${attemptId}`, { method: "PATCH", json: { answers: batch } });
      setSave({ kind: "saved", at: new Date() });
    } catch (err) {
      pending.current = { ...batch, ...pending.current };
      if (err instanceof ClientApiError && err.code === "NETWORK") {
        setSave({ kind: "offline", message: "Mất mạng – bài đã lưu trên máy, sẽ tự đồng bộ khi có mạng." });
      } else if (err instanceof ClientApiError && (err.code === "TIME_UP" || err.code === "ALREADY_SUBMITTED")) {
        submittedRef.current = true;
        router.replace(`/student/hsg/result/${attemptId}`);
      } else {
        setSave({ kind: "error", message: err instanceof ClientApiError ? err.message : "Chưa lưu được, đang thử lại." });
      }
    }
  }, [attemptId, router]);

  useEffect(() => {
    const retry = () => flush();
    window.addEventListener("online", retry);
    const id = setInterval(() => Object.keys(pending.current).length && navigator.onLine && flush(), 10_000);
    return () => {
      window.removeEventListener("online", retry);
      clearInterval(id);
    };
  }, [flush]);

  function answer(qid: string, value: string | number | null, delay = AUTOSAVE_MS) {
    setAnswers((a) => {
      const next = { ...a, [qid]: value };
      draftSet(draftKey, { answers: next, updatedAt: Date.now() });
      return next;
    });
    pending.current[qid] = value;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, delay);
  }

  const submit = useCallback(
    async (auto = false) => {
      if (submittedRef.current) return;
      setSubmitting(true);
      setSubmitError(null);
      try {
        await apiFetch(`/api/v1/attempts/${attemptId}/submit`, { method: "POST", json: { answers } });
        submittedRef.current = true;
        await draftDelete(draftKey);
        router.replace(`/student/hsg/result/${attemptId}${auto ? "?auto=1" : ""}`);
      } catch (err) {
        setSubmitError(
          err instanceof ClientApiError && err.code === "NETWORK"
            ? "Mất mạng – chưa nộp được. Bài làm vẫn được lưu trên máy, hãy kết nối mạng rồi bấm Nộp lại."
            : err instanceof ClientApiError
              ? err.message
              : "Không nộp được bài, vui lòng thử lại.",
        );
        setSubmitting(false);
        if (auto) setConfirmOpen(true);
      }
    },
    [answers, attemptId, draftKey, router],
  );

  useEffect(() => {
    const id = setInterval(() => {
      const l = Math.max(0, Math.floor((deadline - (Date.now() + offset)) / 1000));
      setLeft(l);
      if (l === 0) {
        clearInterval(id);
        submit(true);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [deadline, offset, submit]);

  const group = allGroups[current];
  const groupQuestions = byGroup.get(group.id) ?? [];
  const answered = questions.filter((x) => isAnswered(answers[x.id])).length;
  const unanswered = questions.length - answered;
  const low = left <= 300;
  const partsPresent = EXAM_PARTS.filter((p) => allGroups.some((g) => g.part === p.key));

  function goTo(index: number) {
    setCurrent(index);
    window.scrollTo({ top: 0 });
  }

  function goToQuestion(q: RunnerQuestion) {
    const gi = allGroups.findIndex((g) => g.id === groupOf(q));
    if (gi >= 0) setCurrent(gi);
    requestAnimationFrame(() => document.getElementById(`q-${q.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-aurora-navy text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="min-w-0">
            <span className="block text-xs font-bold uppercase tracking-wide text-lua">Phòng thi • {setCode}</span>
            <h1 className="truncate font-headline text-sm font-extrabold sm:text-base">{setTitle}</h1>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-sm font-bold tabular ${low ? "border-rose-300 bg-rose-500/20 text-rose-200" : "border-white/15 bg-white/10 text-amber-300"}`}
              role="timer"
              aria-label={`Thời gian còn lại ${fmtClock(left)}`}
              data-testid="exam-timer"
            >
              <Timer className="h-4 w-4" aria-hidden /> {fmtClock(left)}
            </span>
            <button type="button" onClick={() => setConfirmOpen(true)} disabled={submitting} className="rounded-xl bg-amber-400 px-4 py-2 font-headline text-xs font-extrabold text-slate-950 disabled:opacity-60">
              Nộp bài
            </button>
          </div>
        </div>
        {groups.length > 0 && (
          <nav aria-label="Các phần thi" className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-4 pb-2.5 sm:px-6" data-testid="part-tabs">
            {partsPresent.map((p) => {
              const gi = allGroups.findIndex((g) => g.part === p.key);
              const active = group.part === p.key;
              const qs = allGroups.filter((g) => g.part === p.key).flatMap((g) => byGroup.get(g.id) ?? []);
              const done = qs.filter((q) => isAnswered(answers[q.id])).length;
              return (
                <button key={p.key} type="button" onClick={() => goTo(gi)} aria-current={active ? "step" : undefined}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${active ? "bg-amber-400 text-slate-950" : "bg-white/10 text-slate-200 hover:bg-white/20"}`}>
                  {p.vi} <span className="font-mono opacity-80">{done}/{qs.length}</span>
                </button>
              );
            })}
          </nav>
        )}
      </header>

      <main id="main" className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        <section className="de-thi flex flex-col gap-4 lg:col-span-8" aria-labelledby="group-title">
          <div className="card flex flex-col gap-3 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="group-title" className="font-headline text-lg font-extrabold" data-testid="group-title">{group.title}</h2>
              <span className="rounded-full bg-indigo-100 px-3 py-1 font-mono text-xs font-bold text-aurora-blue">Nhóm {current + 1}/{allGroups.length}</span>
            </div>
            {group.instructions && <p className="text-sm text-ink-muted">{group.instructions}</p>}
            {group.part === "LISTENING" && (
              <ListeningPlayer key={group.id} attemptId={attemptId} groupId={group.id} maxPlays={group.maxPlays} initialPlays={group.playsUsed} hasAudioFile={Boolean(group.audioUrl)} />
            )}
            {group.passage && (
              <article className="max-h-[50vh] overflow-y-auto whitespace-pre-line rounded-2xl border border-slate-200 bg-slate-50 p-6 text-xl leading-loose" data-testid="passage" aria-label="Bài đọc">
                <BookOpenText className="mb-1 h-4 w-4 text-aurora-teal" aria-hidden />
                {group.passage}
              </article>
            )}
          </div>

          {groupQuestions.map((q) => {
            const promptId = `prompt-${q.id}`;
            return (
              <div key={q.id} id={`q-${q.id}`} className="card flex scroll-mt-32 flex-col gap-6 p-6 sm:p-8" data-testid="question">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 min-w-7 items-center justify-center rounded-full bg-aurora-blue px-1.5 font-mono text-xs font-bold text-white">{numberOf.get(q.id)}</span>
                  <p id={promptId} className="whitespace-pre-line text-2xl font-semibold leading-normal" data-testid="question-prompt">
                    <PromptText text={q.prompt} />
                  </p>
                </div>
                {q.type === "MCQ" && q.options ? (
                  <div className={`grid gap-4 ${q.options.length === 2 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`} role="radiogroup" aria-labelledby={promptId}>
                    {q.options.map((opt, i) => {
                      const chosen = answers[q.id] === i;
                      const label = /^[A-D]\. /.test(opt) ? opt : `${LETTERS[i]}. ${opt}`;
                      return (
                        <button key={i} type="button" role="radio" aria-checked={chosen} onClick={() => answer(q.id, i)}
                          className={`min-h-16 rounded-xl px-5 py-4 text-left text-xl ${chosen ? "border-2 border-aurora-blue bg-blue-50 font-bold text-aurora-blue" : "border border-slate-200 bg-slate-50 font-medium hover:border-aurora-blue"}`}>
                          <MarkedText text={label} />
                        </button>
                      );
                    })}
                  </div>
                ) : q.type === "ESSAY" ? (
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor={`ans-${q.id}`} className="label">Bài viết của em ({q.points} điểm – giáo viên chấm)</label>
                    <textarea id={`ans-${q.id}`} rows={10} className="field leading-relaxed" value={(answers[q.id] as string) ?? ""}
                      onChange={(e) => answer(q.id, e.target.value, 2500)} maxLength={4000} spellCheck={false} data-testid="essay-input" />
                    <span className="text-right font-mono text-xs text-ink-muted" data-testid="word-count">{wordCount(String(answers[q.id] ?? ""))} từ</span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor={`ans-${q.id}`} className="label">Câu trả lời của em</label>
                    <input id={`ans-${q.id}`} className="field min-h-14 text-xl sm:max-w-md" value={(answers[q.id] as string) ?? ""}
                      onChange={(e) => answer(q.id, e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={200} />
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex items-center justify-between">
            <button type="button" onClick={() => goTo(Math.max(0, current - 1))} disabled={current === 0} className="btn-ghost">
              <ChevronLeft className="h-4 w-4" aria-hidden /> Phần trước
            </button>
            {current < allGroups.length - 1 ? (
              <button type="button" onClick={() => goTo(current + 1)} className="btn-primary px-5 py-2 text-xs">
                Phần tiếp theo <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            ) : (
              <button type="button" onClick={() => setConfirmOpen(true)} className="btn-primary px-5 py-2 text-xs">
                <Send className="h-4 w-4" aria-hidden /> Nộp bài
              </button>
            )}
          </div>
        </section>

        <aside className="card flex flex-col gap-4 p-5 lg:sticky lg:top-32 lg:col-span-4">
          <h2 className="font-headline text-base font-extrabold">Bảng câu hỏi • {answered}/{questions.length} đã làm</h2>
          <ol className="grid grid-cols-8 gap-1.5 font-mono text-xs font-bold sm:grid-cols-10 lg:grid-cols-6" data-testid="question-palette">
            {questions.map((x, i) => {
              const done = isAnswered(answers[x.id]);
              const inGroup = groupOf(x) === group.id;
              return (
                <li key={x.id}>
                  <button type="button" onClick={() => goToQuestion(x)} aria-label={`Câu ${i + 1}${done ? " – đã làm" : " – chưa làm"}`}
                    className={`w-full rounded-lg py-1.5 text-center ${inGroup ? "ring-2 ring-aurora-blue" : ""} ${done ? "bg-emerald-100 text-emerald-900" : "bg-slate-100 text-ink-muted"}`}>
                    {i + 1}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="flex items-center gap-2 text-xs" role="status" data-testid="save-status">
            {save.kind === "saving" && <><Loader2 className="h-4 w-4 animate-spin text-ink-muted" aria-hidden /> Đang lưu…</>}
            {save.kind === "saved" && <><CloudCheck className="h-4 w-4 text-success" aria-hidden /> Đã tự động lưu lúc {save.at?.toLocaleTimeString("vi-VN")}</>}
            {(save.kind === "offline" || save.kind === "error") && <><CloudOff className="h-4 w-4 text-warning" aria-hidden /> {save.message}</>}
            {save.kind === "idle" && <span className="text-ink-muted">Bài làm tự động lưu sau mỗi lần trả lời.</span>}
          </p>
          {trial && <p className="text-[11px] text-ink-muted" data-testid="trial-note">Bộ đề thử nghiệm – câu hỏi đang chờ giáo viên rà soát chuyên môn.</p>}
        </aside>
      </main>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="card w-full max-w-md p-6">
            <div className="flex items-start justify-between gap-3">
              <h2 id="confirm-title" className="font-headline text-lg font-extrabold">Nộp bài?</h2>
              <button type="button" onClick={() => setConfirmOpen(false)} aria-label="Đóng" className="rounded-lg p-1 hover:bg-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <p className="mt-2 text-sm text-ink-muted">
              {unanswered > 0 ? <>Em còn <strong className="text-error">{unanswered} câu chưa làm</strong>. Sau khi nộp sẽ không sửa được.</> : "Em đã làm hết các câu. Sau khi nộp sẽ không sửa được."}
            </p>
            {submitError && <p role="alert" className="mt-3 rounded-xl bg-error-container px-3 py-2 text-sm text-on-error-container">{submitError}</p>}
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmOpen(false)} className="btn-ghost">Làm tiếp</button>
              <button type="button" onClick={() => submit(false)} disabled={submitting} className="btn-primary px-5 py-2 text-xs">
                {submitting ? "Đang nộp…" : "Xác nhận nộp bài"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
