import Link from "next/link";
import type { Metadata } from "next";
import { Hourglass, PencilLine } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listTeacherLessons } from "@/server/services/lesson.service";
import { CreateLessonForm } from "@/components/lessons/CreateLessonForm";
import { Illustration } from "@/components/ui/Illustration";
import { SKILL_VI, type LessonSkill } from "@/lib/lessons";

export const metadata: Metadata = { title: "Bài học của tôi" };

export default async function TeacherLessons() {
  const user = await requireRole(["TEACHER"], "/teacher/lessons");
  const rows = await listTeacherLessons(getDb(), user.id);
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="font-headline text-2xl font-bold">Bài học của tôi</h1>
        <p className="text-sm text-ink-muted">Soạn bài với 6 loại câu: trắc nghiệm, điền từ, nối từ, sắp xếp câu, đọc hiểu, tự luận. Xuất bản xong, học sinh các lớp của thầy cô làm được và thầy cô giao bài trong trang lớp.</p>
      </div>
      <CreateLessonForm />
      {rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-ink-muted">Thầy cô chưa có bài học nào.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="teacher-lessons">
          {rows.map((l) => (
            <li key={l.id} className="card flex overflow-hidden">
              <Link href={`/teacher/lessons/${l.id}`} className="flex w-full flex-col">
                <div className="relative h-28 w-full overflow-hidden bg-slate-100">
                  {l.imageKey && <Illustration assetKey={l.imageKey} className="h-full w-full object-cover" afterLoad />}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <p className="font-headline font-bold">{l.title}</p>
                  <p className="text-xs text-ink-muted">
                    {SKILL_VI[l.skill as LessonSkill] ?? l.skill} • {l.grade ? `Lớp ${l.grade}` : "Mọi khối"}{l.cefr ? ` • ${l.cefr}` : ""} • {l.itemCount} câu
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-2 text-xs">
                    <span className={`chip ${l.status === "PUBLISHED" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>{l.status === "PUBLISHED" ? "Đã xuất bản" : "Bản nháp"}</span>
                    <span className="chip bg-blue-50 text-aurora-blue">{l.attemptCount} lượt làm</span>
                    {l.pendingCount > 0 && <span className="chip bg-amber-50 text-amber-800"><Hourglass className="h-3 w-3" aria-hidden /> {l.pendingCount} chờ chấm</span>}
                    <span className="ml-auto inline-flex items-center gap-1 font-bold text-aurora-blue"><PencilLine className="h-3.5 w-3.5" aria-hidden /> Soạn</span>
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
