"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { apiFetch } from "@/lib/client-api";
import { wordCount } from "@/lib/grading";
import { fmtScore, sumScore, type Given, type ManualMark, type Mark } from "@/lib/teacher-exam/assign";
import { allQuestions, fmtPoints, type ExamContent, type Question } from "@/lib/teacher-exam/model";
import { errorText } from "@/lib/teacher-exam/upload-client";
import { finalMark } from "@/components/given-exam/ResultView";
import { releaseFiles } from "./media";
import { StudentGroup } from "./PreviewStep";

type Row = { points: string; comment: string };
type Props = { id: string; releaseId: string; content: ExamContent; answers: Given; marks: Record<string, Mark>; manual: Record<string, ManualMark>; recordings: { id: string; questionId: string; durationMs: number }[]; feedback: string; maxScore: number; next: string | null };
const num = (s: string) => Number(s.replace(",", "."));

/** Chấm một bài: câu tự luận, câu nói cần nhập điểm; câu máy chấm vẫn sửa được. Tổng điểm tính ngay khi nhập. */
export function GradeForm({ id, releaseId, content, answers, marks, manual, recordings, feedback, maxScore, next }: Props) {
  const router = useRouter();
  const qs = useMemo(() => allQuestions(content), [content]);
  const rec = useMemo(() => new Map(recordings.map((r) => [r.questionId, r])), [recordings]);
  const needs = (q: Question) => marks[q.id]?.right === null || Boolean(manual[q.id]);
  const [rows, setRows] = useState<Record<string, Row>>(() => Object.fromEntries(qs.filter((q) => manual[q.id]).map((q) => [q.id, { points: fmtPoints(manual[q.id].points), comment: manual[q.id].comment ?? "" }])));
  const [open, setOpen] = useState<string[]>([]);
  const [note, setNote] = useState(feedback);
  const [onlyPending, setOnlyPending] = useState(() => qs.some((q) => marks[q.id]?.right === null));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const bad = (q: Question) => { const r = rows[q.id]; if (!r?.points.trim()) return Boolean(r?.comment.trim()); const n = num(r.points); return !Number.isFinite(n) || n < 0 || n > (q.points ?? 0) + 0.0001; };
  const hand = useMemo(() => {
    const out: Record<string, ManualMark> = {};
    for (const q of qs) { const r = rows[q.id]; if (r?.points.trim() && Number.isFinite(num(r.points))) out[q.id] = { points: num(r.points), ...(r.comment.trim() ? { comment: r.comment.trim() } : {}) }; }
    return out;
  }, [rows, qs]);
  const total = sumScore(marks, hand);
  async function save(goNext: boolean) {
    const wrong = qs.filter(bad);
    if (wrong.length) return setMsg({ ok: false, text: `Xem lại điểm câu ${wrong.map((q) => q.number).join(", ")}: điểm từ 0 đến mức tối đa của câu${wrong.some((q) => !rows[q.id].points.trim()) ? ", có nhận xét thì cần nhập điểm" : ""}.` });
    const changed: Record<string, { points: number; comment: string } | null> = {};
    for (const q of qs) {
      const now = hand[q.id], old = manual[q.id];
      if (now && (now.points !== old?.points || (now.comment ?? "") !== (old?.comment ?? ""))) changed[q.id] = { points: now.points, comment: now.comment ?? "" };
      if (!now && old) changed[q.id] = null;
    }
    setBusy(true);
    setMsg(null);
    try {
      const r = await apiFetch<{ score: number; pending: number }>(`/api/v1/teacher/exam-submissions/${id}/grade`, { method: "POST", json: { marks: changed, feedback: note } });
      if (goNext && next) router.push(next);
      else setMsg({ ok: true, text: `Đã lưu. Tổng điểm ${fmtScore(r.score)}/${fmtScore(maxScore)}.${r.pending ? ` Còn ${r.pending} câu chưa chấm.` : ""}` });
      router.refresh();
    } catch (e) {
      setMsg({ ok: false, text: errorText(e) });
    }
    setBusy(false);
  }
  const groups = onlyPending ? content.groups.map((g) => ({ ...g, questions: g.questions.filter(needs) })).filter((g) => g.questions.length) : content.groups;
  const marksMap = new Map(qs.map((q) => [q.id, finalMark(q, marks[q.id], hand[q.id])]));
  const set = (q: Question, p: Partial<Row>) => { setMsg(null); setRows((r) => ({ ...r, [q.id]: { ...(r[q.id] ?? { points: "", comment: "" }), ...p } })); };
  return (
    <div className="flex flex-col gap-4 pb-28">
      <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-6 w-6" checked={onlyPending} onChange={(e) => setOnlyPending(e.target.checked)} data-testid="only-pending" /> Chỉ hiện câu thầy cô chấm</label>
      <div className="@container card flex flex-col gap-8 p-4 sm:p-6">
        {!groups.length && <p>Bài này máy đã chấm hết. Bỏ dấu chọn ở trên để xem từng câu.</p>}
        {groups.map((g, i) => (
          <StudentGroup key={g.id} g={g} prev={groups[i - 1]} examId={releaseFiles(releaseId)} answers={answers} done hint={false} marks={marksMap} onAnswer={() => undefined}
            extra={(q) => {
              const r = rec.get(q.id), row = rows[q.id];
              const text = answers[q.id];
              const show = needs(q) || row || open.includes(q.id);
              return (
                <div className="mt-2 flex flex-col gap-2">
                  {q.type === "ESSAY" && typeof text === "string" && <p className="text-sm text-ink-muted">Bài viết có {wordCount(text)} từ.{q.minWords || q.maxWords ? ` Yêu cầu ${[q.minWords && `từ ${q.minWords}`, q.maxWords && `tối đa ${q.maxWords}`].filter(Boolean).join(", ")} từ.` : ""}</p>}
                  {q.type === "SPEAKING" && (r ? <audio controls preload="none" src={`/api/v1/exam-recordings/${r.id}/audio`} aria-label={`Bản ghi câu ${q.number}`} className="w-full max-w-md" /> : <p className="text-sm">{marks[q.id]?.right === null ? "Bản ghi âm đã được tự xóa sau thời hạn lưu." : "Không có bản ghi âm."}</p>)}
                  {q.rubric && needs(q) && <details open><summary className="min-h-11 cursor-pointer py-2 font-bold">Tiêu chí chấm</summary><p className="whitespace-pre-line break-words">{q.rubric}</p></details>}
                  {show ? (
                    <div className="grid gap-2 rounded-2xl border border-outline-variant p-3 sm:grid-cols-[9rem_1fr]">
                      <label className="flex flex-col gap-1"><span className="label">Điểm (tối đa {fmtScore(q.points)})</span><input inputMode="decimal" className="field" aria-invalid={bad(q)} value={row?.points ?? ""} placeholder={marks[q.id]?.right === null ? "Chưa chấm" : fmtScore(marks[q.id]?.points)} onChange={(e) => set(q, { points: e.target.value })} data-testid={`g-points-${q.number}`} /></label>
                      <label className="flex flex-col gap-1"><span className="label">Nhận xét</span><textarea rows={2} className="field" maxLength={2000} value={row?.comment ?? ""} onChange={(e) => set(q, { comment: e.target.value })} data-testid={`g-comment-${q.number}`} /></label>
                    </div>
                  ) : <button type="button" className="min-h-11 self-start text-sm font-bold text-aurora-blue underline underline-offset-4" onClick={() => setOpen((l) => [...l, q.id])}>Sửa điểm câu này</button>}
                </div>
              );
            }} />
        ))}
      </div>
      <label className="flex flex-col gap-1"><span className="label">Nhận xét chung cho học sinh</span><textarea rows={3} className="field" maxLength={4000} value={note} onChange={(e) => { setNote(e.target.value); setMsg(null); }} data-testid="g-feedback" /></label>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-outline-variant bg-surface px-4 py-2 print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 sm:px-2">
          <div className="min-w-0"><p className="font-bold" data-testid="g-total">Tổng {fmtScore(total.score)}/{fmtScore(maxScore)}{total.pending ? `, còn ${total.pending} câu chưa chấm` : ""}</p>{msg && <p role={msg.ok ? "status" : "alert"} className={`text-sm font-bold ${msg.ok ? "text-success" : "text-error"}`} data-testid="g-msg">{msg.text}</p>}</div>
          <div className="ml-auto flex gap-2">
            <button type="button" className={next ? "btn-ghost" : "btn-primary"} disabled={busy} onClick={() => void save(false)} data-testid="g-save"><Check className="h-4 w-4" aria-hidden /> {busy ? "Đang lưu…" : "Lưu điểm"}</button>
            {next && <button type="button" className="btn-primary" disabled={busy} onClick={() => void save(true)} data-testid="g-next">Lưu, chấm bài kế</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
