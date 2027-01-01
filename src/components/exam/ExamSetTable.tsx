import Link from "next/link";
import { Presentation, Tags } from "lucide-react";
import { sourceNoteFor } from "@/lib/exam-labels";
import { ENTRANCE_GRADE } from "@/lib/exam-grade";

export type StaffExamRow = { code: string; title: string; grade: number; status: string; sourceNote: string | null; questions: number; attempts: number };

export const STATUS_VI: Record<string, string> = { DRAFT: "Bản nháp", IN_REVIEW: "Thử nghiệm", PUBLISHED: "Đã phát hành", ARCHIVED: "Lưu trữ" };

/** Bảng bộ đề cho giáo viên/quản trị; `actions` cho phép quản trị thêm nút đổi trạng thái, `select` thêm cột ô chọn. */
export function ExamSetTable({ rows, presentBase, labelsBase, actions, select }: { rows: StaffExamRow[]; presentBase: string; labelsBase?: string; actions?: (r: StaffExamRow) => React.ReactNode; select?: (r: StaffExamRow) => React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-2xl bg-surface shadow-[0_1px_3px_rgb(27_42_74/0.12)]">
      <table className="w-full min-w-[640px] text-sm">
        <thead className="bg-nen text-left text-ink-muted">
          <tr>{select && <th className="p-3">Chọn</th>}<th className="p-3">Mã</th><th className="p-3">Bộ đề</th><th className="p-3">Lớp</th><th className="p-3">Số câu</th><th className="p-3">Trạng thái</th><th className="p-3">Thao tác</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.code} className="border-t border-ke" data-testid="exam-row">
              {select && <td className="px-1">{select(r)}</td>}
              <td className="p-3 font-bold">{r.code}</td>
              <td className="p-3">{r.title}{sourceNoteFor(r.sourceNote, r.status) && <span className="block text-xs text-ink-muted">{sourceNoteFor(r.sourceNote, r.status)}</span>}</td>
              <td className="p-3">{r.grade === ENTRANCE_GRADE ? "Vào 10" : r.grade}</td>
              <td className="p-3">{r.questions}</td>
              <td className="p-3" data-testid="exam-status">{STATUS_VI[r.status] ?? r.status}</td>
              <td className="p-3">
                <div className="flex flex-wrap gap-2">
                  {r.status !== "ARCHIVED" && r.questions > 0 && (
                    <Link href={`${presentBase}/${encodeURIComponent(r.code)}`} className="btn-ghost min-h-11"><Presentation className="h-4 w-4" aria-hidden /> Trình chiếu</Link>
                  )}
                  {labelsBase && r.questions > 0 && (
                    <Link href={`${labelsBase}/${encodeURIComponent(r.code)}`} className="btn-ghost min-h-11" data-testid="labels-link"><Tags className="h-4 w-4" aria-hidden /> Nhãn kiến thức</Link>
                  )}
                  {actions?.(r)}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
