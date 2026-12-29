"use client";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Eye, RotateCcw, XCircle } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { acceptedLabels, answerLabel, correctLabel } from "@/lib/exam-labels";
import { MarkedText, PromptText, StructureText } from "@/components/ui/MarkedText";
import { ExplanationDetailView } from "@/components/exam/ExplanationDetail";
import { GroupSummary } from "@/components/exam/GroupSummary";
import type { ExplanationDetail } from "@/server/db/schema";
import type { PracticeFeedback, PracticeView } from "@/server/services/exam-practice.service";

type Group = PracticeView["groups"][number];
type Question = Group["questions"][number];
type Given = string | number | null;
type Done = { given: Given; fb: PracticeFeedback };
type Saved = Record<string, Done>;

const messageOf = (e: unknown) =>
  e instanceof ClientApiError ? (e.code === "NETWORK" ? "Mất kết nối – chưa kiểm tra được. Em kiểm tra mạng rồi bấm lại nhé." : e.message) : "Có lỗi xảy ra, em thử lại nhé.";

/**
 * Luyện từng câu: mỗi bài một thẻ; đáp án, giải thích, bản dịch, phát âm của câu nào chỉ tải về khi kiểm tra câu đó.
 * Phần đã làm lưu trên máy theo tài khoản (sessionStorage – đóng thẻ trình duyệt là hết), chỉ để tải lại trang không mất bài.
 */
export function PracticeSession({ view, userId }: { view: PracticeView; userId: string }) {
  const key = `edulingua.practice.${userId}.${view.set.code}`;
  const heading = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(0);
  const [done, setDone] = useState<Saved>({});
  const [confirmRedo, setConfirmRedo] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, Given>>({});

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- khôi phục một lần sau khi trang đã hydrate
      if (raw) setDone((JSON.parse(raw) as Saved | null) ?? {});
    } catch {
      /* không đọc được bộ nhớ trình duyệt – bắt đầu từ đầu */
    }
  }, [key]);
  /** Chỉ ghi khi học sinh kiểm tra câu hoặc làm lại bài – không ghi đè phần đã lưu lúc mới mở trang. */
  function update(change: (d: Saved) => Saved) {
    setDone((d) => {
      const next = change(d);
      try {
        sessionStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* bộ nhớ đầy hoặc bị chặn – vẫn luyện được */
      }
      return next;
    });
  }

  const group = view.groups[active];
  const checked = (g: Group) => g.questions.filter((q) => done[q.id]).length;
  const right = group.questions.filter((q) => done[q.id]?.fb.correct).length;
  const complete = checked(group) === group.questions.length;

  function choose(i: number) {
    setActive(i);
    setConfirmRedo(false);
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }
  function redo() {
    if (!confirmRedo) return setConfirmRedo(true);
    setConfirmRedo(false);
    const other = <T,>(d: Record<string, T>) => Object.fromEntries(Object.entries(d).filter(([id]) => !group.questions.some((q) => q.id === id)));
    update(other);
    setDrafts(other);
    window.scrollTo({ top: 0 });
    heading.current?.focus({ preventScroll: true });
  }

  return (
    <div className="flex flex-col gap-5" data-testid="practice-session">
      <nav aria-label="Chọn bài" className="flex flex-wrap gap-2" data-testid="practice-tabs">
        {view.groups.map((g, i) => (
          <button key={g.id} type="button" onClick={() => choose(i)} aria-current={i === active ? "true" : undefined}
            className={`min-h-11 rounded-xl border-2 px-3 text-sm font-bold ${i === active ? "border-aurora-blue bg-aurora-blue text-white" : "border-slate-300 bg-white text-ink"}`}>
            {g.title.split(".")[0]} <span className="tabular">({checked(g)}/{g.questions.length})</span>
          </button>
        ))}
      </nav>

      <section className="flex flex-col gap-2 rounded-3xl bg-white p-5 shadow-sm">
        <h2 ref={heading} tabIndex={-1} className="font-headline text-xl font-extrabold outline-none">{group.title}</h2>
        <p className="text-base">{group.instructions}</p>
        <p className="text-sm font-bold text-ink-muted tabular" role="status" data-testid="practice-progress">
          Đã kiểm tra {checked(group)}/{group.questions.length} câu · đúng {right}
        </p>
        {group.passage && <p className="de-thi mt-2 whitespace-pre-line rounded-2xl bg-slate-50 p-4 text-lg leading-relaxed" lang="en">{group.passage}</p>}
      </section>

      <ol className="de-thi flex flex-col gap-4">
        {group.questions.map((q, i) => (
          <PracticeQuestion key={q.id} code={view.set.code} q={q} n={i + 1} done={done[q.id]} draft={drafts[q.id] ?? null}
            onDraft={(v) => setDrafts((d) => ({ ...d, [q.id]: v }))} onDone={(d) => update((s) => ({ ...s, [q.id]: d }))} />
        ))}
      </ol>

      {complete ? (
        <SummaryLoader key={group.id} code={view.set.code} groupId={group.id} />
      ) : (
        <p className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-ink-muted" data-testid="summary-locked">Còn {group.questions.length - checked(group)} câu chưa kiểm tra. Kiểm tra hết để xem giải thích chi tiết toàn bài.</p>
      )}
      <div className="flex flex-wrap gap-2">
        {active + 1 < view.groups.length && <button type="button" className="btn-primary" onClick={() => choose(active + 1)} data-testid="practice-next-group">Sang {view.groups[active + 1].title.split(".")[0]}</button>}
        {checked(group) > 0 && <button type="button" className="btn-ghost" onClick={redo} data-testid="practice-redo"><RotateCcw className="h-4 w-4" aria-hidden /> {confirmRedo ? "Bấm lần nữa để xóa phần đã làm" : "Làm lại bài này"}</button>}
      </div>
    </div>
  );
}

function PracticeQuestion({ code, q, n, done, draft, onDraft, onDone }: { code: string; q: Question; n: number; done?: Done; draft: Given; onDraft: (v: Given) => void; onDone: (d: Done) => void }) {
  const result = useRef<HTMLParagraphElement>(null);
  const justChecked = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const given: Given = typeof draft === "string" ? draft.trim() || null : draft;
  const fb = done?.fb;
  const picked = done ? done.given : given;

  // Nút "Kiểm tra" biến mất sau khi chấm → đưa tiêu điểm bàn phím/trình đọc màn hình tới dòng kết quả
  useEffect(() => {
    if (fb && justChecked.current) {
      justChecked.current = false;
      result.current?.focus({ preventScroll: true });
    }
  }, [fb]);

  async function send(value: Given) {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const r = await apiFetch<{ feedback: PracticeFeedback }>(`/api/v1/exams/${encodeURIComponent(code)}/practice`, { method: "POST", json: { questionId: q.id, given: value } });
      justChecked.current = true;
      onDone({ given: value, fb: r.feedback });
    } catch (e) {
      setError(messageOf(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className={`flex flex-col gap-4 rounded-3xl border-l-[6px] bg-white p-5 shadow-sm ${fb ? (fb.correct ? "border-l-emerald-600" : "border-l-red-600") : "border-l-slate-200"}`} data-testid="practice-question">
      <p id={`p-${q.id}`} className="whitespace-pre-line text-xl font-semibold leading-normal"><span className="font-sans text-base font-bold text-aurora-blue">Câu {n}.</span> <PromptText text={q.prompt} /></p>
      {q.type === "MCQ" && q.options ? (
        <div className="relative grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-labelledby={`p-${q.id}`}>
          {q.options.map((_, i) => {
            const chosen = picked === i;
            const isRight = fb?.answer.correctIndex === i;
            return (
              <label key={i} data-testid="practice-option"
                className={`flex min-h-12 items-center rounded-xl px-4 py-2 text-left text-lg has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-aurora-blue ${fb ? "" : "cursor-pointer"} ${fb ? (isRight ? "border-2 border-emerald-600 bg-emerald-50 font-bold text-emerald-900" : chosen ? "border-2 border-red-600 bg-red-50 font-bold text-red-800" : "border border-slate-200 bg-slate-50") : chosen ? "border-2 border-aurora-blue bg-blue-50 font-bold text-aurora-blue" : "border border-slate-200 bg-slate-50 hover:border-aurora-blue"}`}>
                <input type="radio" name={q.id} className="sr-only" checked={chosen} disabled={!!fb || busy} onChange={() => onDraft(i)} />
                <MarkedText text={answerLabel(q.options, i)} />
              </label>
            );
          })}
        </div>
      ) : (
        <input aria-labelledby={`p-${q.id}`} className="field min-h-12 text-lg" value={String((done ? done.given : draft) ?? "")} placeholder={done ? "(em chưa trả lời)" : "Câu trả lời của em"} disabled={!!fb || busy} lang="en"
          onChange={(e) => onDraft(e.target.value.slice(0, 200))} onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && given !== null && void send(given)} autoComplete="off" autoCapitalize="none" spellCheck={false} data-testid="practice-input" />
      )}
      {error && <p role="alert" className="rounded-xl bg-error-container px-3 py-2 font-sans text-sm text-on-error-container">{error}</p>}
      {fb ? (
        <div className="flex flex-col gap-3" data-testid="practice-feedback" data-correct={fb.correct}>
          <p ref={result} tabIndex={-1} className={`flex items-center gap-2 font-sans text-lg outline-none font-extrabold ${fb.correct ? "text-emerald-800" : "text-red-800"}`}>
            {fb.correct ? <CheckCircle2 className="h-6 w-6" aria-hidden /> : <XCircle className="h-6 w-6" aria-hidden />}
            {fb.correct ? "Đúng rồi!" : done?.given === null ? "Em đã xem đáp án" : "Chưa đúng"}
          </p>
          <p>Đáp án đúng: <strong className="text-success"><MarkedText text={fb.answer.accepted ? acceptedLabels(fb.answer.accepted).slice(0, 3).join(" / ") : correctLabel(q.options, fb.answer)} /></strong></p>
          <p className="rounded-xl bg-slate-50 px-4 py-3">💡 <StructureText text={fb.explanationVi} /></p>
          <ExplanationDetailView detail={fb.detail} options={q.options} />
        </div>
      ) : (
        <div className="flex flex-wrap gap-2 font-sans">
          <button type="button" className="btn-primary" disabled={given === null || busy} onClick={() => void send(given)} data-testid="practice-check">{busy ? "Đang kiểm tra…" : "Kiểm tra"}</button>
          <button type="button" className="btn-ghost" disabled={busy} onClick={() => void send(null)} data-testid="practice-reveal"><Eye className="h-4 w-4" aria-hidden /> Xem đáp án</button>
        </div>
      )}
    </li>
  );
}

function SummaryLoader({ code, groupId }: { code: string; groupId: string }) {
  const [notes, setNotes] = useState<ExplanationDetail["groupNotes"] | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [tries, setTries] = useState(0);
  useEffect(() => {
    let alive = true;
    apiFetch<{ notes: ExplanationDetail["groupNotes"] | null }>(`/api/v1/exams/${encodeURIComponent(code)}/practice/summary?groupId=${groupId}`)
      .then((r) => alive && setNotes(r.notes))
      .catch((e) => alive && setError(messageOf(e)));
    return () => {
      alive = false;
    };
  }, [code, groupId, tries]);
  if (error)
    return (
      <div role="alert" className="flex flex-wrap items-center gap-3 rounded-2xl bg-error-container p-4 text-sm text-on-error-container">
        Chưa tải được phần giải thích toàn bài. <button type="button" className="btn-ghost" onClick={() => { setError(null); setTries((t) => t + 1); }}>Thử lại</button>
      </div>
    );
  if (notes === undefined) return <p role="status" className="p-4 text-sm text-ink-muted">Đang tải giải thích toàn bài…</p>;
  return <GroupSummary notes={notes} />;
}
