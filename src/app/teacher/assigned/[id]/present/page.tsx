import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import { PresentPage } from "@/components/teacher-exam/PresentView";
import { releaseFiles } from "@/components/teacher-exam/file-paths";
import { assignmentRelease } from "@/server/services/teacher-exam-assign.service";

export const metadata: Metadata = { title: "Trình chiếu chữa bài" };

/** Chỉ tải nội dung đề: trang này không nhận tên hay bài làm của học sinh. */
export default async function PresentAssigned({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/assigned/${id}/present`);
  const r = await orNotFound(assignmentRelease(getDb(), user.id, id));
  return <PresentPage files={releaseFiles(r.id)} content={r.content} back={`/teacher/assigned/${id}`} />;
}
