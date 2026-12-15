import Link from "next/link";
import { CURRICULUM, CURRICULUM_SOURCES } from "@/lib/curriculum";

/** Khung chương trình 6–9: tên Unit + ngữ pháp trọng tâm (chỉ thông tin khung). */
export function CurriculumTable({ grade, basePath }: { grade: 6 | 7 | 8 | 9; basePath: string }) {
  return (
    <div className="flex flex-col gap-4">
      <nav aria-label="Chọn khối" className="flex flex-wrap gap-2">
        {([6, 7, 8, 9] as const).map((g) => (
          <Link key={g} href={`${basePath}?grade=${g}`} aria-current={g === grade ? "true" : undefined}
            className={`chip border px-3 py-1 text-xs ${g === grade ? "border-aurora-blue bg-aurora-blue text-white" : "border-slate-200 bg-white text-ink-muted"}`}>
            Lớp {g}
          </Link>
        ))}
      </nav>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm" data-testid="curriculum-table">
          <thead className="bg-slate-50 text-xs text-ink-muted">
            <tr><th className="px-4 py-2">Unit</th><th className="px-4 py-2">Chủ đề</th><th className="px-4 py-2">Ngữ pháp trọng tâm</th><th className="px-4 py-2">Mã</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {CURRICULUM[grade].map((u) => (
              <tr key={u.unit}>
                <td className="px-4 py-2.5 font-mono font-bold text-aurora-blue">{u.unit}</td>
                <td className="px-4 py-2.5"><p className="font-semibold">{u.title}</p><p className="text-xs text-ink-muted">{u.topicVi}</p></td>
                <td className="px-4 py-2.5"><ul className="flex flex-wrap gap-1.5">{u.grammar.map((g) => <li key={g} className="chip border border-blue-100 bg-blue-50 text-aurora-blue">{g}</li>)}</ul></td>
                <td className="px-4 py-2.5 font-mono text-xs text-ink-muted">G{grade}-U{u.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-ink-muted">
        Khung chương trình Tiếng Anh {grade} (bộ Global Success – GDPT 2018), đối chiếu từ các trang tổng hợp công khai ({CURRICULUM_SOURCES.join(", ")}). Chỉ gồm tên Unit và điểm ngữ pháp; các nguồn có chỗ chưa thống nhất nên cần giáo viên rà soát. Câu hỏi trong đề được gắn mã Unit (vd. G8-U9) để ôn đúng trọng tâm.
      </p>
    </div>
  );
}
