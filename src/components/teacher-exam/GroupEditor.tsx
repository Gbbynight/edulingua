"use client";
import { useState } from "react";
import { ArrowDown, ArrowUp, Check, Plus, Trash2, X } from "lucide-react";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { PARTS, PART_VI, type Group, type Part, type Passage } from "@/lib/teacher-exam/model";
import type { ExamFileView } from "@/server/services/teacher-exam.service";
import { ExamAudio, ExamImage, groupAudio } from "./media";
import { FileDrop } from "./FileDrop";
import { RichField } from "./RichField";
import { SmallNumber } from "./QuestionEditor";

/** Sửa phần chung của một nhóm câu: tên phần, yêu cầu, đoạn văn, bảng, hình, bài nghe. */
export function GroupEditor({ g, examId, files, upload, patch, move, remove, close }: { g: Group; examId: string; files: ExamFileView[]; upload: (f: File) => Promise<ExamFileView | null>; patch: (f: (g: Group) => Group, tag?: string) => void; move: (d: -1 | 1) => void; remove: () => void; close: () => void }) {
  const [adding, setAdding] = useState<"image" | "audio" | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (p: Partial<Group>, tag?: string) => patch((x) => ({ ...x, ...p }), tag && `${g.id}:${tag}`);
  const setPassage = (i: number, p: Passage, tag: string) => patch((x) => ({ ...x, passage: x.passage.map((y, k) => (k === i ? p : y)) }), `${g.id}:${tag}`);
  const audios = files.filter((f) => f.role === "AUDIO");
  const src = groupAudio(examId, g);
  const tool = "btn-ghost min-h-11 px-3 py-2 text-sm";
  const pick = (role: "IMAGE" | "AUDIO") => async (fs: File[]) => {
    setBusy(true);
    for (const f of fs) {
      const r = await upload(f);
      if (r?.role !== role) continue;
      patch((x) => (role === "AUDIO" ? { ...x, audioId: r.id } : { ...x, passage: [...x.passage, { kind: "image" as const, fileId: r.id }].slice(0, 60) }));
    }
    setBusy(false);
    setAdding(null);
  };
  return (
    <div className="flex flex-col gap-4 rounded-2xl border-2 border-ngoc bg-white p-4" data-testid="group-editor">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1"><span className="label">Kĩ năng</span>
          <select className="field" value={g.part} onChange={(e) => set({ part: e.target.value as Part })} data-testid="g-part">{PARTS.map((p) => <option key={p} value={p}>{PART_VI[p]}</option>)}</select>
        </label>
        <label className="flex flex-col gap-1"><span className="label">Mục lớn</span><input className="field" maxLength={200} value={g.section} placeholder="SECTION I. LISTENING" onChange={(e) => set({ section: e.target.value }, "section")} /></label>
        <label className="flex flex-col gap-1"><span className="label">Tên phần</span><input className="field" maxLength={200} value={g.title} placeholder="Part 1" onChange={(e) => set({ title: e.target.value }, "title")} /></label>
      </div>
      <RichField label="Yêu cầu của phần" value={g.instructions} max={4000} onChange={(v) => set({ instructions: v }, "how")} testId="g-instructions" />

      <fieldset className="flex flex-col gap-3">
        <legend className="label mb-1">Đoạn văn, bảng, hình dùng chung cho cả phần</legend>
        {g.passage.map((p, i) => (
          <div key={i} className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              {p.kind === "text" ? (
                <RichField label={`Đoạn văn ${i + 1}`} hideLabel blank value={p.text} max={30_000} onChange={(v) => setPassage(i, { kind: "text", text: v }, `p${i}`)} testId={`g-passage-${i}`} />
              ) : p.kind === "image" ? (
                <ExamImage examId={examId} id={p.fileId} className="max-h-48 rounded-xl border border-slate-300" />
              ) : (
                <div className="overflow-x-auto">
                  <table><tbody>
                    {p.rows.map((r, ri) => (
                      <tr key={ri}>{r.map((c, ci) => (
                        <td key={ci} className="min-w-36 border border-slate-300 p-1 align-top">
                          <textarea className="w-full resize-y rounded p-1 text-base" rows={Math.min(5, Math.max(1, Math.ceil(c.length / 24), c.split("\n").length))} aria-label={`Bảng, hàng ${ri + 1}, cột ${ci + 1}`} maxLength={4000} value={c.replace(/\*\*/g, "")}
                            onChange={(e) => setPassage(i, { kind: "table", rows: p.rows.map((x, a) => (a === ri ? x.map((y, b) => (b === ci ? e.target.value : y)) : x)) }, `p${i}-${ri}-${ci}`)} />
                        </td>
                      ))}</tr>
                    ))}
                  </tbody></table>
                </div>
              )}
            </div>
            <button type="button" aria-label={`Bỏ mục ${i + 1}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-muted hover:bg-nen" onClick={() => set({ passage: g.passage.filter((_, k) => k !== i) })}><X className="h-5 w-5" aria-hidden /></button>
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          <button type="button" className={tool} onClick={() => set({ passage: [...g.passage, { kind: "text", text: "" }] })} data-testid="g-add-passage"><Plus className="h-4 w-4" aria-hidden /> Thêm đoạn văn</button>
          <button type="button" className={tool} onClick={() => set({ passage: [...g.passage, { kind: "table", rows: [["", ""], ["", ""], ["", ""]] }] })}><Plus className="h-4 w-4" aria-hidden /> Thêm bảng</button>
          <button type="button" className={tool} onClick={() => setAdding("image")}><Plus className="h-4 w-4" aria-hidden /> Thêm hình</button>
        </div>
        {adding === "image" && <FileDrop compact disabled={busy} accept=".png,.jpg,.jpeg,.webp,.gif" onFiles={pick("IMAGE")} />}
      </fieldset>

      {(g.part === "LISTENING" || src) && (
        <fieldset className="flex flex-col gap-3">
          <legend className="label mb-1">Bài nghe</legend>
          {src && <ExamAudio src={src} label="Nghe thử bài nghe của phần này" />}
          <div className="flex flex-wrap items-end gap-3">
            <label className="flex min-w-52 flex-1 flex-col gap-1"><span className="label">File nghe</span>
              <select className="field" value={g.audioId ?? (g.audioUrl ? "web" : "")} onChange={(e) => e.target.value !== "web" && set({ audioId: e.target.value || null, ...(e.target.value ? {} : { audioUrl: null }) })} data-testid="g-audio">
                <option value="">Chưa có file nghe</option>
                {g.audioUrl && <option value="web">Bài nghe có sẵn của EduLingua</option>}
                {audios.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </label>
            <SmallNumber label="Số lần nghe" value={g.maxPlays} max={20} onChange={(n) => set({ maxPlays: n || null }, "plays")} />
            <button type="button" className={tool} onClick={() => setAdding("audio")}><Plus className="h-4 w-4" aria-hidden /> Tải file nghe</button>
          </div>
          {adding === "audio" && <FileDrop compact disabled={busy} accept=".mp3,.wav,.m4a" onFiles={pick("AUDIO")} />}
          <label className="flex flex-col gap-1"><span className="label">Lời bài nghe</span><textarea className="field" rows={5} maxLength={30_000} value={g.transcript} onChange={(e) => set({ transcript: e.target.value }, "script")} /></label>
          <label className="flex max-w-md flex-col gap-1"><span className="label">Học sinh được xem lời bài nghe</span>
            <select className="field" value={g.transcriptWhen} onChange={(e) => set({ transcriptWhen: e.target.value as Group["transcriptWhen"] })}>
              <option value="AFTER_SUBMIT">Sau khi nộp bài</option>
              <option value="NEVER">Không cho xem</option>
            </select>
          </label>
        </fieldset>
      )}
      {g.questions.length > 0 && <SmallNumber label="Điểm mỗi câu" decimal max={100} value={g.questions.every((q) => q.points === g.questions[0].points) ? g.questions[0].points : null} onChange={(n) => n !== null && patch((x) => ({ ...x, questions: x.questions.map((q) => ({ ...q, points: n })) }), `${g.id}:pts`)} />}
      <div className="flex flex-wrap items-center gap-2 border-t border-ke pt-3">
        <button type="button" className={tool} onClick={() => move(-1)}><ArrowUp className="h-4 w-4" aria-hidden /> Đưa phần lên</button>
        <button type="button" className={tool} onClick={() => move(1)}><ArrowDown className="h-4 w-4" aria-hidden /> Đưa phần xuống</button>
        <ConfirmAction question={`Xóa phần này và ${g.questions.length} câu bên trong?`} confirmLabel="Xóa" onConfirm={remove} className={`${tool} text-error`}><Trash2 className="h-4 w-4" aria-hidden /> Xóa phần</ConfirmAction>
        <button type="button" className="btn-primary ml-auto" onClick={close}><Check className="h-4 w-4" aria-hidden /> Xong phần này</button>
      </div>
    </div>
  );
}
