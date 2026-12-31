import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, FileSpreadsheet, Users, CheckCircle2, Gauge, AlertTriangle, Eye } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getTeacherClass } from "@/server/services/class.service";
import { getClassExamReport, listReportableExams } from "@/server/services/report.service";
import { ApiError } from "@/server/http";
import { PrintButton } from "@/components/teacher/PrintButton";
import { MarkedText } from "@/components/ui/MarkedText";
import { answerLabel, isTrial } from "@/lib/exam-labels";
import { setRef } from "@/lib/skill-lessons";
import { gradeLabel } from "@/lib/exam-grade";

export const metadata: Metadata = { title: "Kết quả bài thi của lớp" };

const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });
const num = (n: number | null) => (n === null ? "–" : n.toLocaleString("vi-VN", { maximumFractionDigits: 2 }));

export default async function ClassResultsPage({ params, searchParams }: { params: Promise<{ classId: string }>; searchParams: Promise<{ exam?: string }> }) {
  const { classId } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/classes/${classId}/results`);
  const db = getDb();
  let cls, exams;
  try {
    [{ cls }, exams] = await Promise.all([getTeacherClass(db, user.id, classId), listReportableExams(db)]);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  const sp = await searchParams;
  const preferred = exams.find((e) => e.grade === cls.grade) ?? exams[0];
  const code = exams.find((e) => e.code === sp.exam)?.code ?? preferred?.code;

  if (!code) {
    return (
      <div className="flex flex-col gap-4">
        <Link href={`/teacher/classes/${classId}`} className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> {cls.name}</Link>
        <p className="card p-6 text-sm text-ink-muted">Chưa có bộ đề nào mở làm bài.</p>
      </div>
    );
  }
  const r = await getClassExamReport(db, user.id, classId, code);
  const s = r.summary;
  const maxBand = Math.max(1, ...s.bands.map((b) => b.count));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href={`/teacher/classes/${classId}`} className="flex items-center gap-1 text-sm font-bold text-aurora-blue hover:underline print:hidden"><ArrowLeft className="h-4 w-4" aria-hidden /> {cls.name}</Link>
          <h1 className="mt-1 font-headline text-2xl font-bold">Kết quả bài thi – {cls.name}</h1>
          <p className="text-sm text-ink-muted" data-testid="report-exam">{r.exam.code} • {r.exam.title} • {r.exam.questionCount} câu • {r.exam.durationMinutes} phút</p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <a href={`/api/v1/teacher/classes/${classId}/report?exam=${encodeURIComponent(code)}&format=xlsx`} className="btn-primary" download data-testid="export-xlsx">
            <FileSpreadsheet className="h-4 w-4" aria-hidden /> Tải Excel
          </a>
          <PrintButton />
        </div>
      </div>

      <nav aria-label="Chọn đề" className="flex flex-wrap gap-2 print:hidden">
        {exams.map((e) => (
          <Link key={e.code} href={`?exam=${e.code}`} aria-current={e.code === code ? "true" : undefined}
            className={`chip border px-3 py-1 text-xs ${e.code === code ? "border-aurora-blue bg-aurora-blue text-white" : "border-slate-200 bg-white text-ink-muted"}`}>
            {setRef(e)} • {gradeLabel(e.grade)}
          </Link>
        ))}
      </nav>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Chỉ số tổng hợp">
        {[
          { Icon: Users, label: "Đã nộp / sĩ số", value: `${s.submitted}/${s.students}`, testid: "kpi-submitted" },
          { Icon: CheckCircle2, label: "Tỷ lệ hoàn thành", value: `${Math.round(s.completionRate * 100)}%`, testid: "kpi-completion" },
          { Icon: Gauge, label: "Điểm TB (cao nhất)", value: num(s.avgBestTen), testid: "kpi-avg" },
          { Icon: AlertTriangle, label: "Chưa làm / chờ chấm", value: `${s.notSubmitted.length} / ${s.pendingGrading}`, testid: "kpi-missing" },
        ].map((k) => (
          <article key={k.label} className="rounded-lg border border-outline-variant bg-surface p-4">
            <span className="flex items-center gap-1.5 text-xs text-ink-muted"><k.Icon className="h-4 w-4" aria-hidden /> {k.label}</span>
            <p className="mt-1 font-headline text-3xl font-bold text-aurora-teal tabular" data-testid={k.testid}>{k.value}</p>
          </article>
        ))}
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-lg border border-outline-variant bg-surface lg:col-span-2" aria-labelledby="students-h">
          <h2 id="students-h" className="border-b border-outline-variant px-5 py-3 font-headline text-base font-bold">Kết quả từng học sinh</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm" data-testid="results-table">
              <thead className="bg-surface-low text-xs text-ink-muted">
                <tr>
                  <th className="px-5 py-2 font-semibold">Học sinh</th>
                  <th className="px-3 py-2 text-center font-semibold">Lượt</th>
                  <th className="px-3 py-2 text-center font-semibold">Cao nhất</th>
                  <th className="px-3 py-2 text-center font-semibold">Gần nhất</th>
                  <th className="px-3 py-2 font-semibold">Nộp lúc</th>
                  <th className="px-3 py-2 print:hidden"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {r.rows.map((row) => (
                  <tr key={row.studentId} data-student={row.fullName}>
                    <td className="px-5 py-2.5"><p className="font-semibold">{row.fullName}</p><p className="text-xs text-ink-muted">{row.email}</p></td>
                    <td className="px-3 py-2.5 text-center font-mono">{row.attempts}</td>
                    <td className="px-3 py-2.5 text-center font-mono font-bold">{num(row.bestTen)}</td>
                    <td className="px-3 py-2.5 text-center font-mono">{row.attempts ? `${num(row.latestTen)} (${row.latestScore}/${row.maxScore})` : "–"}</td>
                    <td className="px-3 py-2.5 text-xs text-ink-muted">
                      {row.latestSubmittedAt ? fmt.format(row.latestSubmittedAt) : <span className="chip bg-warning-container text-on-warning-container">Chưa làm</span>}
                      {row.latestAuto && <span className="block text-[11px]">Tự nộp khi hết giờ</span>}
                      {row.latestPending && <span className="chip mt-1 bg-warning-container text-on-warning-container" data-testid="needs-grading">Chờ chấm bài viết</span>}
                    </td>
                    <td className="px-3 py-2.5 text-right print:hidden">
                      {row.latestAttemptId && (
                        <Link href={`/teacher/classes/${classId}/attempts/${row.latestAttemptId}`} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-bold hover:bg-slate-50">
                          <Eye className="h-3.5 w-3.5" aria-hidden /> {row.latestPending ? "Chấm bài" : "Xem bài"}
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {r.rows.length === 0 && <p className="p-5 text-sm text-ink-muted">Lớp chưa có học sinh.</p>}
        </section>

        <aside className="flex flex-col gap-4">
          <section className="rounded-lg border border-outline-variant bg-surface p-5" aria-labelledby="bands-h">
            <h2 id="bands-h" className="font-headline text-base font-bold">Phổ điểm (điểm cao nhất)</h2>
            <ul className="mt-3 flex flex-col gap-2 text-xs">
              {s.bands.map((b) => (
                <li key={b.key} className="grid grid-cols-[90px_1fr_24px] items-center gap-2">
                  <span>{b.label}</span>
                  <span className="h-3 overflow-hidden rounded-full bg-slate-100"><span className="block h-full rounded-full bg-aurora-teal" style={{ width: `${(b.count / maxBand) * 100}%` }} /></span>
                  <span className="text-right font-mono font-bold">{b.count}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-lg border border-outline-variant bg-surface p-5" aria-labelledby="hard-h">
            <h2 id="hard-h" className="font-headline text-base font-bold">Câu nhiều học sinh sai</h2>
            {s.hardestQuestions.length === 0 ? (
              <p className="mt-2 text-sm text-ink-muted">Chưa có dữ liệu.</p>
            ) : (
              <ol className="mt-3 flex flex-col gap-3 text-sm" data-testid="hardest">
                {s.hardestQuestions.map((h) => {
                  const q = r.questions[h.position - 1];
                  return (
                    <li key={h.questionId} className="rounded-xl bg-rose-50 p-3">
                      <p className="text-xs font-bold text-rose-700">Câu {h.position} • đúng {h.correct}/{h.answered} ({Math.round((h.rate ?? 0) * 100)}%)</p>
                      <p className="mt-1 text-xs"><MarkedText text={q.prompt} /></p>
                      {q.options && <p className="mt-1 text-xs text-ink-muted">{q.options.map((o, k) => <span key={k} className="mr-2 inline-block"><MarkedText text={answerLabel(q.options, k)} /></span>)}</p>}
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
          {s.notSubmitted.length > 0 && (
            <section className="rounded-lg border border-amber-200 bg-warning-container p-5 text-sm text-on-warning-container">
              <h2 className="font-headline text-base font-bold">Chưa làm ({s.notSubmitted.length})</h2>
              <p className="mt-1">{s.notSubmitted.join(", ")}</p>
            </section>
          )}
        </aside>
      </div>

      <section className="rounded-lg border border-outline-variant bg-surface p-5" aria-labelledby="perq-h">
        <h2 id="perq-h" className="font-headline text-base font-bold">Tỷ lệ đúng theo câu (lượt nộp gần nhất)</h2>
        <ol className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6" data-testid="per-question">
          {s.questionStats.map((q) => (
            <li key={q.questionId} className="rounded-lg border border-slate-200 p-2 text-xs">
              <p className="font-bold">Câu {q.position}</p>
              <p className="font-mono">{q.rate === null ? "–" : `${Math.round(q.rate * 100)}%`} <span className="text-ink-muted">({q.correct}/{q.answered})</span></p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-ink-muted">Điểm chấm tự động phần trắc nghiệm & điền từ.{isTrial(r.exam.status) && " Bộ đề thử nghiệm – đáp án chờ giáo viên rà soát."}</p>
      </section>
    </div>
  );
}
