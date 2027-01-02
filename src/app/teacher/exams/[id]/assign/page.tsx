import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AssignForm } from "@/components/teacher-exam/AssignForm";
import { releaseBlockers, silentGroups } from "@/lib/teacher-exam/assign";
import { allQuestions, UNTITLED } from "@/lib/teacher-exam/model";
import { listTeacherClasses } from "@/server/services/class.service";
import { examSharing, getExam } from "@/server/services/teacher-exam.service";

export const metadata: Metadata = { title: "Giao đề cho lớp" };

export default async function AssignPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/exams/${id}/assign`);
  const db = getDb();
  const exam = await orNotFound(getExam(db, user.id, id));
  const [classes, sharing] = await Promise.all([listTeacherClasses(db, user.id), examSharing(db, id)]);
  const blockers = exam.status === "ARCHIVED" ? ["Đề đang ở mục Đã lưu trữ."] : releaseBlockers(exam.content, exam.meta);
  return (
    <div className="flex max-w-4xl flex-col gap-6">
      <Link href={`/teacher/exams/${id}?buoc=3`} className="inline-flex min-h-11 items-center gap-1 self-start font-bold text-aurora-blue"><ArrowLeft className="h-4 w-4" aria-hidden /> Về đề</Link>
      <div>
        <h1 className="break-words font-headline text-2xl font-bold sm:text-3xl">Giao đề cho lớp</h1>
        <p className="break-words">{exam.meta.title || UNTITLED}, {allQuestions(exam.content).length} câu</p>
      </div>
      {blockers.length ? (
        <div className="card flex flex-col items-start gap-3 p-6"><p className="font-bold">Đề chưa giao được:</p><ul className="list-disc pl-5">{blockers.map((b) => <li key={b}>{b}</li>)}</ul><Link href={`/teacher/exams/${id}?buoc=2`} className="btn-primary">Mở đề để sửa</Link></div>
      ) : !classes.length ? (
        <div className="card flex flex-col items-start gap-3 p-6"><p>Thầy cô chưa có lớp nào. Hãy tạo lớp, gửi mã lớp cho học sinh, rồi quay lại giao đề.</p><Link href="/teacher" className="btn-primary">Tạo lớp</Link></div>
      ) : <AssignForm examId={id} version={exam.version} classes={classes.map((c) => ({ id: c.id, name: c.name, grade: c.grade, count: c.memberCount }))} minutes={exam.meta.durationMinutes} isPublic={sharing.isPublic} given={sharing.assigned > 0} silent={silentGroups(exam.content)} />}
    </div>
  );
}
