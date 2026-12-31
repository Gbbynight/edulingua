import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { getTeacherClass } from "@/server/services/class.service";
import { classMistakeAnalysis, type ClassAnalysisFilters } from "@/server/services/review.service";
import { BackLink } from "@/components/ui/BackLink";
import { PromptText } from "@/components/ui/MarkedText";
import { KNOWLEDGE_GROUP_ORDER, KNOWLEDGE_GROUPS, isKnowledgeGroup } from "@/lib/knowledge-tags";
import { can } from "@/lib/rbac";
import { EXAM_GRADES, gradeLabel } from "@/lib/exam-grade";

export const metadata: Metadata = { title: "Phân tích lỗi sai của lớp" };

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** v0.13 – Phân tích lỗi sai: chỉ lớp giáo viên phụ trách; không xếp hạng học sinh; không thông tin cá nhân ngoài họ tên. */
export default async function ClassMistakes({ params, searchParams }: { params: Promise<{ classId: string }>; searchParams: Promise<SP> }) {
  const { classId } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/classes/${classId}/mistakes`);
  if (!can(user.role, "review.analytics_own_class")) notFound();
  const sp = await searchParams;
  const db = getDb();
  let cls, members;
  try {
    ({ cls, members } = await getTeacherClass(db, user.id, classId));
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  const daysRaw = one(sp.days);
  const f: ClassAnalysisFilters = {
    days: daysRaw === "all" ? null : daysRaw === "7" ? 7 : daysRaw === "90" ? 90 : 30,
    group: isKnowledgeGroup(one(sp.group)) ? (one(sp.group) as ClassAnalysisFilters["group"]) : undefined,
    set: /^[A-Za-z0-9_-]{1,20}$/.test(one(sp.set) ?? "") ? one(sp.set) : undefined,
    grade: (EXAM_GRADES as readonly number[]).includes(Number(one(sp.grade))) ? Number(one(sp.grade)) : undefined,
  };
  const a = await classMistakeAnalysis(db, members.map((m) => m.id), f);
  return (
    <div className="flex flex-col gap-6">
      <BackLink href={`/teacher/classes/${classId}`} label={cls.name} />
      <div>
        <h1 className="font-headline text-2xl font-bold">Phân tích lỗi sai – {cls.name}</h1>
        <p className="text-sm text-ink-muted">
          Tính từ câu trả lời khách quan trong bài thi đã nộp và các lượt Smart Review của {a.totals.students} học sinh trong lớp. {a.totals.answered} lượt trả lời, {a.totals.wrong} lượt sai. Chỉ báo hỗ trợ dạy học, không phải điểm đánh giá.
        </p>
      </div>

      <form method="get" className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4 shadow-sm" data-testid="analysis-filters">
        <Sel name="days" label="Khoảng thời gian" value={daysRaw ?? "30"} options={[["7", "7 ngày"], ["30", "30 ngày"], ["90", "90 ngày"], ["all", "Toàn bộ"]]} />
        <Sel name="grade" label="Khối" value={one(sp.grade) ?? ""} options={[["", "Mọi khối"], ...EXAM_GRADES.map((g): [string, string] => [String(g), gradeLabel(g)])]} />
        <Sel name="group" label="Chủ điểm (nhóm)" value={one(sp.group) ?? ""} options={[["", "Mọi nhóm"], ...KNOWLEDGE_GROUP_ORDER.map((g) => [g, KNOWLEDGE_GROUPS[g]] as [string, string])]} />
        <label className="flex flex-col gap-1 text-sm font-semibold">
          Bộ đề
          <input name="set" defaultValue={f.set ?? ""} placeholder="VD: HSG8-01" className="field min-h-11 w-36 py-2" />
        </label>
        <button type="submit" className="btn-primary">Xem</button>
      </form>

      {a.suggestions.length > 0 && (
        <section className="rounded-2xl border-l-[6px] border-l-hoi bg-[#FDF5EE] p-4" data-testid="analysis-suggestions">
          <h2 className="font-headline text-lg font-semibold">Gợi ý ôn cho cả lớp</h2>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {a.suggestions.map((s) => <li key={s.key}>Ôn lại <strong>{s.label}</strong>: tỷ lệ sai {s.wrongRate}% ({s.wrong}/{s.answered} lượt), {s.studentsNeedWork} học sinh cần củng cố.</li>)}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-2" aria-labelledby="topics-h">
        <h2 id="topics-h" className="font-headline text-xl font-semibold">{f.group ? `Chủ điểm trong nhóm ${KNOWLEDGE_GROUPS[f.group]}` : "Nhóm kiến thức học sinh thường sai"}</h2>
        {a.topics.length === 0 ? <p className="card p-4 text-sm text-ink-muted" data-testid="analysis-empty">Chưa có lượt trả lời nào trong khoảng thời gian này.</p> : (
          <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
            <table className="w-full min-w-[600px] text-sm" data-testid="analysis-topics">
              <thead className="bg-nen text-left text-xs uppercase tracking-wide text-ink-muted">
                <tr><th className="p-3">Nhóm / chủ điểm</th><th className="p-3 text-right">Lượt trả lời</th><th className="p-3 text-right">Lượt sai</th><th className="p-3 text-right">Tỷ lệ sai</th><th className="p-3 text-right">HS cần củng cố</th><th className="p-3 text-right">HS chưa đủ dữ liệu</th></tr>
              </thead>
              <tbody>
                {a.topics.map((t) => (
                  <tr key={t.key} className="border-t border-ke">
                    <th scope="row" className="p-3 text-left font-semibold">{f.group ? t.label : <Link href={`?${new URLSearchParams({ days: daysRaw ?? "30", group: t.group, ...(f.grade ? { grade: String(f.grade) } : {}), ...(f.set ? { set: f.set } : {}) })}`} className="hover:underline">{t.label}</Link>}</th>
                    <td className="p-3 text-right tabular">{t.answered}</td><td className="p-3 text-right tabular">{t.wrong}</td>
                    <td className="p-3 text-right font-bold tabular">{t.wrongRate}%</td><td className="p-3 text-right tabular">{t.studentsNeedWork}</td><td className="p-3 text-right tabular">{t.studentsInsufficient}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {a.questions.length > 0 && (
        <section className="flex flex-col gap-2" aria-labelledby="hardq-h">
          <h2 id="hardq-h" className="font-headline text-xl font-semibold">Câu hỏi có tỷ lệ sai cao <span className="text-sm font-normal text-ink-muted">(từ 3 lượt làm, sai từ 50%)</span></h2>
          <ul className="flex flex-col gap-2" data-testid="analysis-questions">
            {a.questions.map((q) => (
              <li key={q.questionId} className="card flex flex-col gap-1 p-4">
                <span className="text-xs font-bold text-ink-muted">{q.setCode} · Câu {q.position} · {q.tag} · sai {q.wrong}/{q.answered} ({q.wrongRate}%)</span>
                <p className="de-thi line-clamp-2 text-base"><PromptText text={q.prompt} /></p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-2" aria-labelledby="progress-h">
        <h2 id="progress-h" className="font-headline text-xl font-semibold">Tiến độ Smart Review của học sinh</h2>
        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="w-full min-w-[600px] text-sm" data-testid="analysis-students">
            <thead className="bg-nen text-left text-xs uppercase tracking-wide text-ink-muted">
              <tr><th className="p-3">Học sinh</th><th className="p-3 text-right">Câu trong kho ôn</th><th className="p-3 text-right">Cần ôn</th><th className="p-3 text-right">Quá hạn</th><th className="p-3 text-right">Đã ghi nhớ</th><th className="p-3 text-right">Lượt ôn 7 ngày</th><th className="p-3">Trạng thái</th></tr>
            </thead>
            <tbody>
              {a.students.map((s) => (
                <tr key={s.userId} className="border-t border-ke" data-testid="analysis-student">
                  <th scope="row" className="p-3 text-left font-semibold">{s.fullName}</th>
                  <td className="p-3 text-right tabular">{s.total}</td><td className="p-3 text-right tabular">{s.toReview}</td><td className="p-3 text-right tabular">{s.overdue}</td>
                  <td className="p-3 text-right tabular">{s.mastered}</td><td className="p-3 text-right tabular">{s.reviews7d}</td>
                  <td className="p-3">{s.total === 0 ? "Chưa có câu sai" : s.done ? <span className="chip bg-emerald-50 text-emerald-800">Đã ôn hết câu đến hạn</span> : <span className="chip bg-orange-50 text-[#7A3409]">Còn câu cần ôn</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-ink-muted">Sắp theo họ tên. Không công khai danh sách này cho học sinh.</p>
      </section>
    </div>
  );
}

function Sel({ name, label, value, options }: { name: string; label: string; value: string; options: [string, string][] }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-semibold">
      {label}
      <select name={name} defaultValue={value} className="field min-h-11 py-2">
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}
