import Link from "next/link";
import type { Metadata } from "next";
import { Users, KeyRound, ClipboardList, ArrowRight, FilePlus2 } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listTeacherClasses } from "@/server/services/class.service";
import { CreateClassForm } from "@/components/teacher/CreateClassForm";
import { PhaseNotice } from "@/components/ui/Status";
import { currentSchoolYear } from "@/lib/learning";

export const metadata: Metadata = { title: "Không gian Giáo viên" };

export default async function TeacherDashboard() {
  const user = await requireRole(["TEACHER"], "/teacher");
  const classes = await listTeacherClasses(getDb(), user.id);
  const students = classes.reduce((s, c) => s + c.memberCount, 0);
  const open = classes.reduce((s, c) => s + c.openAssignments, 0);
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl font-bold sm:text-3xl">Tổng quan Lớp học &amp; Đội tuyển HSG</h1>
        <p className="mt-0.5 text-sm text-ink-muted">Chào {user.fullName}. Bạn chỉ xem được dữ liệu các lớp mình phụ trách.</p>
      </div>
      <section className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between" aria-labelledby="post-h">
        <div>
          <h2 id="post-h" className="font-headline text-lg font-bold">Đăng đề của thầy cô</h2>
          <p className="text-base text-ink-muted">Tải file Word lên, hệ thống tự tách câu hỏi và ghép đáp án.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/teacher/exams/new" className="btn-quest" data-testid="dash-new-exam"><FilePlus2 className="h-5 w-5" aria-hidden /> Đăng đề</Link>
          <Link href="/teacher/exams" className="btn-ghost min-h-12">Đề của tôi</Link>
        </div>
      </section>
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { Icon: Users, label: "Lớp đang phụ trách", value: classes.length },
          { Icon: Users, label: "Tổng số học sinh", value: students },
          { Icon: ClipboardList, label: "Bài tập còn hạn", value: open },
        ].map((k) => (
          <article key={k.label} className="rounded-lg border border-outline-variant bg-surface p-4">
            <span className="flex items-center gap-1.5 text-xs text-ink-muted"><k.Icon className="h-4 w-4" aria-hidden /> {k.label}</span>
            <p className="mt-1 font-headline text-3xl font-bold text-aurora-teal tabular">{k.value}</p>
          </article>
        ))}
      </section>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="flex flex-col gap-3 lg:col-span-2" aria-labelledby="classes-h">
          <h2 id="classes-h" className="font-headline text-lg font-bold">Lớp &amp; đội tuyển của tôi</h2>
          {classes.length === 0 ? (
            <p className="card p-6 text-sm text-ink-muted">Bạn chưa có lớp nào. Tạo lớp mới ở khung bên cạnh.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2" data-testid="teacher-classes">
              {classes.map((c) => (
                <li key={c.id}>
                  <Link href={`/teacher/classes/${c.id}`} className="flex flex-col gap-2 rounded-lg border border-outline-variant bg-surface p-4 hover:border-aurora-blue hover:shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-base font-bold">{c.name}</h3>
                      <span className={`chip ${c.type === "HSG_TEAM" ? "bg-amber-100 text-amber-900" : "bg-blue-50 text-aurora-blue"}`}>{c.type === "HSG_TEAM" ? "Đội tuyển HSG" : "Lớp thường"}</span>
                    </div>
                    <p className="text-xs text-ink-muted">Khối {c.grade} • Năm học {c.schoolYear}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" aria-hidden /> {c.memberCount} học sinh</span>
                      <span className="flex items-center gap-1"><ClipboardList className="h-3.5 w-3.5" aria-hidden /> {c.openAssignments} bài còn hạn</span>
                      <span className="flex items-center gap-1 font-mono font-bold text-aurora-blue"><KeyRound className="h-3.5 w-3.5" aria-hidden /> {c.joinCode}</span>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-aurora-blue">Quản lý lớp <ArrowRight className="h-3.5 w-3.5" aria-hidden /></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <aside className="flex flex-col gap-4">
          <CreateClassForm defaultYear={currentSchoolYear()} />
          <PhaseNotice>Kết quả bài thi HSG, xuất Excel/PDF: mở từng lớp → “Kết quả bài thi”. Nghe bản ghi âm đọc truyện của học sinh: mở lớp → “Kết quả đọc truyện”. Duyệt và hiệu chỉnh điểm phát âm do AI chấm, đề xuất học liệu theo lớp: chưa triển khai (chờ dịch vụ chấm phát âm).</PhaseNotice>
        </aside>
      </div>
    </div>
  );
}
