"use client";
import type { Group, Passage } from "@/lib/teacher-exam/model";
import { MarkedText } from "@/components/ui/MarkedText";

export const fileUrl = (examId: string, id: string) => `/api/v1/teacher/exams/${examId}/files/${id}`;

/** Hình trong đề: lấy qua API có kiểm tra quyền nên không dùng được bộ tối ưu hình chung. */
export function ExamImage({ examId, id, className }: { examId: string; id: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={fileUrl(examId, id)} alt="Hình trong đề" loading="lazy" className={className ?? "max-h-96 max-w-full rounded-xl border border-slate-300"} />;
}
export function ExamAudio({ src, label }: { src: string; label: string }) {
  return <audio controls preload="none" src={src} aria-label={label} className="w-full max-w-xl" />;
}
export const groupAudio = (examId: string, g: Group) => (g.audioId ? fileUrl(examId, g.audioId) : g.audioUrl);

export function PassageView({ passage, examId }: { passage: readonly Passage[]; examId: string }) {
  return (
    <div className="flex flex-col gap-3">
      {passage.map((p, i) =>
        p.kind === "text" ? (
          <div key={i} className="whitespace-pre-line break-words"><MarkedText text={p.text} /></div>
        ) : p.kind === "image" ? (
          <ExamImage key={i} examId={examId} id={p.fileId} />
        ) : (
          <TableView key={i} rows={p.rows} />
        ),
      )}
    </div>
  );
}
export function TableView({ rows }: { rows: readonly (readonly string[])[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, k) => <td key={k} className="whitespace-pre-line border border-slate-400 px-2 py-1 align-top"><MarkedText text={c} /></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
