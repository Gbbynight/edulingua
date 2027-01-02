"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { applyBulk, applySuggestion, bulkList, contentFromStruct, isStale, verdict, type Verdict } from "@/lib/teacher-exam/ai/apply";
import { TASK_VI, type AiOptions, type AiTask, type Scope, type Suggestion } from "@/lib/teacher-exam/ai/model";
import { structJobs } from "@/lib/teacher-exam/ai/plan";
import { allQuestions, type OriginalDoc } from "@/lib/teacher-exam/model";
import { errorText } from "@/lib/teacher-exam/upload-client";
import type { Budget } from "@/server/services/ai-budget.service";
import type { AiPlan } from "@/server/services/teacher-exam-ai.service";
import type { ExamDraft } from "./useExamDraft";

type Ask = { task: AiTask; scope: Scope; plan: AiPlan };
type Run = { ask: Ask; options: AiOptions; done: number; total: number; working: boolean; stopping: boolean; failed: string[][]; skipped: number; missed: number; error: string | null };
export type Item = { s: Suggestion; v: Exclude<Verdict, null> };
/** Lỗi khiến các lượt sau chắc chắn cũng hỏng: dừng luôn, không thử tiếp. */
const FATAL = /^AI_(BUDGET|OFF|KEY|CREDIT|REJECTED|CHANGED)$/;
const ORDER = { CONFLICT: 0, DOUBT: 1, OFFER: 2 } as const;

/** Mọi thao tác AI của trang soạn đề. AI chỉ tạo gợi ý; đề chỉ đổi trong `accept…` khi giáo viên bấm. */
export function useAi(examId: string, draft: ExamDraft, original: readonly OriginalDoc[]) {
  const base = `/api/v1/teacher/exams/${examId}/ai`;
  const [info, setInfo] = useState<{ ready: boolean; budget: Budget } | null>(null);
  const [down, setDown] = useState(false);
  const [list, setList] = useState<Suggestion[]>([]);
  const [ask, setAsk] = useState<Ask | null>(null);
  const [run, setRun] = useState<Run | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const stop = useRef(false);
  const { content } = draft.draft;
  const { save, edit } = draft;

  useEffect(() => {
    let on = true;
    apiFetch<{ ready: boolean; budget: Budget; suggestions: Suggestion[] }>(base)
      .then((r) => {
        if (!on) return;
        setInfo(r);
        setList(r.suggestions);
      })
      .catch(() => on && setDown(true));
    return () => {
      on = false;
      stop.current = true;
    };
  }, [base]);

  const start = useCallback(
    async (task: AiTask, scope: Scope = null) => {
      setErr(null);
      setNote(null);
      setRun(null);
      setAsk(null);
      setBusy(true);
      try {
        if (!(await save())) return setErr("Đề chưa lưu được nên chưa nhờ AI được. Hãy đợi lưu xong rồi bấm lại.");
        const plan = await apiFetch<AiPlan>(`${base}/plan`, { method: "POST", json: { task, scope } });
        if (!plan.questions && !plan.cached.length && !plan.chunks.length)
          return setNote(plan.unable.length ? `AI không đọc được câu ${plan.unable.slice(0, 15).join(", ")}${plan.unable.length > 15 ? "…" : ""}: câu có hình, bài nghe chưa có lời, câu trống hoặc phần quá dài.` : `${TASK_VI[task]}: không có câu nào cần làm.`);
        setAsk({ task, scope, plan });
      } catch (e) {
        setErr(errorText(e));
      } finally {
        setBusy(false);
      }
    },
    [base, save],
  );

  const work = useCallback(
    async (a: Ask, options: AiOptions, chunks: string[][]) => {
      stop.current = false;
      setAsk(null);
      setErr(null);
      const queue = [...chunks];
      const failed: string[][] = [];
      let done = 0, skipped = 0, missed = 0, downs = 0, error: string | null = null;
      const show = (working: boolean) => setRun({ ask: a, options, done, total: chunks.length, working, stopping: stop.current, failed: [...failed], skipped, missed, error });
      show(true);
      const worker = async () => {
        for (;;) {
          const targets = stop.current ? undefined : queue.shift();
          if (!targets) return;
          try {
            const r = await apiFetch<{ suggestions: Suggestion[]; missed: number; budget: Budget }>(`${base}/run`, { method: "POST", json: { task: a.task, scope: a.scope, targets, options } });
            setList((l) => [...l.filter((x) => !r.suggestions.some((y) => y.kind === x.kind && y.target === x.target)), ...r.suggestions]);
            setInfo((i) => i && { ...i, budget: r.budget });
            missed += r.missed;
            done++;
          } catch (e) {
            error = errorText(e);
            const code = e instanceof ClientApiError ? e.code : "";
            if (code === "AI_TOO_LONG") skipped++; // làm lại cũng không xong, chỉ tốn thêm tiền
            else failed.push(targets);
            // Dịch vụ AI sập thì dừng sớm: lượt treo giữa chừng vẫn bị tính tiền
            if (FATAL.test(code) || (code === "AI_DOWN" && ++downs >= 2)) stop.current = true;
          }
          show(true);
        }
      };
      await Promise.all([worker(), worker()]);
      failed.push(...queue);
      show(false);
    },
    [base],
  );
  const confirm = (options: AiOptions) => ask && void work(ask, options, [...(ask.plan.cached.length ? [ask.plan.cached] : []), ...ask.plan.chunks]);
  const retry = () => run && void work(run.ask, run.options, run.failed);
  const halt = () => {
    stop.current = true;
    setRun((r) => r && { ...r, stopping: true });
  };

  const mark = (ids: string[], state: "ACCEPTED" | "REJECTED") => {
    setList((l) => l.map((s) => (ids.includes(s.id) ? { ...s, state } : s)));
    // Chưa ghi được cũng không sao: đề đã lưu riêng, lần sau gợi ý chỉ hiện lại
    void apiFetch(`${base}/suggestions`, { method: "PATCH", json: { ids, state } }).catch(() => undefined);
  };
  const accept = (s: Suggestion) => {
    if (isStale(draft.draft.content, s)) return setErr("Câu này vừa được sửa nên gợi ý cũ không còn dùng được.");
    edit((d) => ({ ...d, content: applySuggestion(d.content, s) }));
    mark([s.id], "ACCEPTED");
  };
  const acceptAll = () => {
    const { content: next, used } = applyBulk(draft.draft.content, view.safe);
    if (!used.length) return;
    edit((d) => ({ ...d, content: next }));
    mark(used.map((s) => s.id), "ACCEPTED");
  };
  const reject = (s: Suggestion) => mark([s.id], "REJECTED");

  const view = useMemo(() => {
    const pending = list.filter((s) => s.state === "PENDING" && s.kind !== "STRUCT");
    const place = new Map(allQuestions(content).map((q, i) => [q.id, i]));
    const fresh = pending.filter((s) => !isStale(content, s));
    const items: Item[] = fresh.flatMap((s) => {
      const v = verdict(content, s);
      return v ? [{ s, v }] : [];
    });
    items.sort((a, b) => ORDER[a.v] - ORDER[b.v] || place.get(a.s.target)! - place.get(b.s.target)!);
    const agreed = list.filter((s) => s.kind === "SOLVE" && !isStale(content, s) && verdict(content, s) === null).length;
    return { items, agreed, stale: pending.filter((s) => place.has(s.target)).length - fresh.length, safe: bulkList(content, items.map((i) => i.s)) };
  }, [list, content]);

  /** Cấu trúc AI nhận diện: chỉ dùng được khi đủ mọi khúc của đúng bản gốc đang có. */
  const struct = useMemo(() => {
    const parts = list.filter((s): s is Extract<Suggestion, { kind: "STRUCT" }> => s.kind === "STRUCT" && s.state === "PENDING");
    if (!parts.length) return null;
    const jobs = structJobs([...original]);
    const ordered = jobs.map((j) => parts.find((p) => p.target === j.target && p.hash === j.hash));
    if (!jobs.length || ordered.some((p) => !p)) return null;
    const made = ordered.map((p) => p!);
    return { ids: made.map((p) => p.id), groups: made.reduce((n, p) => n + p.payload.groups.filter((g) => !g.continues).length, 0), questions: made.reduce((n, p) => n + p.payload.groups.reduce((m, g) => m + g.questions.length, 0), 0), parts: made.map((p) => p.payload) };
  }, [list, original]);
  const acceptStruct = () => {
    if (!struct) return;
    try {
      const made = contentFromStruct(struct.parts, draft.draft.content);
      edit((d) => ({ ...d, content: made }));
      mark(struct.ids, "ACCEPTED");
    } catch {
      setErr("Kết quả AI nhận diện vượt mức cho phép của một đề (300 câu, 80 phần). Hãy tách đề thành file nhỏ hơn.");
    }
  };
  const rejectStruct = () => struct && mark(struct.ids, "REJECTED");

  return { info, down, busy, ask, run, note, err, list, view, struct, start, confirm, cancel: () => setAsk(null), retry, halt, closeRun: () => setRun(null), accept, acceptAll, reject, acceptStruct, rejectStruct };
}
export type Ai = ReturnType<typeof useAi>;
