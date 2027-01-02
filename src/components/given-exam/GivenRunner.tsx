"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, CloudCheck, CloudOff, Loader2, Send, Timer } from "lucide-react";
import { ExamImage, PassageView } from "@/components/teacher-exam/media";
import { ListeningPlayer } from "@/components/student/ListeningPlayer";
import { MarkedText } from "@/components/ui/MarkedText";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { wordCount } from "@/lib/grading";
import { givenExamDraftKey } from "@/lib/local-drafts";
import type { Given, StudentGroup, StudentQuestion } from "@/lib/teacher-exam/assign";
import { LETTERS } from "@/lib/teacher-exam/model";
import { SpeakAnswer, type SpeechState } from "./SpeakAnswer";

type Val = number[] | string;
type Patch = Record<string, Val | null>;
type Props = {
  userId: string; id: string; title: string; isPublic: boolean; test: boolean; groups: StudentGroup[]; initial: Given;
  recordings: { id: string; questionId: string; durationMs: number }[]; deadlineAt: string | null; serverNow: string;
};
const filled = (v: Val | undefined) => (Array.isArray(v) ? v.length > 0 : Boolean(v?.trim()));
const clock = (s: number) => `${s >= 3600 ? `${Math.floor(s / 3600)}:` : ""}${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

/**
 * Phòng làm bài thầy cô giao. Mỗi câu trả lời ghi ngay vào máy, rồi gửi lên máy chủ sau 1 giây;
 * mất mạng thì giữ trên máy và tự gửi khi có mạng. Giờ làm bài tính theo đồng hồ máy chủ.
 */
export function GivenRunner({ userId, id, title, isPublic, test, groups, initial, recordings, deadlineAt, serverNow }: Props) {
  const router = useRouter();
  const api = `/api/v1/student/exams/submissions/${id}`;
  const result = `/student/exams/ket-qua/${id}`;
  const key = givenExamDraftKey(userId, id);
  const [answers, setAnswers] = useState<Record<string, Val>>(initial);
  const [at, setAt] = useState(0);
  const [save, setSave] = useState<{ kind: "saved" | "saving" | "offline" | "error"; text?: string }>({ kind: "saved" });
  const [asking, setAsking] = useState(false);
  const askTitle = useRef<HTMLHeadingElement>(null);
  // Hộp hỏi nộp bài bám dưới thanh đầu trang: em đang ở câu cuối vẫn thấy ngay, không phải cuộn lên
  useEffect(() => { if (asking) askTitle.current?.focus({ preventScroll: true }); }, [asking]);
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [offset] = useState(() => new Date(serverNow).getTime() - Date.now());
  const [deadline, setDeadline] = useState(() => (deadlineAt ? new Date(deadlineAt).getTime() : null));
  const [left, setLeft] = useState<number | null>(() => (deadlineAt ? Math.max(0, Math.floor((new Date(deadlineAt).getTime() - new Date(serverNow).getTime()) / 1000)) : null));
  const [speech, setSpeech] = useState<Record<string, SpeechState>>(() => Object.fromEntries(recordings.map((r) => [r.questionId, { saved: r, unsent: false, busy: false }])));
  const [hold, setHold] = useState(false);
  const pending = useRef<Patch>({});
  const submitRef = useRef<() => Promise<void>>(async () => undefined);
  const live = useRef(answers);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const running = useRef<Promise<void> | null>(null);
  const finished = useRef(false);
  const qs = useMemo(() => groups.flatMap((g) => g.questions), [groups]);

  const keep = useCallback(() => {
    try {
      if (Object.keys(pending.current).length) localStorage.setItem(key, JSON.stringify(pending.current));
      else localStorage.removeItem(key);
    } catch { /* bộ nhớ trình duyệt bị chặn: vẫn gửi lên máy chủ như thường */ }
  }, [key]);
  /** `missed`: có câu tới máy chủ sau khi bài đã khóa. Giữ bản trên máy để trang kết quả báo cho học sinh. */
  const leave = useCallback((missed: number) => {
    finished.current = true;
    if (!missed) pending.current = {};
    keep();
    router.replace(result);
  }, [keep, result, router]);

  const flush = useCallback(async (): Promise<void> => {
    while (running.current) await running.current; // mỗi lúc chỉ một lần gửi, giữ đúng thứ tự
    const batch = { ...pending.current };
    if (!Object.keys(batch).length || finished.current) return;
    setSave({ kind: "saving" });
    const job = (async () => {
      try {
        const r = await apiFetch<{ deadlineAt: string | null }>(api, { method: "PATCH", json: { answers: batch } });
        // Chỉ bỏ những câu không đổi trong lúc gửi
        for (const [k, v] of Object.entries(batch)) if (pending.current[k] === v) delete pending.current[k];
        keep();
        setDeadline(r.deadlineAt ? new Date(r.deadlineAt).getTime() : null);
        setSave(Object.keys(pending.current).length ? { kind: "saving" } : { kind: "saved" });
      } catch (e) {
        if (e instanceof ClientApiError && (e.code === "TIME_UP" || e.code === "ALREADY_SUBMITTED")) return void submitRef.current(); // bài đã khóa: bước nộp cho biết câu nào không kịp
        setSave(e instanceof ClientApiError && e.status === 0 ? { kind: "offline" } : { kind: "error", text: e instanceof ClientApiError ? e.message : undefined });
      }
    })();
    running.current = job;
    await job;
    running.current = null;
  }, [api, keep]);

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(key) ?? "null") as Patch | null;
      if (!d) return;
      pending.current = { ...d, ...pending.current };
      live.current = apply(live.current, d);
      setAnswers(live.current);
      void flush();
    } catch { /* bản lưu hỏng: dùng bản trên máy chủ */ }
  }, [key, flush]);
  useEffect(() => {
    const again = () => void flush();
    addEventListener("online", again);
    const t = setInterval(() => navigator.onLine && Object.keys(pending.current).length && again(), 10_000);
    return () => { removeEventListener("online", again); clearInterval(t); };
  }, [flush]);

  function answer(q: StudentQuestion, v: Val) {
    if (finished.current || sending) return; // đang nộp: không nhận thêm để khỏi mất câu âm thầm
    live.current = { ...live.current, [q.id]: v };
    setAnswers(live.current);
    pending.current[q.id] = filled(v) ? v : null;
    keep();
    setSave((s) => (s.kind === "offline" ? s : { kind: "saving" }));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void flush(), 1000);
  }

  const submit = useCallback(async () => {
    if (finished.current) return;
    setSending(true);
    setErr(null);
    await running.current;
    if (finished.current) return;
    try {
      // Chỉ gửi câu chưa lưu. Gửi cả bài thì một trang mở từ lâu sẽ ghi đè câu em vừa sửa ở máy khác.
      const r = await apiFetch<{ missed: number }>(`${api}/submit`, { method: "POST", json: { answers: pending.current } });
      leave(r.missed);
    } catch (e) {
      setAsking(true);
      setErr(e instanceof ClientApiError && e.status === 0 ? "Mất mạng nên chưa nộp được. Bài làm vẫn được giữ trên máy. Em kết nối mạng rồi bấm Nộp bài lại." : e instanceof ClientApiError ? e.message : "Chưa nộp được. Em thử lại nhé.");
      setSending(false);
    }
  }, [api, leave]);
  useEffect(() => { submitRef.current = submit; });

  // Hết giờ: hỏi lại máy chủ một lần (thầy cô có thể vừa gia hạn) rồi mới nộp
  useEffect(() => {
    if (deadline === null) return;
    const t = setInterval(() => {
      const s = Math.max(0, Math.floor((deadline - Date.now() - offset) / 1000));
      setLeft(s);
      if (s > 0) return;
      clearInterval(t);
      void (async () => {
        try {
          const r = await apiFetch<{ deadlineAt: string | null }>(api, { method: "PATCH", json: { answers: {} } });
          const next = r.deadlineAt ? new Date(r.deadlineAt).getTime() : null;
          if (next === null || next > deadline) return setDeadline(next);
        } catch { /* mất mạng hoặc bài đã khóa: bước nộp bên dưới xử lý */ }
        setAsking(true);
        await submit();
      })();
    }, 500);
    return () => clearInterval(t);
  }, [deadline, offset, api, submit]);

  const g = groups[at];
  const done = (q: StudentQuestion) => (q.type === "SPEAKING" ? isPublic || Boolean(speech[q.id]?.saved) : filled(answers[q.id]));
  const blank = qs.filter((q) => !done(q));
  const unsent = qs.filter((q) => speech[q.id]?.unsent);
  const busy = qs.some((q) => speech[q.id]?.busy);
  const go = (i: number, qid?: string) => {
    if (busy && i !== at) return setHold(true); // đang ghi hoặc đang gửi: chuyển phần sẽ mất bản ghi
    setHold(false);
    setAt(i);
    requestAnimationFrame(() => (qid ? document.getElementById(`q-${qid}`)?.scrollIntoView({ block: "center" }) : scrollTo({ top: 0 })));
  };
  const files = `${api}/files`;
  const msLeft = () => (deadline === null ? Infinity : deadline - Date.now() - offset);
  return (
    <div className="flex min-h-dvh flex-col bg-nen">
      <header className="sticky top-0 z-30 bg-cham text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
          <div className="min-w-0">
            <h1 className="truncate font-headline text-base font-bold">{title}</h1>
            <p role="status" aria-live="polite" className="flex items-center gap-1 text-sm" data-testid="save-state" data-state={save.kind}>
              {save.kind === "saved" ? <><CloudCheck className="h-4 w-4" aria-hidden /> Đã lưu</> : save.kind === "saving" ? <><Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden /> Đang lưu…</> : <><CloudOff className="h-4 w-4" aria-hidden /> {save.kind === "offline" ? "Mất mạng, đang giữ trên máy" : "Chưa lưu được, sẽ thử lại"}</>}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {deadline !== null && left !== null && <span role="timer" aria-label={`Còn ${clock(left)}`} data-testid="timer" className={`flex items-center gap-1 rounded-xl px-2 py-2 font-bold tabular ${left <= 300 ? "bg-white text-error" : "bg-white/10"}`}><Timer className="hidden h-4 w-4 sm:block" aria-hidden /> {clock(left)}</span>}
            <button type="button" className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-hoi px-4 font-extrabold text-cham disabled:opacity-60" disabled={sending} onClick={() => { setAsking(true); void flush(); }} data-testid="submit"><Send className="hidden h-4 w-4 sm:block" aria-hidden /> Nộp bài</button>
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-4">
        {asking && (
          <section role="alertdialog" aria-labelledby="sub-h" className="card sticky top-20 z-20 flex max-h-[calc(100dvh-6rem)] flex-col gap-3 overflow-auto border-2 border-hoi p-4 shadow-lg" data-testid="submit-box">
            <h2 id="sub-h" ref={askTitle} tabIndex={-1} className="font-headline text-lg font-bold">{left === 0 && deadline !== null ? "Đã hết giờ, đang nộp bài" : blank.length ? `Còn ${blank.length} câu chưa làm. Em vẫn muốn nộp?` : "Em đã làm hết các câu. Nộp bài nhé?"}</h2>
            {blank.length > 0 && <ul className="flex max-h-[30dvh] flex-wrap gap-1.5 overflow-auto">{blank.slice(0, 40).map((q) => <li key={q.id}><button type="button" className="min-h-11 min-w-11 rounded-xl border border-slate-300 bg-white px-2 font-bold" onClick={() => { setAsking(false); go(groups.findIndex((x) => x.questions.includes(q)), q.id); }}>{q.number}</button></li>)}</ul>}
            {busy && <p className="font-bold">Em dừng ghi âm và chờ gửi xong bản ghi rồi hãy nộp.</p>}
            {!busy && unsent.length > 0 && <p className="font-bold text-error">Bản ghi âm câu {unsent.map((q) => q.number).join(", ")} chưa gửi xong.</p>}
            {err && <p role="alert" className="font-bold text-error">{err}</p>}
            <div className="flex flex-wrap gap-2"><button type="button" className="btn-quest" disabled={sending || (busy && left !== 0)} onClick={() => void submit()} data-testid="submit-yes">{sending ? "Đang nộp…" : "Nộp bài"}</button><button type="button" className="btn-ghost" disabled={sending} onClick={() => setAsking(false)}>Làm tiếp</button></div>
          </section>
        )}
        <details className="card p-3">
          <summary className="min-h-11 cursor-pointer py-2 font-bold">Danh sách câu: đã làm {qs.length - blank.length}/{qs.length}</summary>
          <ul className="flex flex-wrap gap-1.5 pt-2">
            {groups.map((x, i) => x.questions.map((q) => <li key={q.id}><button type="button" aria-label={`Câu ${q.number}, ${done(q) ? "đã làm" : "chưa làm"}`} onClick={() => go(i, q.id)} className={`min-h-11 min-w-11 rounded-xl border px-2 font-bold ${done(q) ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>{q.number}</button></li>))}
          </ul>
        </details>
        <section key={g.id} className={`flex flex-col gap-4 ${g.passage.length ? "lg:grid lg:grid-cols-2 lg:items-start" : ""}`}>
          <div className={`card flex flex-col gap-3 p-4 ${g.passage.length ? "lg:sticky lg:top-20 lg:max-h-[calc(100dvh-7rem)] lg:overflow-auto" : ""}`}>
            {g.section && <p className="font-headline font-extrabold text-cham">{g.section}</p>}
            {g.title && <h2 className="break-words font-headline text-lg font-bold">{g.title}</h2>}
            {g.instructions && <p className="whitespace-pre-line break-words italic"><MarkedText text={g.instructions} /></p>}
            {g.hasAudio && <ListeningPlayer attemptId={id} groupId={g.id} endpoint={`${api}/listen`} maxPlays={g.maxPlays} initialPlays={g.playsUsed} hasAudioFile />}
            {g.passage.length > 0 && <div className="de-thi text-sm"><PassageView passage={g.passage} examId={files} /></div>}
          </div>
          <ol className="flex flex-col gap-3">
            {g.questions.map((q) => (
              <li key={q.id} id={`q-${q.id}`} className="card flex items-start gap-2 p-4" data-testid="question">
                <span className="min-w-7 shrink-0 font-headline font-bold">{q.number}.</span>
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  {q.prompt && <p className="de-thi whitespace-pre-line break-words text-sm"><MarkedText text={q.prompt} /></p>}
                  {q.hasAudio && <ListeningPlayer attemptId={id} groupId={q.id} endpoint={`${api}/listen`} maxPlays={g.maxPlays} initialPlays={q.playsUsed} hasAudioFile />}
                  {q.imageIds.map((f) => <ExamImage key={f} examId={files} id={f} />)}
                  {q.type === "SPEAKING" ? (
                    isPublic ? <p className="rounded-2xl bg-nen p-4">Em tự nói câu này thành tiếng. Nộp bài xong em so với bài mẫu (nếu có). Bài tự luyện không ghi âm.</p>
                    : <SpeakAnswer userId={userId} submissionId={id} questionId={q.id} number={q.number} prep={q.prepSeconds} speak={q.speakSeconds} initial={speech[q.id]?.saved ?? null} msLeft={msLeft} onState={(s) => setSpeech((m) => { const o = m[q.id]; return o && o.saved === s.saved && o.unsent === s.unsent && o.busy === s.busy ? m : { ...m, [q.id]: s }; })} />
                  ) : <AnswerField q={q} value={answers[q.id]} onChange={(v) => answer(q, v)} />}
                </div>
              </li>
            ))}
          </ol>
        </section>
        {hold && busy && <p role="alert" className="rounded-2xl bg-warning-container p-4 font-bold text-on-warning-container" data-testid="hold">Em đang ghi âm hoặc bản ghi đang gửi. Dừng và chờ gửi xong rồi hãy chuyển phần.</p>}
        <nav aria-label="Chuyển phần" className="mt-auto flex items-center justify-between gap-2 py-3">
          <button type="button" className="btn-ghost" disabled={at === 0} onClick={() => go(at - 1)}><ChevronLeft className="h-5 w-5" aria-hidden /> Phần trước</button>
          <span className="font-bold tabular">{at + 1}/{groups.length}</span>
          <button type="button" className="btn-primary" disabled={at === groups.length - 1} onClick={() => go(at + 1)} data-testid="next-group">Phần sau <ChevronRight className="h-5 w-5" aria-hidden /></button>
        </nav>
        {test && <p className="pb-4 text-sm text-ink-muted">Rời trang rồi quay lại vẫn làm tiếp được, nhưng giờ làm bài vẫn tính.</p>}
      </main>
    </div>
  );
}
function apply(a: Record<string, Val>, p: Patch): Record<string, Val> {
  const out = { ...a };
  for (const [k, v] of Object.entries(p)) if (v === null) delete out[k];
  else out[k] = v;
  return out;
}

function AnswerField({ q, value, onChange }: { q: StudentQuestion; value: Val | undefined; onChange: (v: Val) => void }) {
  if (q.options.length) {
    const picked = Array.isArray(value) ? value : [];
    return (
      <div role="group" aria-label={`Phương án câu ${q.number}`} className="flex flex-col gap-2">
        {q.type === "MULTI" && <p className="text-sm text-ink-muted">Chọn tất cả phương án đúng.</p>}
        {q.options.map((o, slot) => {
          const on = picked.includes(o.i);
          return (
            <label key={o.i} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 ${on ? "border-cham bg-info-container" : "border-slate-300 bg-white"}`} data-testid="option">
              <input type={q.type === "MCQ" ? "radio" : "checkbox"} name={q.id} checked={on} className="h-5 w-5 shrink-0" onChange={() => onChange(q.type === "MCQ" ? [o.i] : on ? picked.filter((x) => x !== o.i) : [...picked, o.i])} />
              <span className="de-thi min-w-0 break-words text-sm"><strong>{LETTERS[slot]}.</strong> <MarkedText text={o.text} /></span>
            </label>
          );
        })}
      </div>
    );
  }
  const text = typeof value === "string" ? value : "";
  if (q.type !== "ESSAY") return <input className="field max-w-xl" maxLength={1000} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label={`Trả lời câu ${q.number}`} value={text} onChange={(e) => onChange(e.target.value)} />;
  const n = wordCount(text);
  const range = q.minWords && q.maxWords ? `Yêu cầu ${q.minWords} đến ${q.maxWords} từ.` : q.minWords ? `Yêu cầu ít nhất ${q.minWords} từ.` : q.maxWords ? `Yêu cầu tối đa ${q.maxWords} từ.` : "";
  return (
    <div className="flex flex-col gap-1">
      <textarea className="field" rows={10} maxLength={20_000} spellCheck={false} aria-label={`Bài làm câu ${q.number}`} value={text} onChange={(e) => onChange(e.target.value)} />
      <p className={`text-sm ${(q.maxWords && n > q.maxWords) ? "font-bold text-error" : "text-ink-muted"}`} data-testid="word-count">Đã viết {n} từ. {range}</p>
    </div>
  );
}
