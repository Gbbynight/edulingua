"use client";
import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { StudentGroup } from "@/components/teacher-exam/PreviewStep";
import { gradeQuestion } from "@/lib/teacher-exam/grade-preview";
import { fmtScore, type Given, type ManualMark, type Mark } from "@/lib/teacher-exam/assign";
import { allQuestions, type ExamContent, type Question } from "@/lib/teacher-exam/model";

type Props = { files: string; content: ExamContent; answers: Given; marks: Record<string, Mark>; manual: Record<string, ManualMark>; recordings: { id: string; questionId: string }[] };
/** Điểm chấm tay thay điểm máy: trọn điểm là đúng, 0 là sai, ở giữa thì chỉ hiện số điểm. */
export function finalMark(q: Question, m: Mark | undefined, hand: ManualMark | undefined): boolean | null {
  if (!hand) return m?.right ?? null;
  return hand.points >= (q.points ?? 0) - 0.0001 ? true : hand.points === 0 ? false : null;
}
const FILTERS = [["all", "Tất cả"], ["wrong", "Câu sai"], ["blank", "Câu chưa làm"], ["right", "Câu đúng"]] as const;

/** Xem lại bài kèm đáp án, lọc câu đúng/sai/chưa làm, và làm lại câu sai (không đổi điểm đã có). */
export function ResultView({ files, content, answers, marks, manual, recordings }: Props) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number][0]>("all");
  const [redo, setRedo] = useState(false);
  const rec = useMemo(() => new Map(recordings.map((r) => [r.questionId, r.id])), [recordings]);
  const kind = useMemo(() => {
    const blank = (q: Question) => (q.type === "SPEAKING" ? marks[q.id]?.right === false : answers[q.id] === undefined);
    return new Map(allQuestions(content).map((q) => {
      const m = finalMark(q, marks[q.id], manual[q.id]);
      return [q.id, { mark: m, group: blank(q) ? "blank" : m === true ? "right" : m === false ? "wrong" : "other" }];
    }));
  }, [answers, content, manual, marks]);
  const pick = (f: (q: Question) => boolean): ExamContent => ({ notes: [], groups: content.groups.map((g) => ({ ...g, questions: g.questions.filter(f) })).filter((g) => g.questions.length) });
  const count = (k: string) => [...kind.values()].filter((x) => k === "all" || x.group === k).length;
  const redoable = pick((q) => kind.get(q.id)!.mark === false && q.type !== "ESSAY" && q.type !== "SPEAKING");
  const shown = filter === "all" ? content : pick((q) => kind.get(q.id)!.group === filter);
  const marksMap = new Map([...kind].map(([k, v]) => [k, v.mark]));
  if (redo) return <Redo files={files} content={redoable} onClose={() => setRedo(false)} />;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Lọc câu" className="flex flex-wrap gap-1 rounded-2xl bg-surface-container p-1">
          {FILTERS.map(([k, label]) => <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)} data-testid={`f-${k}`} className={`min-h-11 rounded-xl px-3 text-sm font-bold ${filter === k ? "bg-white text-cham shadow-sm" : "text-ink-muted"}`}>{label} ({count(k)})</button>)}
        </div>
        {redoable.groups.length > 0 && <button type="button" className="btn-primary" onClick={() => setRedo(true)} data-testid="redo"><RotateCcw className="h-4 w-4" aria-hidden /> Làm lại câu sai</button>}
      </div>
      <div className="@container card flex flex-col gap-8 p-4 sm:p-6">
        {shown.groups.map((g, i) => (
          <StudentGroup key={g.id} g={g} prev={shown.groups[i - 1]} examId={files} answers={answers} done hint={false} marks={marksMap} onAnswer={() => undefined}
            extra={(q) => {
              const hand = manual[q.id], r = rec.get(q.id);
              const silent = q.type === "SPEAKING" && !r;
              return (r || hand || silent || marks[q.id]?.right === null) ? (
                <div className="mt-2 flex flex-col gap-1">
                  {r && <audio controls preload="none" src={`/api/v1/exam-recordings/${r}/audio`} aria-label={`Bản ghi câu ${q.number}`} className="w-full max-w-md" />}
                  {silent && <p>{marks[q.id]?.right === null ? "Bản ghi âm đã được tự xóa sau thời hạn lưu." : "Không có bản ghi âm."}</p>}
                  <p className="font-bold">{hand ? `Thầy cô chấm: ${fmtScore(hand.points)}/${fmtScore(q.points)} điểm` : marks[q.id]?.right === null ? `Chưa chấm (tối đa ${fmtScore(q.points)} điểm)` : ""}</p>
                  {hand?.comment && <p className="whitespace-pre-line break-words"><strong>Nhận xét:</strong> {hand.comment}</p>}
                </div>
              ) : null;
            }} />
        ))}
        {!shown.groups.length && <p>Không có câu nào trong mục này.</p>}
      </div>
    </div>
  );
}

function Redo({ files, content, onClose }: { files: string; content: ExamContent; onClose: () => void }) {
  const [answers, setAnswers] = useState<Given>({});
  const [done, setDone] = useState(false);
  const qs = allQuestions(content);
  const marks = new Map(qs.map((q) => [q.id, gradeQuestion(q, answers[q.id])]));
  const right = qs.filter((q) => marks.get(q.id)).length;
  return (
    <div className="flex flex-col gap-4" data-testid="redo-box">
      <h2 className="font-headline text-xl font-bold">Làm lại {qs.length} câu sai</h2>
      <p className="text-sm text-ink-muted">Phần làm lại chỉ để luyện, không đổi điểm của bài đã nộp.</p>
      {done && <p role="status" className="rounded-2xl bg-info-container p-4 font-bold text-on-info-container" data-testid="redo-score">Lần này em đúng {right}/{qs.length} câu.</p>}
      <div className="@container card flex flex-col gap-8 p-4 sm:p-6">
        {content.groups.map((g, i) => <StudentGroup key={g.id} g={g} prev={content.groups[i - 1]} examId={files} answers={answers} done={done} hint={false} marks={marks} onAnswer={(k, v) => setAnswers((a) => ({ ...a, [k]: v }))} />)}
      </div>
      <div className="flex flex-wrap gap-2">
        {done ? <button type="button" className="btn-primary" onClick={() => { setDone(false); setAnswers({}); }}>Làm lại lần nữa</button> : <button type="button" className="btn-primary" onClick={() => setDone(true)} data-testid="redo-check">Xem đáp án</button>}
        <button type="button" className="btn-ghost" onClick={onClose}>Về kết quả</button>
      </div>
    </div>
  );
}
