import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ApiError } from "@/server/http";
import { ArrowLeft } from "lucide-react";
import { GradeForm } from "@/components/teacher-exam/GradeForm";
import { viTime } from "@/lib/teacher-exam/time";
import { listToGrade, submissionForTeacher } from "@/server/services/teacher-exam-assign.service";

export const metadata: Metadata = { title: "Chấm bài" };

export default async function GradePage({ params }: { params: Promise<{ id: string; submissionId: string }> }) {
  const { id, submissionId } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/assigned/${id}/${submissionId}`);
  const db = getDb();
  const { submission: s, student, assignment, release, recordings } = await orNotFound(submissionForTeacher(db, user.id, submissionId)).catch((e) => {
    // Em này chưa nộp: về trang kết quả lớp, ở đó ghi "Đang làm", thay vì hiện trang lỗi
    if (e instanceof ApiError && e.code === "IN_PROGRESS") redirect(`/teacher/assigned/${id}`);
    throw e;
  });
  const next = (await listToGrade(db, user.id)).find((x) => x.assignmentId === assignment.id && x.id !== s.id);
  return (
    <div className="flex flex-col gap-4">
      <Link href={`/teacher/assigned/${assignment.id}`} className="inline-flex min-h-11 items-center gap-1 self-start font-bold text-aurora-blue"><ArrowLeft className="h-4 w-4" aria-hidden /> Kết quả cả lớp</Link>
      <div><h1 className="break-words font-headline text-2xl font-bold">{student}</h1><p className="break-words">{release.title}, {assignment.className}</p><p className="text-sm text-ink-muted">Lượt {s.attemptNo} • bản đề {release.number} • nộp lúc {viTime(s.submittedAt)}{s.autoSubmitted ? " (hệ thống tự nộp)" : ""}</p></div>
      <GradeForm key={s.id} id={s.id} releaseId={release.id} content={release.content} answers={s.answers} marks={s.marks ?? {}} manual={s.manual} recordings={recordings} feedback={s.feedback ?? ""} maxScore={s.maxScore ?? release.scale} next={next ? `/teacher/assigned/${next.assignmentId}/${next.id}` : null} />
    </div>
  );
}
