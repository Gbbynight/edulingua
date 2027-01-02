"use client";
import { memo, useCallback, useMemo, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, ListFilter, Pencil, Sparkles, Plus, Redo2, Undo2, XCircle } from "lucide-react";
import { MarkedText } from "@/components/ui/MarkedText";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import * as E from "@/lib/teacher-exam/edit";
import { missingAnswer, type ExamReport, type Issue } from "@/lib/teacher-exam/check-exam";
import { rescale, spreadAll, spreadMissing } from "@/lib/teacher-exam/points";
import { applyTemplatePoints, TEMPLATES } from "@/lib/teacher-exam/templates";
import { fmtPoints, isChoice, LETTERS, PARTS, PART_VI, Q_TYPES, TYPE_VI, type ExamContent, type Group, type OriginalDoc, type Part, type QType, type Question } from "@/lib/teacher-exam/model";
import type { ExamFileView } from "@/server/services/teacher-exam.service";
import { AiPanel, type AskAi } from "./AiPanel";
import { ExamAudio, ExamImage, groupAudio, PassageView } from "./media";
import { GroupEditor } from "./GroupEditor";
import { OriginalPane } from "./OriginalPane";
import { QuestionEditor } from "./QuestionEditor";
import { useAi } from "./useAi";
import type { ExamDraft } from "./useExamDraft";

type Props = { examId: string; draft: ExamDraft; report: ExamReport; original: OriginalDoc[]; files: ExamFileView[]; upload: (f: File) => Promise<ExamFileView | null> };

export function ReviewStep({ examId, draft, report, original, files, upload }: Props) {
  const { content, meta } = draft.draft;
  const [onlyIssues, setOnlyIssues] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [pane, setPane] = useState<"result" | "original">("result");
  const [adding, setAdding] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const { edit } = draft;
  const change = useCallback((f: (c: ExamContent) => ExamContent, tag?: string) => edit((d) => {
    const c = f(d.content);
    return c === d.content ? d : { ...d, content: c };
  }, tag), [edit]);
  const show = (id: string) => requestAnimationFrame(() => root.current?.querySelector(`[data-id="${CSS.escape(id)}"]`)?.scrollIntoView({ block: "center" }));
  const open = useCallback((id: string) => {
    setEditing(id);
    setSelected(id);
  }, []);
  const ai = useAi(examId, draft, original);
  const askAi = ai.info?.ready && !ai.busy && !ai.run?.working ? ai.start : undefined;
  const todo = report.missing + report.review;
  // Câu đang sửa vẫn hiện dù vừa hết lỗi, để không biến mất giữa lúc gõ
  const visible = (q: Question) => !onlyIssues || q.id === editing || q.id === selected || report.issues.get(q.id)!.length > 0;
  const focus = useMemo(() => content.groups.flatMap((g): (Question | Group)[] => [g, ...g.questions]).find((x) => x.id === selected)?.src, [content, selected]);
  const hsg = TEMPLATES.find((t) => t.key === "HSG105")!;
  const hsgPoints = useMemo(() => applyTemplatePoints(content, hsg), [content, hsg]);
  const offPoints = report.total > 0 && (report.noPoints > 0 || Math.abs(report.points - meta.scale) > 0.011);
  const hasOriginal = original.length > 0;
  const tool = "btn-ghost min-h-11 px-3 py-2 text-sm";

  const actionsFor = (q: Question) => ({
    patch: (f: (x: Question) => Question, tag?: string) => change((c) => E.patchQuestion(c, q.id, f), tag),
    duplicate: () => {
      const r = E.duplicateQuestion(content, q.id);
      change(() => r.content);
      open(r.id);
      show(r.id);
    },
    remove: () => {
      change((c) => E.removeQuestion(c, q.id));
      setEditing(null);
    },
    move: (d: -1 | 1) => {
      change((c) => E.moveQuestion(c, q.id, d));
      show(q.id);
    },
    moveTo: (g: string) => {
      change((c) => E.moveToGroup(c, q.id, g));
      show(q.id);
    },
    merge: () => {
      const g = content.groups.find((x) => x.questions.some((y) => y.id === q.id))!;
      const prev = g.questions[g.questions.findIndex((y) => y.id === q.id) - 1];
      change((c) => E.mergeWithPrevious(c, q.id));
      if (prev) open(prev.id);
    },
    split: (at: number) => {
      const r = E.splitQuestion(content, q.id, at);
      if (!r) return;
      change(() => r.content);
      open(r.id);
      show(r.id);
    },
    close: () => setEditing(null),
  });

  return (
    <div ref={root} className="flex flex-col gap-4">
      <section className="card flex flex-col gap-3 p-4 sm:p-5" aria-labelledby="sum-h" data-testid="exam-summary">
        <h2 id="sum-h" className="font-headline text-xl font-bold">{report.total ? `Đề có ${report.total} câu hỏi` : "Đề chưa có câu hỏi"}</h2>
        {report.total > 0 && (
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-base">
            <Stat ok text={`${report.ok} câu đầy đủ`} />
            {report.missing > 0 && <Stat text={`${report.missing} câu thiếu đáp án`} />}
            {report.review > 0 && <Stat text={`${report.review} câu cần kiểm tra`} />}
            {report.audioGroups > 0 && <Stat ok text={`${report.audioGroups} bài nghe`} />}
            {report.passages > 0 && <Stat ok text={`${report.passages} đoạn đọc hiểu`} />}
            <Stat ok={!offPoints} text={`Tổng ${fmtPoints(report.points)} trên ${fmtPoints(meta.scale)} điểm${report.noPoints ? `, ${report.noPoints} câu chưa có điểm` : ""}`} />
          </ul>
        )}
        {[...content.notes.map((t, i) => ({ t, i })), ...report.general.map((t) => ({ t, i: -1 }))].length > 0 && (
          <ul className="flex flex-col gap-1.5 text-sm">
            {report.general.map((t) => <li key={t} className="rounded-xl bg-warning-container px-3 py-2 text-on-warning-container">{t}</li>)}
            {content.notes.map((t, i) => (
              <li key={t} className="flex items-start gap-2 rounded-xl bg-info-container px-3 py-2 text-on-info-container">
                <span className="min-w-0 flex-1 break-words">{t}</span>
                <button type="button" className="shrink-0 font-bold underline-offset-4 hover:underline" onClick={() => change((c) => ({ ...c, notes: c.notes.filter((_, k) => k !== i) }))}>Đã xem</button>
              </li>
            ))}
          </ul>
        )}
        <div className="flex flex-wrap gap-2">
          {(todo > 0 || onlyIssues) && (
            <button type="button" aria-pressed={onlyIssues} className={onlyIssues ? "btn-primary min-h-11 px-4 py-2 text-sm" : "btn-quest min-h-11 px-4 py-2 text-sm"} onClick={() => { setOnlyIssues(!onlyIssues); setSelected(onlyIssues ? null : (content.groups.flatMap((g) => g.questions).find((q) => report.issues.get(q.id)!.length)?.id ?? null)); setEditing(null); }} data-testid="only-issues">
              <ListFilter className="h-4 w-4" aria-hidden /> {onlyIssues ? "Xem tất cả câu" : `Chỉ xem câu cần sửa (${todo})`}
            </button>
          )}
          <button type="button" className={tool} disabled={!draft.canUndo} onClick={draft.undo} data-testid="undo"><Undo2 className="h-4 w-4" aria-hidden /> Hoàn tác</button>
          {draft.canRedo && <button type="button" className={tool} onClick={draft.redo}><Redo2 className="h-4 w-4" aria-hidden /> Làm lại</button>}
          {report.total > 0 && <ConfirmAction question="Đánh lại số câu 1, 2, 3… từ đầu đến cuối?" confirmLabel="Đánh lại số" onConfirm={() => change(E.renumber)} className={tool}>Đánh lại số câu</ConfirmAction>}
        </div>
        {offPoints && (
          <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-nen p-3">
            <span className="text-sm font-bold">Chỉnh điểm nhanh:</span>
            {report.noPoints > 0 && spreadMissing(content, meta.scale) && <button type="button" className={tool} onClick={() => change((c) => spreadMissing(c, meta.scale) ?? c)}>Chia phần còn lại cho câu chưa có điểm</button>}
            <button type="button" className={tool} onClick={() => change((c) => spreadAll(c, meta.scale))} data-testid="spread-points">Chia đều {fmtPoints(meta.scale)} điểm</button>
            {!report.noPoints && report.points > 0 && <button type="button" className={tool} onClick={() => change((c) => rescale(c, meta.scale) ?? c)}>Giữ tỉ lệ, đổi về thang {fmtPoints(meta.scale)}</button>}
          </div>
        )}
        {hsgPoints && !E.sameJson(hsgPoints, content) && (
          <button type="button" className={`${tool} self-start`} onClick={() => draft.edit((d) => ({ meta: { ...d.meta, scale: 20 }, content: hsgPoints }))}>Dùng thang điểm đề HSG 105 câu (20 điểm)</button>
        )}
      </section>

      <AiPanel ai={ai} examId={examId} content={content} canRead={original.some((d) => d.role === "EXAM" && d.lines.length > 0)} onOpen={(id) => { setOnlyIssues(false); setPane("result"); open(id); show(id); }} />

      {hasOriginal && (
        <div role="tablist" aria-label="Đối chiếu" className="grid grid-cols-2 gap-1 rounded-2xl bg-surface-container p-1 lg:hidden">
          {(["result", "original"] as const).map((k) => (
            <button key={k} role="tab" type="button" aria-selected={pane === k} className={`min-h-11 rounded-xl text-sm font-bold ${pane === k ? "bg-white text-cham shadow-sm" : "text-ink-muted"}`} onClick={() => setPane(k)}>{k === "result" ? "Kết quả nhận diện" : "Bản gốc"}</button>
          ))}
        </div>
      )}

      <div className={hasOriginal ? "grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : ""}>
        {hasOriginal && (
          <aside className={`lg:sticky lg:top-4 lg:block ${pane === "original" ? "" : "hidden"}`}>
            <h2 className="mb-2 hidden font-headline text-base font-bold lg:block">Bản gốc</h2>
            <OriginalPane docs={original} examId={examId} focus={focus} />
          </aside>
        )}
        <div className={`flex min-w-0 flex-col gap-6 ${hasOriginal && pane === "original" ? "hidden lg:flex" : ""}`}>
          {onlyIssues && todo === 0 && <p role="status" className="card flex items-center gap-2 p-4 font-bold text-success"><CheckCircle2 className="h-5 w-5" aria-hidden /> Không còn câu nào cần sửa.</p>}
          {content.groups.map((g, gi) => {
            const list = g.questions.filter(visible);
            if (onlyIssues && !list.length) return null;
            return (
              <section key={g.id} data-id={g.id} className="flex flex-col gap-3" aria-label={g.title || `Phần ${gi + 1}`} data-testid="exam-group">
                {editing === g.id ? (
                  <GroupEditor g={g} examId={examId} files={files} upload={upload} patch={(f, tag) => change((c) => E.patchGroup(c, g.id, f), tag)} move={(d) => { change((c) => E.moveGroup(c, g.id, d)); show(g.id); }} remove={() => { change((c) => E.removeGroup(c, g.id)); setEditing(null); }} close={() => setEditing(null)} />
                ) : (
                  <GroupHead g={g} index={gi} examId={examId} onEdit={() => open(g.id)} askAi={askAi} />
                )}
                {list.map((q) =>
                  editing === q.id ? (
                    <div key={q.id} data-id={q.id}>
                      <IssueList issues={report.issues.get(q.id)!} onClear={q.notes.length ? () => change((c) => E.patchQuestion(c, q.id, (x) => ({ ...x, notes: [] }))) : undefined} />
                      <QuestionEditor q={q} group={g} groups={content.groups} examId={examId} files={files} upload={upload} actions={actionsFor(q)} first={g.questions[0].id === q.id} />
                    </div>
                  ) : (
                    <QuestionCard key={q.id} q={q} examId={examId} issues={report.issues.get(q.id)!} selected={selected === q.id} onOpen={open} onSelect={setSelected} change={change} askAi={askAi} />
                  ),
                )}
                {!onlyIssues && (
                  <AddQuestion last={g.questions.at(-1)?.type ?? (g.part === "WRITING" ? "TEXT" : g.part === "SPEAKING" ? "SPEAKING" : "MCQ")}
                    onAdd={(t) => {
                      const r = E.addQuestion(content, g.id, t);
                      change(() => r.content);
                      open(r.id);
                      show(r.id);
                    }} />
                )}
              </section>
            );
          })}
          {!onlyIssues && (adding ? (
            <div className="card flex flex-wrap items-center gap-2 p-4">
              <span className="w-full font-bold">Phần mới thuộc kĩ năng nào?</span>
              {PARTS.map((p: Part) => (
                <button key={p} type="button" className={tool}
                  onClick={() => {
                    const r = E.addGroup(content, p);
                    change(() => r.content);
                    setAdding(false);
                    open(r.id);
                    show(r.id);
                  }}>{PART_VI[p]}</button>
              ))}
              <button type="button" className="px-3 text-sm font-bold hover:underline" onClick={() => setAdding(false)}>Thôi</button>
            </div>
          ) : (
            <button type="button" className="btn-ghost self-start" onClick={() => setAdding(true)} data-testid="add-group"><Plus className="h-4 w-4" aria-hidden /> Thêm phần mới</button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stat({ ok, text }: { ok?: boolean; text: string }) {
  const Icon = ok ? CheckCircle2 : AlertTriangle;
  return <li className="flex items-center gap-1.5"><Icon className={`h-5 w-5 shrink-0 ${ok ? "text-success" : "text-warning"}`} aria-hidden /> {text}</li>;
}

function GroupHead({ g, index, examId, onEdit, askAi }: { g: Group; index: number; examId: string; onEdit: () => void; askAi?: AskAi }) {
  const src = groupAudio(examId, g);
  return (
    <header className="rounded-2xl border border-outline-variant bg-surface-low p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-bold text-ink-muted">{[g.section, PART_VI[g.part]].filter(Boolean).join(" • ")}</p>
          <h3 className="break-words font-headline text-lg font-bold">{g.title || `Phần ${index + 1}`}</h3>
        </div>
        <div className="flex shrink-0 flex-col items-stretch gap-2 sm:flex-row">
          <button type="button" className="btn-ghost px-3 py-2" onClick={onEdit} data-testid="edit-group"><Pencil className="h-4 w-4" aria-hidden /> Sửa phần</button>
          {askAi && g.questions.length > 0 && <button type="button" className="btn-ghost px-3 py-2" onClick={() => askAi("SIMILAR", { groupId: g.id })} data-testid="ai-group"><Sparkles className="h-4 w-4" aria-hidden /> AI soạn lại phần</button>}
        </div>
      </div>
      {g.instructions && <p className="mt-1 whitespace-pre-line break-words italic"><MarkedText text={g.instructions} /></p>}
      {src && <div className="mt-3"><ExamAudio src={src} label={`Bài nghe của ${g.title || `phần ${index + 1}`}`} /></div>}
      {g.passage.length > 0 && (
        <details className="mt-3">
          <summary className="min-h-11 cursor-pointer py-2 text-sm font-bold text-aurora-blue">Xem đoạn văn, bảng, hình của phần này</summary>
          <div className="de-thi max-h-96 overflow-auto rounded-xl bg-white p-3 text-sm"><PassageView passage={g.passage} examId={examId} /></div>
        </details>
      )}
    </header>
  );
}

function IssueList({ issues, onClear }: { issues: readonly Issue[]; onClear?: () => void }) {
  if (!issues.length) return null;
  return (
    <div className="mb-2 flex flex-wrap items-start justify-between gap-2 rounded-xl bg-warning-container px-3 py-2 text-sm text-on-warning-container">
      <ul className="min-w-0 flex-1">
        {issues.map((i, k) => (
          <li key={k} className="flex items-start gap-1.5">{i.level === "error" ? <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-error" aria-hidden /> : <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}<span className="min-w-0 break-words">{i.text}</span></li>
        ))}
      </ul>
      {onClear && <button type="button" className="min-h-9 shrink-0 font-bold underline underline-offset-4" onClick={onClear}>Đã kiểm tra, câu này đúng</button>}
    </div>
  );
}

const QuestionCard = memo(function QuestionCard({ q, examId, issues, selected, onOpen, onSelect, change, askAi }: { q: Question; examId: string; issues: Issue[]; selected: boolean; onOpen: (id: string) => void; onSelect: (id: string) => void; change: (f: (c: ExamContent) => ExamContent) => void; askAi?: AskAi }) {
  const choosing = isChoice(q.type) && missingAnswer(q);
  return (
    <article data-id={q.id} data-testid="question-card" aria-label={`Câu ${q.number || "chưa đánh số"}`} onClick={() => onSelect(q.id)} className={`card p-4 ${selected ? "outline outline-2 outline-ngoc" : ""}`} style={{ contentVisibility: "auto", containIntrinsicSize: "auto 180px" }}>
      <IssueList issues={issues} onClear={q.notes.length ? () => change((c) => E.patchQuestion(c, q.id, (x) => ({ ...x, notes: [] }))) : undefined} />
      <div className="flex items-start gap-3">
        <span className="flex h-10 min-w-10 shrink-0 items-center justify-center rounded-xl bg-cham px-2 font-headline font-bold text-white">{q.number || "?"}</span>
        <div className="min-w-0 flex-1">
          <div className="de-thi text-sm">
            {q.prompt && <p className="whitespace-pre-line break-words"><MarkedText text={q.prompt} /></p>}
            {q.imageIds.length > 0 && <div className="my-2 flex flex-wrap gap-2">{q.imageIds.map((id) => <ExamImage key={id} examId={examId} id={id} className="max-h-48 max-w-full rounded-xl border border-slate-300" />)}</div>}
            {isChoice(q.type) && (
              <ul className="mt-1 grid gap-1 sm:grid-cols-2">
                {q.options.map((o, i) => {
                  const on = q.correct.includes(i);
                  const body = <><strong>{LETTERS[i]}.</strong> <MarkedText text={o} />{on && <span className="sr-only"> (đáp án đúng)</span>}</>;
                  return (
                    <li key={i} className="min-w-0 break-words">
                      {choosing ? (
                        <button type="button" className="min-h-11 w-full rounded-lg border border-dashed border-outline px-2 py-1 text-left hover:border-success hover:bg-success-container" onClick={() => change((c) => E.patchQuestion(c, q.id, (x) => E.toggleCorrect(x, i)))} aria-label={`Chọn ${LETTERS[i]} làm đáp án đúng`}>{body}</button>
                      ) : (
                        <span className={`block rounded-lg px-2 py-0.5 ${on ? "bg-success-container font-bold text-on-success-container" : ""}`}>{body}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          {choosing && <p className="mt-1 text-sm font-bold">Bấm vào phương án đúng để chọn đáp án.</p>}
          {q.type === "TEXT" && q.accepted.some(Boolean) && <p className="mt-1 break-words text-base"><span className="text-sm font-bold text-ink-muted">Đáp án: </span><span className="font-bold text-on-success-container">{q.accepted.join(" / ")}</span></p>}
          {(q.type === "ESSAY" || q.type === "SPEAKING") && <p className="mt-1 text-sm text-ink-muted">{TYPE_VI[q.type]}, thầy cô chấm.{q.minWords || q.maxWords ? ` Số từ: ${[q.minWords, q.maxWords].filter(Boolean).join(" đến ")}.` : ""}</p>}
          {q.explanation && <p className="mt-1 whitespace-pre-line break-words text-sm text-ink-muted"><strong>Giải thích:</strong> <MarkedText text={q.explanation} /></p>}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-ink-muted">{q.points === null ? "Chưa có điểm" : `${fmtPoints(q.points)} điểm`}</span>
            <div className="flex flex-wrap justify-end gap-2">
              {askAi && (
                <>
                  <button type="button" className="btn-ghost px-3 py-2" onClick={() => askAi("EXPLAIN", { questionId: q.id })} aria-label={`AI viết lời giải câu ${q.number}`} data-testid="ai-one-explain"><Sparkles className="h-4 w-4" aria-hidden /> Lời giải</button>
                  <button type="button" className="btn-ghost px-3 py-2" onClick={() => askAi("SIMILAR", { questionId: q.id })} aria-label={`AI soạn câu khác thay câu ${q.number}`} data-testid="ai-one-new"><Sparkles className="h-4 w-4" aria-hidden /> Câu khác</button>
                </>
              )}
              <button type="button" className="btn-ghost px-4 py-2" onClick={() => onOpen(q.id)} aria-label={`Sửa câu ${q.number}`}><Pencil className="h-4 w-4" aria-hidden /> Sửa</button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
});

function AddQuestion({ last, onAdd }: { last: QType; onAdd: (t: QType) => void }) {
  const [type, setType] = useState<QType | null>(null);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className="btn-ghost" onClick={() => onAdd(type ?? last)} data-testid="add-question"><Plus className="h-4 w-4" aria-hidden /> Thêm câu hỏi</button>
      <select className="field w-auto max-w-64 text-sm" aria-label="Dạng câu hỏi sẽ thêm" value={type ?? last} onChange={(e) => setType(e.target.value as QType)}>
        {Q_TYPES.map((t) => <option key={t} value={t}>{TYPE_VI[t]}</option>)}
      </select>
    </div>
  );
}
