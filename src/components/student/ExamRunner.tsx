"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Timer, ChevronLeft, ChevronRight, Send, CloudCheck, CloudOff, Loader2, X } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { draftDelete, draftGet, draftSet } from "@/lib/offline-store";
import { MarkedText } from "@/components/ui/MarkedText";

type Q = { id: string; position: number; section: string; skill: string; type: "MCQ" | "TEXT"; prompt: string; options: string[] | null };
type Answers = Record<string, string | number | null>;
type Props = {
  attemptId: string;
  setCode: string;
  setTitle: string;
  questions: Q[];
  initialAnswers: Answers;
  deadlineAt: string;
  serverNow: string;
};
type SaveState = { kind: "idle" | "saving" | "saved" | "offline" | "error"; at?: Date; message?: string };

const LETTERS = ["A", "B", "C", "D", "E", "F"];
const AUTOSAVE_MS = 1200;

function fmtClock(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function ExamRunner({ attemptId, setCode, setTitle, questions, initialAnswers, deadlineAt, serverNow }: Props) {
  const router = useRouter();
  const draftKey = `attempt:${attemptId}`;
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [current, setCurrent] = useState(0);
  const [save, setSave] = useState<SaveState>({ kind: "idle" });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Đồng hồ theo giờ server (bù lệch giờ máy học sinh)
  const [offset] = useState(() => new Date(serverNow).getTime() - Date.now());
  const deadline = useMemo(() => new Date(deadlineAt).getTime(), [deadlineAt]);
  const [left, setLeft] = useState(() => Math.max(0, Math.floor((deadline - (Date.now() + offset)) / 1000)));
  const pending = useRef<Answers>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const submittedRef = useRef(false);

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

  function answer(qid: string, value: string | number | null) {
    setAnswers((a) => {
      const next = { ...a, [qid]: value };
      draftSet(draftKey, { answers: next, updatedAt: Date.now() });
      return next;
    });
    pending.current[qid] = value;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, AUTOSAVE_MS);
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

  const q = questions[current];
  const answered = questions.filter((x) => answers[x.id] !== undefined && answers[x.id] !== null && answers[x.id] !== "").length;
  const unanswered = questions.length - answered;
  const low = left <= 300;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-aurora-navy text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="min-w-0">
            <span className="block font-mono text-[11px] font-bold text-amber-300">OLYMPIAD EXAM • {setCode}</span>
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
      </header>

      <main id="main" className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        <section className="card flex flex-col gap-5 p-5 sm:p-6 lg:col-span-8" aria-labelledby="q-title">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-indigo-100 px-3 py-1 font-mono text-xs font-bold text-aurora-blue">Câu {current + 1} / {questions.length}</span>
            <span className="text-xs font-bold text-ink-muted">{q.section} • {q.skill}</span>
          </div>
          <h2 id="q-title" className="font-headline text-lg font-bold leading-relaxed" data-testid="question-prompt">
            <MarkedText text={q.prompt} />
          </h2>
          {q.type === "MCQ" && q.options ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-labelledby="q-title">
              {q.options.map((opt, i) => {
                const chosen = answers[q.id] === i;
                const label = /^[A-D]\. /.test(opt) ? opt : `${LETTERS[i]}. ${opt}`;
                return (
                  <button
                    key={i}
                    type="button"
                    role="radio"
                    aria-checked={chosen}
                    onClick={() => answer(q.id, i)}
                    className={`rounded-2xl p-4 text-left text-sm ${chosen ? "border-2 border-aurora-blue bg-blue-50 font-bold text-aurora-blue" : "border border-slate-200 bg-slate-50 font-medium hover:border-aurora-blue"}`}
                  >
                    <MarkedText text={label} />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col gap-1.5">
              <label htmlFor={`ans-${q.id}`} className="label">Câu trả lời của em</label>
              <input
                id={`ans-${q.id}`}
                className="field max-w-sm font-mono"
                value={(answers[q.id] as string) ?? ""}
                onChange={(e) => answer(q.id, e.target.value)}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={200}
              />
            </div>
          )}
          <div className="flex items-center justify-between border-t border-slate-100 pt-3">
            <button type="button" onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0} className="btn-ghost">
              <ChevronLeft className="h-4 w-4" aria-hidden /> Câu trước
            </button>
            {current < questions.length - 1 ? (
              <button type="button" onClick={() => setCurrent((c) => c + 1)} className="btn-primary px-5 py-2 text-xs">
                Câu tiếp theo <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            ) : (
              <button type="button" onClick={() => setConfirmOpen(true)} className="btn-primary px-5 py-2 text-xs">
                <Send className="h-4 w-4" aria-hidden /> Nộp bài
              </button>
            )}
          </div>
        </section>

        <aside className="card flex flex-col gap-4 p-5 lg:col-span-4">
          <h2 className="font-headline text-base font-extrabold">Bảng câu hỏi • {answered}/{questions.length} đã làm</h2>
          <ol className="grid grid-cols-6 gap-2 font-mono text-xs font-bold sm:grid-cols-8 lg:grid-cols-5" data-testid="question-palette">
            {questions.map((x, i) => {
              const done = answers[x.id] !== undefined && answers[x.id] !== null && answers[x.id] !== "";
              return (
                <li key={x.id}>
                  <button
                    type="button"
                    onClick={() => setCurrent(i)}
                    aria-current={i === current ? "step" : undefined}
                    aria-label={`Câu ${i + 1}${done ? " – đã làm" : " – chưa làm"}`}
                    className={`w-full rounded-xl py-2 text-center ${i === current ? "ring-2 ring-aurora-blue" : ""} ${done ? "bg-emerald-100 text-emerald-900" : "bg-slate-100 text-ink-muted"}`}
                  >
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
            {save.kind === "idle" && <span className="text-ink-muted">Bài làm tự động lưu sau mỗi lần chọn đáp án.</span>}
          </p>
          <p className="text-[11px] text-ink-muted">Bộ đề thử nghiệm – câu hỏi đang chờ giáo viên rà soát chuyên môn.</p>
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
