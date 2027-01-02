import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import { redirect } from "next/navigation";
import { GivenRunner } from "@/components/given-exam/GivenRunner";
import { roomView } from "@/server/services/teacher-exam-assign.service";

export const metadata: Metadata = { title: "Làm bài" };
export const dynamic = "force-dynamic";

/** Phòng làm bài: không có thanh điều hướng để tránh rời trang do bấm nhầm. */
export default async function GivenRoom({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["STUDENT"], `/exam/giao/${id}`);
  const r = await orNotFound(roomView(getDb(), user.id, id));
  if (r.submitted) redirect(`/student/exams/ket-qua/${id}`);
  return <GivenRunner userId={user.id} id={id} title={r.title} isPublic={r.isPublic} test={r.mode === "TEST"} groups={r.groups} initial={r.answers} recordings={r.recordings} deadlineAt={r.deadlineAt?.toISOString() ?? null} serverNow={new Date().toISOString()} />;
}
