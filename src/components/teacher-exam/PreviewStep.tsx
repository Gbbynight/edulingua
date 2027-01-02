"use client";
import { useMemo, useState } from "react";
import { CheckCircle2, MonitorPlay, Smartphone, Monitor, XCircle } from "lucide-react";
import { MarkedText, StructureText } from "@/components/ui/MarkedText";
import { gradeQuestion, type Given } from "@/lib/teacher-exam/grade-preview";
import { allQuestions, fmtPoints, isChoice, LETTERS, round, type ExamContent, type ExamMeta, type Group, type Question } from "@/lib/teacher-exam/model";
import { ExamAudio, ExamImage, fileUrl, groupAudio, PassageView } from "./media";
import { PresentView } from "./PresentView";

/** Bước 3: thầy cô làm thử đề như học sinh. Kết quả làm thử chỉ nằm trên màn hình này, không lưu. */
export function PreviewStep({ examId, meta, content }: { examId: string; meta: ExamMeta; content: ExamContent }) {
  const [width, setWidth] = useState<"desktop" | "phone">("desktop");
  const [answers, setAnswers] = useState<Record<string, Given>>({});
  const [done, setDone] = useState(false);
  const [presenting, setPresenting] = useState(false);
  const qs = allQuestions(content);
  const result = useMemo(() => {
    const marks = new Map(qs.map((q) => [q.id, gradeQuestion(q, answers[q.id])]));
    const auto = qs.filter((q) => marks.get(q.id) !== null);
    const right = auto.filter((q) => marks.get(q.id));
    const sum = (l: Question[]) => round(l.reduce((s, q) => s + (q.points ?? 0), 0));
    return { marks, auto: auto.length, right: right.length, got: sum(right), of: sum(auto), rest: qs.length - auto.length };
  }, [qs, answers]);
  const tab = (on: boolean) => `inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-bold ${on ? "bg-white text-cham shadow-sm" : "text-ink-muted"}`;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Khổ màn hình xem thử" className="flex gap-1 rounded-2xl bg-surface-container p-1">
          <button type="button" aria-pressed={width === "desktop"} className={tab(width === "desktop")} onClick={() => setWidth("desktop")}><Monitor className="h-4 w-4" aria-hidden /> Máy tính</button>
          <button type="button" aria-pressed={width === "phone"} className={tab(width === "phone")} onClick={() => setWidth("phone")} data-testid="phone-view"><Smartphone className="h-4 w-4" aria-hidden /> Điện thoại</button>
        </div>
        <button type="button" className="btn-ghost" onClick={() => setPresenting(true)} disabled={!qs.length} data-testid="present"><MonitorPlay className="h-4 w-4" aria-hidden /> Xem thử trình chiếu</button>
      </div>
      <div className={`@container mx-auto w-full rounded-3xl border border-outline-variant bg-white ${width === "phone" ? "max-w-[390px]" : ""}`} data-testid="student-preview">
        <div className="border-b border-ke p-4 @2xl:p-6">
          <h2 className="break-words font-headline text-xl font-bold">{meta.title || "Đề chưa đặt tên"}</h2>
          <p className="text-sm text-ink-muted">{[meta.grade && `Lớp ${meta.grade}`, `${qs.length} câu`, meta.durationMinutes && `${meta.durationMinutes} phút`, `Thang điểm ${fmtPoints(meta.scale)}`].filter(Boolean).join(" • ")}</p>
        </div>
        <div className="flex flex-col gap-8 p-4 @2xl:p-6">
          {content.groups.map((g, i) => (
            <StudentGroup key={g.id} g={g} prev={content.groups[i - 1]} examId={examId} answers={answers} done={done} marks={result.marks} onAnswer={(id, v) => setAnswers((a) => ({ ...a, [id]: v }))} />
          ))}
          {!qs.length && <p>Đề chưa có câu hỏi nào. Hãy quay lại bước 2 để thêm.</p>}
        </div>
        <div className="border-t border-ke p-4 @2xl:p-6">
          {done ? (
            <div role="status" className="flex flex-col gap-3" data-testid="try-result">
              <p className="font-headline text-lg font-bold">Đúng {result.right} trên {result.auto} câu chấm máy, được {fmtPoints(result.got)} trên {fmtPoints(result.of)} điểm.</p>
              {result.rest > 0 && <p className="text-sm">{result.rest} câu còn lại do thầy cô chấm hoặc chưa có đáp án.</p>}
              <button type="button" className="btn-ghost self-start" onClick={() => { setDone(false); setAnswers({}); }}>Làm lại từ đầu</button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <button type="button" className="btn-primary self-start" disabled={!qs.length} onClick={() => setDone(true)} data-testid="try-submit">Nộp thử và xem đáp án</button>
              <p className="text-sm text-ink-muted">Kết quả làm thử không được lưu. Học sinh chỉ thấy đáp án theo quy định khi thầy cô giao đề.</p>
            </div>
          )}
        </div>
      </div>
      {presenting && <PresentView examId={examId} content={content} onClose={() => setPresenting(false)} />}
    </div>
  );
}

/** Một nhóm câu như học sinh thấy. `extra`: phần thêm dưới mỗi câu (ô chấm điểm, nhận xét, bản ghi âm). */
export function StudentGroup({ g, prev, examId, answers, done, marks, onAnswer, extra, hint = true, readOnly }: { /** Chỉ xem đáp án, không có bài làm. */ readOnly?: boolean; extra?: (q: Question) => React.ReactNode; hint?: boolean; g: Group; prev?: Group; examId: string; answers: Record<string, Given>; done: boolean; marks: Map<string, boolean | null>; onAnswer: (id: string, v: Given) => void }) {
  const src = groupAudio(examId, g);
  return (
    <section className="flex flex-col gap-4">
      <div>
        {g.section && g.section !== prev?.section && <h3 className="mb-1 font-headline text-lg font-extrabold text-cham">{g.section}</h3>}
        {g.title && <h4 className="break-words font-headline text-base font-bold">{g.title}</h4>}
        {g.instructions && <p className="whitespace-pre-line break-words italic"><MarkedText text={g.instructions} /></p>}
      </div>
      {src && <div><ExamAudio src={src} label={`Bài nghe ${g.title}`} />{hint && g.maxPlays && <p className="mt-1 text-sm text-ink-muted">Khi làm bài thật, học sinh được nghe {g.maxPlays} lần.</p>}</div>}
      {g.passage.length > 0 && <div className="de-thi rounded-2xl bg-nen p-4 text-sm"><PassageView passage={g.passage} examId={examId} /></div>}
      <ol className="flex flex-col gap-5">
        {g.questions.map((q) => (
          <li key={q.id} className="flex items-start gap-3">
            <span className="w-8 shrink-0 pt-0.5 text-right font-headline font-bold">{q.number}.</span>
            <div className="min-w-0 flex-1">
              <StudentQuestion q={q} examId={examId} value={answers[q.id]} done={done} readOnly={readOnly} mark={marks.get(q.id) ?? null} onAnswer={(v) => onAnswer(q.id, v)} />
              {extra?.(q)}
            </div>
          </li>
        ))}
      </ol>
      {done && g.transcript && g.transcriptWhen === "AFTER_SUBMIT" && (
        <details><summary className="min-h-11 cursor-pointer py-2 text-sm font-bold text-aurora-blue">Lời bài nghe</summary><p className="whitespace-pre-line break-words">{g.transcript}</p></details>
      )}
    </section>
  );
}

function StudentQuestion({ q, examId, value, done, readOnly, mark, onAnswer }: { readOnly?: boolean; q: Question; examId: string; value?: Given; done: boolean; mark: boolean | null; onAnswer: (v: Given) => void }) {
  const picked = Array.isArray(value) ? value : [];
  return (
    <div className="flex flex-col gap-2">
      {q.prompt && <p className="de-thi whitespace-pre-line break-words text-sm"><MarkedText text={q.prompt} /></p>}
      {q.audioId && <ExamAudio src={fileUrl(examId, q.audioId)} label={`Bài nghe câu ${q.number}`} />}
      {q.imageIds.map((id) => <ExamImage key={id} examId={examId} id={id} />)}
      {isChoice(q.type) ? (
        <div role="group" aria-label={`Phương án câu ${q.number}`} className="grid gap-2 @2xl:grid-cols-2">
          {q.options.map((o, i) => {
            const on = picked.includes(i), right = done && q.correct.includes(i), wrong = done && on && !right;
            return (
              <label key={i} className={`flex min-h-12 items-center gap-3 rounded-xl border px-3 py-2 ${right ? "border-success bg-success-container" : wrong ? "border-error bg-error-container" : on ? "border-cham bg-info-container" : "border-slate-300"}`}>
                <input type={q.type === "MCQ" ? "radio" : "checkbox"} name={q.id} checked={on} disabled={done} className="h-5 w-5 shrink-0" onChange={() => onAnswer(q.type === "MCQ" ? [i] : on ? picked.filter((x) => x !== i) : [...picked, i])} />
                <span className="de-thi min-w-0 break-words text-sm"><strong>{LETTERS[i]}.</strong> <MarkedText text={o} /></span>
              </label>
            );
          })}
        </div>
      ) : q.type === "SPEAKING" ? (
        <p className="text-sm text-ink-muted">Học sinh ghi âm câu trả lời.{q.prepSeconds ? ` Chuẩn bị ${q.prepSeconds} giây.` : ""}{q.speakSeconds ? ` Nói ${q.speakSeconds} giây.` : ""}</p>
      ) : readOnly ? null : done && q.type === "ESSAY" ? (
        <div className="de-thi whitespace-pre-line break-words rounded-xl border border-slate-300 bg-white p-3 text-sm">{value || <em>Chưa làm câu này.</em>}</div>
      ) : q.type === "ESSAY" ? (
        <textarea className="field" rows={6} disabled={done} aria-label={`Bài làm câu ${q.number}`} value={typeof value === "string" ? value : ""} onChange={(e) => onAnswer(e.target.value)} />
      ) : (
        <input className="field max-w-xl" disabled={done} autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label={`Trả lời câu ${q.number}`} value={typeof value === "string" ? value : ""} onChange={(e) => onAnswer(e.target.value)} />
      )}
      {done && <AnswerNote q={q} mark={mark} blank={value === undefined || value === "" || (Array.isArray(value) && !value.length)} />}
    </div>
  );
}

export function AnswerNote({ q, mark, blank, hideExplanation }: { q: Question; mark?: boolean | null; blank?: boolean; hideExplanation?: boolean }) {
  const answer = isChoice(q.type) ? q.correct.map((i) => LETTERS[i]).join(", ") : q.type === "TEXT" ? q.accepted.filter(Boolean).join(" / ") : q.sample;
  const open = q.type === "ESSAY" || q.type === "SPEAKING"; // thầy cô chấm theo thang điểm, không có "đúng", "sai"
  return (
    <div className="rounded-xl bg-nen p-3 text-base">
      <p className="flex flex-wrap items-center gap-x-2 whitespace-pre-line break-words">
        {!open && mark === true && <span className="inline-flex items-center gap-1 font-bold text-success"><CheckCircle2 className="h-5 w-5" aria-hidden /> Đúng.</span>}
        {!open && mark === false && <span className="inline-flex items-center gap-1 font-bold text-error"><XCircle className="h-5 w-5" aria-hidden /> {blank ? "Chưa làm." : "Chưa đúng."}</span>}
        {answer ? <span><strong>{open ? "Bài mẫu:" : "Đáp án:"}</strong> {answer}</span> : <span>{open ? "Thầy cô chấm câu này." : "Câu này chưa có đáp án."}</span>}
      </p>
      {!hideExplanation && q.translation && <p className="mt-1 whitespace-pre-line break-words"><strong>Dịch nghĩa:</strong> {q.translation}</p>}
      {!hideExplanation && q.explanation && <p className="mt-1 whitespace-pre-line break-words"><StructureText text={q.explanation} /></p>}
    </div>
  );
}
