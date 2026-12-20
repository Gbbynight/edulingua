"use client";
/**
 * Học sinh làm bài học (v0.9.0) – cũng dùng cho giáo viên "Xem trước như học sinh" (preview: không nộp).
 * Câu trả lời đang làm được giữ tạm trên máy (localStorage) để không mất khi tải lại trang / mất mạng.
 * Chấm điểm ở máy chủ; đáp án và lời giải chỉ hiện sau khi nộp.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, XCircle, Hourglass, RotateCcw, Send, Undo2 } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { lessonDraftKey } from "@/lib/local-drafts";
import { countWords, KIND_VI, type Answer, type ItemResult, type PublicItem, type PublicSub } from "@/lib/lessons";

export type AttemptView = {
  id: string;
  score: number;
  maxScore: number;
  essayPending: boolean;
  essayPoints: number | null;
  total: number;
  teacherComment: string | null;
  createdAt: string | Date;
  results: ItemResult[];
};

type Props = { lessonId: string; version: number; items: PublicItem[]; attempts?: AttemptView[]; preview?: boolean; /** Mã học sinh – khóa lưu tạm theo tài khoản. */ ownerId?: string };

const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });


function loadDraft(key: string): Record<string, Answer> {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "{}") as Record<string, Answer>;
  } catch {
    return {};
  }
}
function saveDraft(key: string, v: Record<string, Answer>) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {
    /* bộ nhớ đầy / chế độ riêng tư – bỏ qua, bài vẫn làm bình thường */
  }
}
function clearDraft(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* bỏ qua */
  }
}

/** Đếm số ô cần trả lời và số ô đã trả lời (để hiện tiến độ). */
function progressOf(items: PublicItem[], a: Record<string, Answer>) {
  let total = 0;
  let done = 0;
  const filled = (v: Answer | undefined) => (Array.isArray(v) ? v.some(Boolean) : v !== undefined && v !== null && v !== "");
  for (const it of items) {
    if (it.kind === "READING") {
      for (const q of it.questions) {
        total++;
        if (filled(a[q.id])) done++;
      }
    } else {
      total++;
      if (filled(a[it.id])) done++;
    }
  }
  return { total, done };
}

export function LessonPlayer({ lessonId, version, items, attempts = [], preview = false, ownerId = "preview" }: Props) {
  const router = useRouter();
  const key = lessonDraftKey(ownerId, lessonId, version);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [result, setResult] = useState<AttemptView | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<{ text: string; fields?: Record<string, string>; changed?: boolean } | null>(null);
  const started = useRef<number>(0);

  useEffect(() => {
    started.current = Date.now();
    // Khôi phục bài đang làm dở từ máy (chỉ đọc được sau khi hydrate – không có trên máy chủ)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!preview) setAnswers(loadDraft(key));
  }, [key, preview]);

  function set(id: string, v: Answer) {
    setAnswers((prev) => {
      const next = { ...prev, [id]: v };
      if (!preview) saveDraft(key, next);
      return next;
    });
  }

  const prog = useMemo(() => progressOf(items, answers), [items, answers]);

  async function submit() {
    setBusy(true);
    setErr(null);
    try {
      const a = await apiFetch<AttemptView>(`/api/v1/lessons/${lessonId}/attempts`, {
        method: "POST",
        json: { answers, version, durationSeconds: Math.min(6 * 3600, Math.round((Date.now() - started.current) / 1000)) },
      });
      clearDraft(key);
      setResult(a);
      setAnswers({});
      window.scrollTo({ top: 0, behavior: "smooth" });
      router.refresh();
    } catch (e) {
      if (e instanceof ClientApiError) setErr({ text: e.message, fields: e.details, changed: e.code === "LESSON_CHANGED" });
      else setErr({ text: "Chưa nộp được bài (có thể do mất mạng). Bài làm vẫn được giữ trên máy – em bấm Nộp bài lại khi có mạng nhé." });
    } finally {
      setBusy(false);
    }
  }

  if (result) return <ResultView attempt={result} onRetry={() => setResult(null)} />;

  return (
    <div className="flex flex-col gap-4">
      {attempts.length > 0 && !preview && <PastAttempts attempts={attempts} />}
      <div className="sticky top-14 z-20 -mx-4 border-b border-slate-200 bg-white/95 px-4 py-2 sm:mx-0 sm:rounded-2xl sm:border lg:top-16">
        <div className="flex items-center justify-between gap-3 text-xs font-bold">
          <span>Đã trả lời {prog.done}/{prog.total}</span>
          <span className="text-ink-muted">{preview ? "Xem trước – không nộp" : "Bài làm được lưu tạm trên máy"}</span>
        </div>
        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuemin={0} aria-valuemax={prog.total} aria-valuenow={prog.done} aria-label="Tiến độ làm bài">
          <div className="h-full rounded-full bg-aurora-teal transition-all" style={{ width: `${prog.total ? (prog.done / prog.total) * 100 : 0}%` }} />
        </div>
      </div>
      <ol className="flex flex-col gap-4">
        {items.map((it, i) => (
          <li key={it.id} className="card p-4 sm:p-5" data-testid={`item-${it.id}`}>
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wide text-aurora-blue">
              Câu {i + 1} • {KIND_VI[it.kind]}
            </p>
            <ItemInput item={it} answers={answers} set={set} error={err?.fields?.[it.id]} />
          </li>
        ))}
      </ol>
      {err && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">
          {err.text}
          {err.changed && (
            <button type="button" className="btn-ghost ml-2 mt-2" onClick={() => location.reload()}>
              <RotateCcw className="h-4 w-4" aria-hidden /> Tải lại bài
            </button>
          )}
        </div>
      )}
      {!preview && (
        <button type="button" className="btn-primary self-stretch sm:self-end" onClick={submit} disabled={busy || prog.done === 0} data-testid="lesson-submit">
          <Send className="h-4 w-4" aria-hidden /> {busy ? "Đang nộp…" : prog.done < prog.total ? `Nộp bài (còn ${prog.total - prog.done} câu trống)` : "Nộp bài"}
        </button>
      )}
    </div>
  );
}

function ItemInput({ item, answers, set, error }: { item: PublicItem; answers: Record<string, Answer>; set: (id: string, v: Answer) => void; error?: string }) {
  switch (item.kind) {
    case "MCQ":
      return <Choice q={item} value={answers[item.id]} onChange={(v) => set(item.id, v)} />;
    case "GAP":
      return <Gap q={item} value={answers[item.id]} onChange={(v) => set(item.id, v)} />;
    case "MATCH": {
      const cur = (Array.isArray(answers[item.id]) ? answers[item.id] : []) as string[];
      return (
        <div className="flex flex-col gap-2">
          {item.prompt && <p className="font-semibold">{item.prompt}</p>}
          {item.lefts.map((l, i) => (
            <label key={l} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] items-center gap-2 text-sm">
              <span className="font-bold">{l}</span>
              <select
                className="field"
                value={cur[i] ?? ""}
                onChange={(e) => {
                  const next = item.lefts.map((_, j) => cur[j] ?? "");
                  next[i] = e.target.value;
                  set(item.id, next);
                }}
                aria-label={`Nối với “${l}”`}
              >
                <option value="">– Chọn –</option>
                {item.rights.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      );
    }
    case "ORDER":
      return <Order item={item} value={(Array.isArray(answers[item.id]) ? answers[item.id] : []) as string[]} onChange={(v) => set(item.id, v)} />;
    case "READING":
      return (
        <div className="flex flex-col gap-4">
          <div className="max-h-[50vh] overflow-y-auto whitespace-pre-line rounded-2xl bg-slate-50 p-4 text-[15px] leading-relaxed">{item.passage}</div>
          {item.questions.map((q, j) => (
            <div key={q.id} className="border-t border-slate-100 pt-3" data-testid={`item-${q.id}`}>
              <p className="mb-1 text-xs font-bold text-ink-muted">Câu hỏi {j + 1}</p>
              {q.kind === "MCQ" ? <Choice q={q} value={answers[q.id]} onChange={(v) => set(q.id, v)} /> : <Gap q={q} value={answers[q.id]} onChange={(v) => set(q.id, v)} />}
            </div>
          ))}
        </div>
      );
    case "ESSAY": {
      const v = typeof answers[item.id] === "string" ? (answers[item.id] as string) : "";
      const n = countWords(v);
      return (
        <div className="flex flex-col gap-2">
          <p className="whitespace-pre-line font-semibold">{item.prompt}</p>
          <textarea
            className="field min-h-40"
            value={v}
            onChange={(e) => set(item.id, e.target.value)}
            maxLength={8000}
            aria-invalid={Boolean(error)}
            aria-label="Bài viết của em"
          />
          <p className={`text-xs ${item.minWords && n < item.minWords ? "text-amber-700" : "text-ink-muted"}`}>
            {n} từ{item.minWords ? ` • tối thiểu ${item.minWords} từ` : ""} • tối đa {item.maxPoints} điểm, thầy cô chấm
          </p>
          {error && <p className="text-xs font-bold text-red-700">{error}</p>}
        </div>
      );
    }
  }
}

function Choice({ q, value, onChange }: { q: PublicSub | Extract<PublicItem, { kind: "MCQ" }>; value: Answer | undefined; onChange: (v: number) => void }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 whitespace-pre-line font-semibold">{q.prompt}</legend>
      {(q.options ?? []).map((o, i) => (
        <label key={i} className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border px-3 py-2 text-sm ${value === i ? "border-aurora-blue bg-blue-50 font-bold" : "border-slate-200"}`}>
          <input type="radio" name={q.id} checked={value === i} onChange={() => onChange(i)} className="h-4 w-4 accent-aurora-blue" />
          <span>{o}</span>
        </label>
      ))}
    </fieldset>
  );
}

function Gap({ q, value, onChange }: { q: { id: string; prompt: string }; value: Answer | undefined; onChange: (v: string) => void }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="whitespace-pre-line font-semibold">{q.prompt}</span>
      <input className="field" value={typeof value === "string" ? value : ""} onChange={(e) => onChange(e.target.value)} maxLength={300} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="Nhập câu trả lời" />
    </label>
  );
}

/** Sắp xếp câu: chạm mảnh để đưa vào câu; chạm mảnh trong câu để trả lại. Không cần kéo thả (dễ dùng trên điện thoại). */
function Order({ item, value, onChange }: { item: Extract<PublicItem, { kind: "ORDER" }>; value: string[]; onChange: (v: string[]) => void }) {
  // Mảnh còn lại = tất cả trừ các mảnh đã chọn (theo số lần xuất hiện)
  const remaining = [...item.tokens];
  for (const v of value) {
    const k = remaining.indexOf(v);
    if (k >= 0) remaining.splice(k, 1);
  }
  return (
    <div className="flex flex-col gap-3">
      <p className="font-semibold">{item.prompt || "Sắp xếp các từ thành câu đúng"}</p>
      <div className="flex min-h-14 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 p-2" aria-label="Câu của em">
        {value.length === 0 && <span className="px-1 text-xs text-ink-muted">Chạm các từ bên dưới theo đúng thứ tự</span>}
        {value.map((t, i) => (
          <button key={`${t}-${i}`} type="button" className="rounded-xl bg-aurora-blue px-3 py-2 text-sm font-bold text-white" onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label={`Bỏ “${t}”`}>
            {t}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {remaining.map((t, i) => (
          <button key={`${t}-${i}`} type="button" className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold" onClick={() => onChange([...value, t])}>
            {t}
          </button>
        ))}
        {value.length > 0 && (
          <button type="button" className="btn-ghost" onClick={() => onChange([])}>
            <Undo2 className="h-4 w-4" aria-hidden /> Làm lại
          </button>
        )}
      </div>
    </div>
  );
}

function givenText(r: ItemResult): string {
  if (r.givenLabel) return r.givenLabel;
  if (r.given === null || r.given === undefined || r.given === "") return "(bỏ trống)";
  if (Array.isArray(r.given)) return r.given.map((g) => g || "…").join(r.kind === "MATCH" ? "; " : " ");
  return String(r.given);
}

export function ResultView({ attempt, onRetry, forTeacher = false }: { attempt: AttemptView; onRetry?: () => void; forTeacher?: boolean }) {
  const pct = attempt.maxScore ? Math.round((attempt.total / attempt.maxScore) * 100) : 0;
  const cheer = pct >= 80 ? "Xuất sắc! Em nắm bài rất chắc." : pct >= 50 ? "Khá tốt! Xem lại các câu sai để tiến bộ hơn nhé." : "Không sao cả – mỗi lần sai là một lần học. Đọc lời giải rồi thử lại nhé!";
  return (
    <div className="flex flex-col gap-4" data-testid="lesson-result">
      <div className="card flex flex-col gap-2 p-5 text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-ink-muted">Kết quả</p>
        <p className="font-headline text-4xl font-extrabold tabular" data-testid="lesson-score">
          {attempt.total}/{attempt.maxScore}
        </p>
        {!forTeacher && <p className="text-sm font-semibold">{cheer}</p>}
        {attempt.essayPending && (
          <p className="mx-auto flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
            <Hourglass className="h-3.5 w-3.5" aria-hidden /> {forTeacher ? "Phần tự luận chưa chấm" : "Phần tự luận đang chờ thầy cô chấm – điểm sẽ cập nhật sau"}
          </p>
        )}
        {attempt.teacherComment && <p className="rounded-2xl bg-blue-50 p-3 text-left text-sm"><b>Thầy cô nhận xét:</b> {attempt.teacherComment}</p>}
      </div>
      <ol className="flex flex-col gap-3">
        {attempt.results.map((r) => (
          <li key={r.id} className={`card p-4 ${r.correct === null ? "" : r.correct ? "border-emerald-200" : "border-red-200"}`}>
            <p className="flex items-start gap-2 text-sm font-semibold">
              {r.correct === null ? <Hourglass className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-label="Chờ chấm" /> : r.correct ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-label="Đúng" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-label="Chưa đúng" />}
              <span className="whitespace-pre-line">{r.prompt}</span>
              <span className="ml-auto shrink-0 font-mono text-xs tabular">{r.correct === null ? `–/${r.maxPoints}` : `${r.points}/${r.maxPoints}`}</span>
            </p>
            <p className="mt-1 text-sm"><span className="text-ink-muted">{forTeacher ? "Học sinh trả lời:" : "Em trả lời:"}</span> {givenText(r)}</p>
            {r.correct === false && r.expected && <p className="text-sm"><span className="text-ink-muted">Đáp án:</span> <b>{r.expected}</b></p>}
            {r.explanationVi && <p className="mt-1 rounded-xl bg-slate-50 p-2 text-sm">{r.explanationVi}</p>}
          </li>
        ))}
      </ol>
      {onRetry && (
        <button type="button" className="btn-ghost self-center" onClick={onRetry}>
          <RotateCcw className="h-4 w-4" aria-hidden /> Làm lại bài
        </button>
      )}
    </div>
  );
}

function PastAttempts({ attempts }: { attempts: AttemptView[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const shown = attempts.find((a) => a.id === open);
  return (
    <details className="card p-4">
      <summary className="cursor-pointer text-sm font-bold">Các lần em đã làm ({attempts.length})</summary>
      <ul className="mt-3 flex flex-col gap-2">
        {attempts.map((a) => (
          <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <span>{fmt.format(new Date(a.createdAt))}</span>
            <span className="font-mono font-bold tabular">
              {a.total}/{a.maxScore}
              {a.essayPending ? " • chờ chấm tự luận" : ""}
            </span>
            <button type="button" className="btn-ghost" onClick={() => setOpen(open === a.id ? null : a.id)}>
              {open === a.id ? "Ẩn" : "Xem lại"}
            </button>
          </li>
        ))}
      </ul>
      {shown && (
        <div className="mt-4">
          <ResultView attempt={shown} />
        </div>
      )}
    </details>
  );
}
