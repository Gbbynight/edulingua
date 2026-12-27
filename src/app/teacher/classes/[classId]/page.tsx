import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, KeyRound, Users, CalendarClock, BarChart3, BookOpen, Gauge, Brain } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getTeacherClass } from "@/server/services/class.service";
import { hsgAssignmentProgress } from "@/server/services/report.service";
import { listExamSets, listSpeakingTopics, listStories } from "@/server/services/content.service";
import { lessonOptionsForTeacher } from "@/server/services/lesson.service";
import { ApiError } from "@/server/http";
import { isPast } from "@/lib/learning";
import { CreateAssignmentForm } from "@/components/teacher/CreateAssignmentForm";

export const metadata: Metadata = { title: "Quản lý lớp" };

const MODULE_VI: Record<string, string> = { LESSONS: "Bài học", HSG: "Ôn luyện HSG", SPEAKING: "Luyện nói AI", STORIES: "Kho truyện", DICTIONARY: "Từ điển IPA", UTILITIES: "Tiện ích" };
const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

export default async function ClassPage({ params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/classes/${classId}`);
  const db = getDb();
  let data, topics, stories, exams, lessonOpts;
  try {
    [data, topics, stories, exams, lessonOpts] = await Promise.all([getTeacherClass(db, user.id, classId), listSpeakingTopics(db), listStories(db), listExamSets(db), lessonOptionsForTeacher(db, user.id)]);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  const resources = {
    LESSONS: lessonOpts,
    SPEAKING: topics.map((t) => ({ value: t.slug, label: t.titleEn })),
    STORIES: stories.map((s) => ({ value: s.slug, label: s.title })),
    HSG: exams.map((e) => ({ value: e.code, label: `${e.code} – ${e.title}` })),
    DICTIONARY: [],
  };
  const { cls, members, assignments } = data;
  const progress = await hsgAssignmentProgress(db, assignments, members.map((m) => m.id));

  return (
    <div className="flex flex-col gap-6">
      <Link href="/teacher" className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Tất cả lớp</Link>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-headline text-2xl font-bold" data-testid="class-name">{cls.name}</h1>
          <p className="text-sm text-ink-muted">Khối {cls.grade} • {cls.type === "HSG_TEAM" ? "Đội tuyển HSG" : "Lớp thường"} • Năm học {cls.schoolYear}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
        <Link href={`/teacher/classes/${cls.id}/results`} className="btn-primary" data-testid="results-link"><BarChart3 className="h-4 w-4" aria-hidden /> Kết quả bài thi &amp; Xuất Excel</Link>
        <Link href={`/teacher/classes/${cls.id}/skills`} className="btn-ghost" data-testid="skills-link"><Gauge className="h-4 w-4" aria-hidden /> Hồ sơ năng lực</Link>
        <Link href={`/teacher/classes/${cls.id}/stories`} className="btn-ghost" data-testid="story-results-link"><BookOpen className="h-4 w-4" aria-hidden /> Kết quả đọc truyện</Link>
        <Link href={`/teacher/classes/${cls.id}/mistakes`} className="btn-ghost" data-testid="mistake-analysis-link"><Brain className="h-4 w-4" aria-hidden /> Phân tích lỗi sai</Link>
        <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-center">
          <p className="flex items-center gap-1 text-[11px] font-bold text-aurora-blue"><KeyRound className="h-3.5 w-3.5" aria-hidden /> Mã tham gia lớp</p>
          <p className="font-mono text-xl font-bold tracking-widest" data-testid="join-code">{cls.joinCode}</p>
        </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <section className="rounded-lg border border-outline-variant bg-surface" aria-labelledby="members-h">
            <h2 id="members-h" className="flex items-center gap-2 border-b border-outline-variant px-5 py-3 font-headline text-base font-bold"><Users className="h-4 w-4" aria-hidden /> Học sinh ({members.length})</h2>
            {members.length === 0 ? (
              <p className="p-5 text-sm text-ink-muted">Chưa có học sinh. Gửi mã <strong className="font-mono">{cls.joinCode}</strong> để học sinh tham gia.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm" data-testid="members-table">
                  <thead className="bg-surface-low text-xs text-ink-muted">
                    <tr><th className="px-5 py-2 font-semibold">Họ tên</th><th className="px-3 py-2 font-semibold">Khối</th><th className="px-3 py-2 font-semibold">Trình độ</th><th className="px-3 py-2 font-semibold">Tham gia</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {members.map((m) => (
                      <tr key={m.id}>
                        <td className="px-5 py-2.5"><p className="font-semibold">{m.fullName}</p><p className="text-xs text-ink-muted">{m.email}</p></td>
                        <td className="px-3 py-2.5">{m.grade ?? "–"}</td>
                        <td className="px-3 py-2.5 font-mono">{m.level ?? "Chưa xếp"}</td>
                        <td className="px-3 py-2.5 text-xs text-ink-muted">{fmt.format(m.joinedAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
          <section className="rounded-lg border border-outline-variant bg-surface" aria-labelledby="assign-list-h">
            <h2 id="assign-list-h" className="flex items-center gap-2 border-b border-outline-variant px-5 py-3 font-headline text-base font-bold"><CalendarClock className="h-4 w-4" aria-hidden /> Bài tập đã giao ({assignments.length})</h2>
            {assignments.length === 0 ? (
              <p className="p-5 text-sm text-ink-muted">Chưa giao bài nào.</p>
            ) : (
              <ul className="divide-y divide-slate-100" data-testid="class-assignments">
                {assignments.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3">
                    <div>
                      <p className="font-semibold">{a.title}</p>
                      <p className="text-xs text-ink-muted">{MODULE_VI[a.module]}{a.resourceRef ? ` • ${a.resourceRef}` : ""}</p>
                      {progress[a.id] && (
                        <p className="mt-0.5 text-xs font-bold text-aurora-teal" data-testid="assignment-progress">
                          Đã nộp {progress[a.id].done}/{progress[a.id].total} học sinh
                          {a.resourceRef && <Link href={`/teacher/classes/${cls.id}/results?exam=${a.resourceRef}`} className="ml-2 text-aurora-blue underline">xem kết quả</Link>}
                        </p>
                      )}
                    </div>
                    <span className={`chip ${isPast(a.dueAt) ? "bg-slate-100 text-ink-muted" : "bg-rose-50 text-rose-700"}`}>Hạn: {fmt.format(a.dueAt)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="border-t border-outline-variant px-5 py-3 text-xs text-ink-muted">Bài giao đề HSG hiển thị số học sinh đã nộp (tính các lượt nộp sau thời điểm giao). Tiến độ các phân hệ Luyện nói, Kho truyện sẽ có khi phân hệ hoàn thiện.</p>
          </section>
        </div>
        <CreateAssignmentForm classId={cls.id} resources={resources} />
      </div>
    </div>
  );
}
