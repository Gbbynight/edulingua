"use client";
import { useState } from "react";
import { ArrowDown, ArrowUp, Check, Copy, Merge, Plus, Scissors, Trash2, X } from "lucide-react";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { changeType, removeOption, splitLines, toggleCorrect } from "@/lib/teacher-exam/edit";
import { fmtPoints, isChoice, LETTERS, Q_TYPES, TYPE_VI, type Group, type QType, type Question } from "@/lib/teacher-exam/model";
import type { ExamFileView } from "@/server/services/teacher-exam.service";
import { MarkedText } from "@/components/ui/MarkedText";
import { RichField } from "./RichField";
import { FileDrop } from "./FileDrop";
import { ExamImage } from "./media";

export type QuestionActions = {
  patch: (f: (q: Question) => Question, tag?: string) => void;
  duplicate: () => void;
  remove: () => void;
  move: (dir: -1 | 1) => void;
  moveTo: (groupId: string) => void;
  merge: () => void;
  split: (at: number) => void;
  close: () => void;
};

/** Số nhập tay (điểm, số từ, số giây): giữ chữ đang gõ, chỉ nhận khi hợp lệ. */
export function SmallNumber({ label, value, max, decimal, onChange, testId }: { label: string; value: number | null; max: number; decimal?: boolean; onChange: (n: number | null) => void; testId?: string }) {
  const [text, setText] = useState<string | null>(null);
  const ok = (t: string) => {
    const n = Number(t.trim().replace(",", "."));
    return !t.trim() || (Number.isFinite(n) && n >= 0 && n <= max && (decimal || Number.isInteger(n)));
  };
  const bad = text !== null && !ok(text);
  return (
    <label className="flex w-28 flex-col gap-1">
      <span className="label">{label}</span>
      <input className="field" inputMode="decimal" data-testid={testId} value={text ?? (value === null ? "" : fmtPoints(value))} aria-invalid={bad}
        onChange={(e) => {
          setText(e.target.value);
          if (ok(e.target.value)) onChange(e.target.value.trim() ? Number(e.target.value.trim().replace(",", ".")) : null);
        }}
        onBlur={() => !bad && setText(null)} />
      {bad && <span className="text-xs font-bold text-error">Từ 0 đến {max}</span>}
    </label>
  );
}

export function QuestionEditor({ q, group, groups, examId, files, upload, actions, first }: { q: Question; group: Group; groups: Group[]; examId: string; files: ExamFileView[]; upload: (f: File) => Promise<ExamFileView | null>; actions: QuestionActions; first: boolean }) {
  const [splitting, setSplitting] = useState(false);
  const [addingImage, setAddingImage] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (p: Partial<Question>, tag?: string) => actions.patch((x) => ({ ...x, ...p }), tag && `${q.id}:${tag}`);
  const audios = files.filter((f) => f.role === "AUDIO");
  const choice = isChoice(q.type);
  const open = q.type === "ESSAY" || q.type === "SPEAKING";
  const tool = "btn-ghost min-h-11 px-3 py-2 text-sm";
  return (
    <div className="flex flex-col gap-4 rounded-2xl border-2 border-ngoc bg-white p-4" data-testid="question-editor">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex w-20 flex-col gap-1"><span className="label">Câu số</span><input className="field" maxLength={8} value={q.number} onChange={(e) => set({ number: e.target.value }, "number")} data-testid="q-number" /></label>
        <label className="flex min-w-52 flex-1 flex-col gap-1">
          <span className="label">Dạng câu hỏi</span>
          <select className="field" value={q.type} onChange={(e) => actions.patch((x) => changeType(x, e.target.value as QType))} data-testid="q-type">
            {Q_TYPES.map((t) => <option key={t} value={t}>{TYPE_VI[t]}</option>)}
          </select>
        </label>
        <SmallNumber label="Điểm" value={q.points} max={100} decimal onChange={(n) => set({ points: n }, "points")} testId="q-points" />
      </div>

      <RichField label="Nội dung câu hỏi" value={q.prompt} onChange={(v) => set({ prompt: v }, "prompt")} blank testId="q-prompt" />

      {choice && (
        <fieldset className="flex flex-col gap-2">
          <legend className="label mb-1">Các phương án. Bấm vào chữ cái để chọn đáp án đúng.</legend>
          {q.options.map((o, i) => {
            const on = q.correct.includes(i);
            return (
              <div key={i} className="flex items-start gap-2">
                <button type="button" aria-pressed={on} aria-label={`Phương án ${LETTERS[i]}${on ? " (đáp án đúng)" : ": chọn làm đáp án đúng"}`} data-testid={`q-correct-${i}`} onClick={() => actions.patch((x) => toggleCorrect(x, i))}
                  className={`flex h-11 min-w-11 shrink-0 items-center justify-center gap-0.5 rounded-xl border-2 font-headline font-bold ${on ? "border-success bg-success text-white" : "border-slate-300 bg-white text-ink"}`}>
                  {LETTERS[i]}{on && <Check className="h-4 w-4" aria-hidden />}
                </button>
                <RichField label={`Phương án ${LETTERS[i]}`} hideLabel multiline={false} value={o} max={1000} onChange={(v) => actions.patch((x) => ({ ...x, options: x.options.map((y, k) => (k === i ? v : y)) }), `${q.id}:o${i}`)} testId={`q-option-${i}`} />
                {q.options.length > 2 && <button type="button" aria-label={`Bỏ phương án ${LETTERS[i]}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-muted hover:bg-nen" onClick={() => actions.patch((x) => removeOption(x, i))}><X className="h-5 w-5" aria-hidden /></button>}
              </div>
            );
          })}
          {q.options.length < LETTERS.length && <button type="button" className="self-start text-sm font-bold text-aurora-blue hover:underline" onClick={() => set({ options: [...q.options, ""] })}>+ Thêm phương án</button>}
        </fieldset>
      )}

      {q.type === "TEXT" && (
        <fieldset className="flex flex-col gap-2">
          <legend className="label mb-1">Đáp án đúng. Có nhiều cách trả lời thì thêm từng cách.</legend>
          {(q.accepted.length ? q.accepted : [""]).map((a, i) => (
            <div key={i} className="flex gap-2">
              <input className="field" value={a} maxLength={1000} aria-label={i ? `Cách trả lời khác ${i}` : "Đáp án đúng"} data-testid={`q-accepted-${i}`}
                onChange={(e) => actions.patch((x) => ({ ...x, accepted: (x.accepted.length ? x.accepted : [""]).map((y, k) => (k === i ? e.target.value : y)) }), `${q.id}:a${i}`)} />
              {q.accepted.length > 1 && <button type="button" aria-label="Bỏ cách trả lời này" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-muted hover:bg-nen" onClick={() => set({ accepted: q.accepted.filter((_, k) => k !== i) })}><X className="h-5 w-5" aria-hidden /></button>}
            </div>
          ))}
          {q.accepted.length > 0 && q.accepted.length < 40 && <button type="button" className="self-start text-sm font-bold text-aurora-blue hover:underline" onClick={() => set({ accepted: [...q.accepted, ""] })} data-testid="q-add-accepted">+ Thêm đáp án tương đương</button>}
        </fieldset>
      )}

      {open && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-3">
            {q.type === "ESSAY" ? (
              <>
                <SmallNumber label="Ít nhất (từ)" value={q.minWords} max={2000} onChange={(n) => set({ minWords: n }, "min")} />
                <SmallNumber label="Nhiều nhất (từ)" value={q.maxWords} max={2000} onChange={(n) => set({ maxWords: n }, "max")} />
              </>
            ) : (
              <>
                <SmallNumber label="Chuẩn bị (giây)" value={q.prepSeconds} max={1800} onChange={(n) => set({ prepSeconds: n }, "prep")} />
                <SmallNumber label="Nói (giây, tối đa 180)" value={q.speakSeconds} max={180} onChange={(n) => set({ speakSeconds: n }, "speak")} />
              </>
            )}
          </div>
          <label className="flex flex-col gap-1"><span className="label">Tiêu chí chấm</span><textarea className="field" rows={3} maxLength={4000} value={q.rubric} onChange={(e) => set({ rubric: e.target.value }, "rubric")} /></label>
          <label className="flex flex-col gap-1"><span className="label">{q.type === "ESSAY" ? "Bài viết mẫu" : "Câu trả lời mẫu"}</span><textarea className="field" rows={4} maxLength={8000} value={q.sample} onChange={(e) => set({ sample: e.target.value }, "sample")} /></label>
        </div>
      )}

      <RichField label="Giải thích (học sinh xem sau khi nộp bài)" value={q.explanation} onChange={(v) => set({ explanation: v }, "explain")} testId="q-explanation" />
      <RichField label="Dịch nghĩa (không bắt buộc)" value={q.translation} onChange={(v) => set({ translation: v }, "translate")} testId="q-translation" />

      <div className="flex flex-col gap-3">
        {q.imageIds.length > 0 && (
          <ul className="flex flex-wrap gap-3">
            {q.imageIds.map((id) => (
              <li key={id} className="relative">
                <ExamImage examId={examId} id={id} className="h-28 w-auto rounded-xl border border-slate-300" />
                <button type="button" aria-label="Bỏ hình này" className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow" onClick={() => set({ imageIds: q.imageIds.filter((x) => x !== id) })}><X className="h-5 w-5" aria-hidden /></button>
              </li>
            ))}
          </ul>
        )}
        {addingImage ? (
          <FileDrop compact disabled={busy} accept=".png,.jpg,.jpeg,.webp,.gif" onFiles={async (fs) => {
            setBusy(true);
            for (const f of fs) {
              const r = await upload(f);
              if (r?.role === "IMAGE") actions.patch((x) => (x.imageIds.includes(r.id) ? x : { ...x, imageIds: [...x.imageIds, r.id].slice(0, 6) }));
            }
            setBusy(false);
            setAddingImage(false);
          }} />
        ) : (
          q.imageIds.length < 6 && <button type="button" className={`${tool} self-start`} onClick={() => setAddingImage(true)}><Plus className="h-4 w-4" aria-hidden /> Thêm hình</button>
        )}
        {audios.length > 0 && (
          <label className="flex max-w-md flex-col gap-1">
            <span className="label">File nghe riêng cho câu này</span>
            <select className="field" value={q.audioId ?? ""} onChange={(e) => set({ audioId: e.target.value || null })}>
              <option value="">Không có</option>
              {audios.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </label>
        )}
      </div>

      {splitting && (
        <div className="flex flex-col gap-2 rounded-2xl bg-info-container p-3 text-on-info-container" data-testid="split-panel">
          <p className="text-sm font-bold">Câu mới bắt đầu từ dòng nào? Bấm vào dòng đó.</p>
          <p className="text-sm">Nếu hai câu dính trên một dòng, hãy xuống dòng ở ô nội dung trước.</p>
          {splitLines(q).slice(1).map((l, i) => (
            <button key={i} type="button" className="min-h-11 rounded-xl bg-white px-3 py-2 text-left text-base text-ink hover:outline hover:outline-2 hover:outline-ngoc"
              onClick={() => {
                actions.split(i + 1);
                setSplitting(false);
              }}><MarkedText text={l.text} /></button>
          ))}
          {splitLines(q).length < 2 && <p className="text-sm font-bold">Câu này chỉ có một dòng nên chưa tách được.</p>}
          <button type="button" className="self-start text-sm font-bold hover:underline" onClick={() => setSplitting(false)}>Thôi, không tách</button>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 border-t border-ke pt-3">
        <button type="button" className={tool} onClick={actions.duplicate}><Copy className="h-4 w-4" aria-hidden /> Nhân đôi</button>
        <button type="button" className={tool} onClick={() => actions.move(-1)}><ArrowUp className="h-4 w-4" aria-hidden /> Lên</button>
        <button type="button" className={tool} onClick={() => actions.move(1)}><ArrowDown className="h-4 w-4" aria-hidden /> Xuống</button>
        {!first && <button type="button" className={tool} onClick={actions.merge}><Merge className="h-4 w-4" aria-hidden /> Gộp với câu trên</button>}
        <button type="button" className={tool} onClick={() => setSplitting(true)}><Scissors className="h-4 w-4" aria-hidden /> Tách thành hai câu</button>
        {groups.length > 1 && (
          <select className="field w-auto max-w-56 text-sm" aria-label="Chuyển câu sang phần khác" value="" onChange={(e) => e.target.value && actions.moveTo(e.target.value)}>
            <option value="">Chuyển sang phần…</option>
            {groups.map((g, i) => g.id !== group.id && <option key={g.id} value={g.id}>{i + 1}. {g.title || g.section || "Phần không tên"}</option>)}
          </select>
        )}
        <ConfirmAction question="Xóa câu này?" confirmLabel="Xóa" onConfirm={actions.remove} className={`${tool} text-error`} testId="q-delete"><Trash2 className="h-4 w-4" aria-hidden /> Xóa</ConfirmAction>
        <button type="button" className="btn-primary ml-auto" onClick={actions.close} data-testid="q-done"><Check className="h-4 w-4" aria-hidden /> Xong câu này</button>
      </div>
    </div>
  );
}
