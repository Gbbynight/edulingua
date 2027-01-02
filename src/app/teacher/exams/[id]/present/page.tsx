import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import { PresentPage } from "@/components/teacher-exam/PresentView";
import { allQuestions } from "@/lib/teacher-exam/model";
import { getExam } from "@/server/services/teacher-exam.service";

export const metadata: Metadata = { title: "Trình chiếu" };

export default async function PresentDraft({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/exams/${id}/present`);
  const exam = await orNotFound(getExam(getDb(), user.id, id));
  return allQuestions(exam.content).length ? <PresentPage files={id} content={exam.content} back={`/teacher/exams/${id}?buoc=3`} /> : <p className="card p-6">Đề chưa có câu hỏi nào để trình chiếu.</p>;
}
