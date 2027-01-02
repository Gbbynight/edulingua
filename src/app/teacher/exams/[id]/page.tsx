import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RestoreExam } from "@/components/teacher-exam/RestoreExam";
import { Workspace } from "@/components/teacher-exam/Workspace";
import { UNTITLED } from "@/lib/teacher-exam/model";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { examSharing, getExam } from "@/server/services/teacher-exam.service";

export const metadata: Metadata = { title: "Soạn đề" };

export default async function ExamPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ buoc?: string }> }) {
  const { id } = await params;
  const user = await requireRole(["TEACHER"], "/teacher/exams");
  const exam = await getExam(getDb(), user.id, id).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  });
  if (exam.status === "ARCHIVED")
    return (
      <div className="card flex flex-col items-start gap-4 p-6">
        <h1 className="break-words font-headline text-2xl font-bold">{exam.meta.title || UNTITLED}</h1>
        <p>Đề này đang ở mục Đã lưu trữ. Khôi phục đề để xem và sửa tiếp.</p>
        <RestoreExam id={id} />
      </div>
    );
  const n = Number((await searchParams).buoc);
  return <Workspace key={id} share={await examSharing(getDb(), id)} initial={exam} userId={user.id} step={n === 2 || n === 3 ? n : 1} />;
}
