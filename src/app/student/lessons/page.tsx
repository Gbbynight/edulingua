import Link from "next/link";
import { BackLink } from "@/components/ui/BackLink";
import type { Metadata } from "next";
import { GraduationCap, Hourglass, ArrowRight } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listStudentLessons } from "@/server/services/lesson.service";
import { Illustration } from "@/components/ui/Illustration";
import { SKILL_VI, type LessonSkill } from "@/lib/lessons";

export const metadata: Metadata = { title: "Bài học của thầy cô" };

export default async function StudentLessons() {
  const user = await requireRole(["STUDENT"], "/student/lessons");
  const rows = await listStudentLessons(getDb(), user.id);
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-6 sm:px-6">
      <BackLink href="/student/practice" label="Luyện" />
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-aurora-blue"><GraduationCap className="h-6 w-6" aria-hidden /></span>
        <div>
          <h1 className="font-headline text-2xl font-bold">Bài học của thầy cô</h1>
          <p className="text-sm text-ink-muted">Bài do thầy cô lớp em soạn. Làm xong có kết quả và lời giải ngay; bài viết thầy cô sẽ chấm.</p>
        </div>
      </div>
      {rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-ink-muted">
          Chưa có bài học nào. Khi thầy cô xuất bản bài, bài sẽ hiện ở đây. Em chưa vào lớp? Nhập mã lớp ở trang <Link href="/student" className="font-bold text-aurora-blue underline">Hôm nay</Link>.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2" data-testid="student-lessons">
          {rows.map((l) => (
            <li key={l.id}>
              <Link href={`/student/lessons/${l.id}`} className="card hover-lift flex h-full overflow-hidden">
                <div className="relative w-28 shrink-0 overflow-hidden bg-slate-100 sm:w-36">
                  {l.imageKey && <Illustration assetKey={l.imageKey} className="h-full w-full object-cover" afterLoad />}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-4">
                  <p className="font-headline font-bold">{l.title}</p>
                  <p className="text-xs text-ink-muted">{SKILL_VI[l.skill as LessonSkill] ?? l.skill} • {l.itemCount} câu • {l.teacherName}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-2 text-xs">
                    {l.attempts === 0 ? (
                      <span className="chip bg-blue-50 text-aurora-blue">Chưa làm</span>
                    ) : (
                      <span className="chip bg-emerald-50 text-emerald-800">Tốt nhất {l.bestPercent ?? 0}% • {l.attempts} lần</span>
                    )}
                    {l.essayPending && <span className="chip bg-amber-50 text-amber-800"><Hourglass className="h-3 w-3" aria-hidden /> Chờ chấm</span>}
                    <ArrowRight className="ml-auto h-4 w-4 text-aurora-blue" aria-hidden />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
