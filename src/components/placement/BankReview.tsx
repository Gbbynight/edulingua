/** Trang duyệt ngân hàng câu đầu vào (dùng chung cho giáo viên và quản trị viên). */
import Link from "next/link";
import { PLACEMENT_SKILLS, PLACEMENT_SKILL_VI } from "@/lib/placement";
import { coverage, listBank } from "@/server/services/placement-bank.service";
import { BankItemCard } from "./BankItemCard";
import { BankFlash } from "./BankFlash";
import { MarkedText } from "@/components/ui/MarkedText";

type Data = Awaited<ReturnType<typeof listBank>>;
const STATUS_TABS = [
  { v: "IN_REVIEW", label: "Chờ duyệt" },
  { v: "PUBLISHED", label: "Đã duyệt" },
  { v: "ARCHIVED", label: "Đã bỏ" },
];

export function BankReview({ base, grade, status, data, allItems }: { base: string; grade: number; status: string; data: Data; allItems: { grade: number; skill: string; status: string }[] }) {
  const cov = coverage(allItems);
  const count = (g: number, s: string) => data.counts.filter((c) => c.grade === g && c.status === s).reduce((n, c) => n + c.n, 0);
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-headline text-2xl font-bold">Ngân hàng câu kiểm tra đầu vào</h1>
        <p className="text-sm text-ink-muted">
          Câu hỏi theo khối và độ khó. Câu do AI soạn nháp chỉ được dùng trong bài kiểm tra <b>sau khi thầy cô duyệt</b>. Mỗi chặng của bài kiểm tra có 18 câu của một lớp: câu đã duyệt được dùng trước, còn thiếu thì lấy từ bộ câu có sẵn. Bài đọc, bài nghe chỉ được thay khi đã duyệt đủ 3 câu của bài đó. Từ vựng dùng bộ câu có sẵn.
        </p>
      </div>
      <BankFlash />
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full min-w-[36rem] text-sm" data-testid="bank-coverage">
          <caption className="px-3 py-2 text-left text-xs font-bold text-ink-muted">Số câu đã duyệt theo khối × kỹ năng</caption>
          <thead className="bg-slate-50 text-xs"><tr><th className="px-3 py-2 text-left">Khối</th>{PLACEMENT_SKILLS.filter((s) => s !== "VOCABULARY").map((s) => <th key={s} className="px-2 py-2">{PLACEMENT_SKILL_VI[s]}</th>)}</tr></thead>
          <tbody>
            {[6, 7, 8, 9].map((g) => (
              <tr key={g} className="border-t border-slate-100"><td className="px-3 py-1.5 font-bold">Lớp {g}</td>{PLACEMENT_SKILLS.filter((s) => s !== "VOCABULARY").map((s) => <td key={s} className="px-2 py-1.5 text-center font-mono tabular">{cov[g][s] || <span className="text-ink-muted">Có sẵn</span>}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <nav className="flex flex-wrap gap-2" aria-label="Chọn khối">
        {[6, 7, 8, 9].map((g) => (
          <Link key={g} href={`${base}?grade=${g}&status=${status}`} className={`chip px-3 py-1.5 ${g === grade ? "bg-aurora-blue text-white" : "bg-slate-100"}`}>Lớp {g} ({count(g, "IN_REVIEW")} chờ duyệt)</Link>
        ))}
      </nav>
      <nav className="flex flex-wrap gap-2" aria-label="Trạng thái">
        {STATUS_TABS.map((t) => (
          <Link key={t.v} href={`${base}?grade=${grade}&status=${t.v}`} className={`chip px-3 py-1.5 ${t.v === status ? "bg-ink text-white" : "bg-slate-100"}`}>{t.label}</Link>
        ))}
      </nav>
      {PLACEMENT_SKILLS.map((s) => {
        const its = data.items.filter((i) => i.skill === s);
        if (!its.length) return null;
        const groupKeys = [...new Set(its.map((i) => i.groupKey).filter(Boolean))] as string[];
        return (
          <section key={s} className="flex flex-col gap-3" aria-labelledby={`bank-${s}`}>
            <h2 id={`bank-${s}`} className="font-headline text-lg font-bold">{PLACEMENT_SKILL_VI[s]} ({its.length})</h2>
            {groupKeys.map((k) => {
              const g = data.groups.find((x) => x.key === k);
              return g ? (
                <div key={k} className="rounded-2xl bg-slate-50 p-4 text-sm">
                  <p className="font-bold">{g.title} <span className="font-normal text-ink-muted">(độ khó {g.difficulty})</span></p>
                  <p className="mt-1 whitespace-pre-line"><MarkedText text={g.passage ?? g.transcript ?? ""} /></p>
                  {g.transcript && <p className="mt-1 text-xs text-ink-muted">Lời thoại bài nghe – học sinh nghe bằng giọng đọc của máy, không thấy chữ.</p>}
                </div>
              ) : null;
            })}
            <ul className="flex flex-col gap-3">{its.map((i) => <BankItemCard key={i.id} item={i} />)}</ul>
          </section>
        );
      })}
      {data.items.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-ink-muted">Không có câu nào ở mục này.</p>}
    </div>
  );
}
