import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { classStoryReport } from "@/server/services/story-exercise.service";
import { ReadingStagesCompact } from "@/components/teacher/ReadingStages";

export const metadata: Metadata = { title: "Kết quả đọc truyện" };

const STATUS_CLS: Record<string, string> = {
  NOT_STARTED: "bg-slate-100 text-slate-500",
  OPENED: "bg-sky-50 text-sky-700",
  IN_PROGRESS: "bg-amber-50 text-amber-800",
  COMPLETED: "bg-emerald-50 text-emerald-700",
};
const fmtDuration = (s: number) => (s >= 60 ? `${Math.floor(s / 60)} phút` : s > 0 ? `${s} giây` : "–");

const PAGE_SIZE = 30;

export default async function ClassStories({ params, searchParams }: { params: Promise<{ classId: string }>; searchParams: Promise<{ page?: string }> }) {
  const { classId } = await params;
  const requested = Number((await searchParams).page) || 1;
  const user = await requireRole(["TEACHER"], `/teacher/classes/${classId}/stories`);
  const r = await classStoryReport(getDb(), user.id, classId, { page: requested, pageSize: PAGE_SIZE }).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  });
  return (
    <div className="flex flex-col gap-4">
      <Link href={`/teacher/classes/${classId}`} className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Lớp {r.cls.name}</Link>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-headline text-2xl font-bold">Kết quả đọc truyện – {r.cls.name}</h1>
          <p className="text-sm text-ink-muted">{r.totalStudents} học sinh • số liệu thực tế từ hệ thống, ô “–” là chưa có dữ liệu.</p>
        </div>
        <a href={`/api/v1/teacher/classes/${classId}/stories/export`} className="btn-primary px-4 py-2 text-sm" data-testid="story-export"><Download className="h-4 w-4" aria-hidden /> Xuất Excel</a>
      </div>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5" data-testid="story-summary">
        {r.stories.map((s) => (
          <div key={s.id} className="card flex flex-col gap-1 p-3">
            <p className="truncate text-sm font-bold" lang="en" title={s.title}>{s.title}</p>
            <p className="text-xs text-ink-muted">Level {s.readingLevel}</p>
            <div className="mt-1 flex items-baseline justify-between text-xs">
              <span>Hoàn thành</span><span className="font-mono text-base font-bold text-aurora-teal">{s.completionRate}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-aurora-teal" style={{ width: `${s.completionRate}%` }} /></div>
            <p className="text-xs text-ink-muted">Điểm TB gần nhất: {s.avgLatestPct === null ? "–" : `${s.avgLatestPct}%`}</p>
          </div>
        ))}
      </section>
      <p className="text-xs text-ink-muted">“Hoàn thành” = đã nghe hết đọc mẫu, hoặc đã xem hết mọi câu với thời gian đọc thực tế đủ tối thiểu (≤ 250 từ/phút); truyện có bài tập thì cần thêm đã nộp bài. “Đã xem” chỉ là dấu hiệu câu đã hiển thị trên màn hình, không phải bằng chứng chắc chắn đã đọc. Thời gian đọc chỉ tính khi trang truyện đang mở, hiển thị và học sinh có thao tác.</p>

      {r.students.length === 0 ? (
        <p className="card p-5 text-sm text-ink-muted">Lớp chưa có học sinh.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[980px] text-left text-sm" data-testid="story-report">
            <thead className="bg-slate-50 text-xs text-ink-muted">
              <tr>
                <th className="sticky left-0 z-10 bg-slate-50 px-3 py-2">Học sinh</th>
                {r.stories.map((s) => <th key={s.id} className="min-w-[170px] px-3 py-2" lang="en">{s.title}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {r.students.map((st) => (
                <tr key={st.id} data-student={st.fullName}>
                  <td className="sticky left-0 z-10 bg-white px-3 py-2 font-semibold">{st.fullName}</td>
                  {r.stories.map((s) => {
                    const c = st.stories[s.id];
                    return (
                      <td key={s.id} className="px-2 py-2 align-top text-xs">
                        {c.status === "NOT_STARTED" ? (
                          <span className={`chip ${STATUS_CLS[c.status]}`} data-testid="status-chip">{c.statusVi}</span>
                        ) : (
                          <Link href={`/teacher/classes/${classId}/stories/${st.id}/${s.slug}`} className="flex flex-col gap-1 rounded-lg p-1.5 hover:bg-slate-50" data-testid="story-cell">
                            <span className={`chip self-start ${STATUS_CLS[c.status]}`} data-testid="status-chip">{c.statusVi}</span>
                            <ReadingStagesCompact s={c.stages} />
                            <span className="text-ink-muted" title="Thời gian đọc thực tế"><span aria-hidden>⏱ </span>{fmtDuration(c.secondsSpent)}</span>
                            {c.latest ? (
                              <>
                                {c.latest.comprehension && c.latest.vocabulary && <span>Đọc hiểu <b>{c.latest.comprehension.correct}/{c.latest.comprehension.total}</b> • Từ vựng <b>{c.latest.vocabulary.correct}/{c.latest.vocabulary.total}</b></span>}
                                <span className="text-ink-muted">
                                  {c.attempts} lần • tốt nhất {c.best!.score}/{c.best!.maxScore}
                                  {c.improvement !== null && (
                                    <span className={`ml-1 inline-flex items-center gap-0.5 font-bold ${c.improvement >= 0 ? "text-success" : "text-error"}`}>
                                      <span aria-hidden>{c.improvement >= 0 ? "↗" : "↘"}</span>{c.improvement > 0 ? "+" : ""}{c.improvement}%
                                    </span>
                                  )}
                                </span>
                              </>
                            ) : null}
                            {c.recordings > 0 && (
                              <span><span aria-hidden>🎙 </span>{c.recordings} bản ghi{c.pronunciation ? ` • phát âm ${c.pronunciation.avg}%` : ""}</span>
                            )}
                            {c.latest?.hasRetell && (
                              <span className={`inline-flex items-center gap-1 ${c.latest.reviewed ? "text-success" : "text-amber-700"}`}>
                                <span aria-hidden>💬 </span>{c.latest.reviewed ? `Đã nhận xét${c.latest.rubricTotal !== null ? ` • ${c.latest.rubricTotal}/16` : ""}` : "Chờ nhận xét"}
                              </span>
                            )}
                          </Link>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {r.totalStudents > r.pageSize && (
        <nav className="flex items-center justify-center gap-3 text-sm" aria-label="Phân trang học sinh" data-testid="student-pager">
          {r.page > 1 ? <Link className="btn-ghost px-3 py-1.5" href={`?page=${r.page - 1}`}>← Trước</Link> : <span className="px-3 py-1.5 text-ink-muted">← Trước</span>}
          <span>Học sinh {(r.page - 1) * r.pageSize + 1}–{Math.min(r.page * r.pageSize, r.totalStudents)} / {r.totalStudents}</span>
          {r.page * r.pageSize < r.totalStudents ? <Link className="btn-ghost px-3 py-1.5" href={`?page=${r.page + 1}`}>Sau →</Link> : <span className="px-3 py-1.5 text-ink-muted">Sau →</span>}
        </nav>
      )}
    </div>
  );
}
