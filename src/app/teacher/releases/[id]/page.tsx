import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import { ReleaseView } from "@/components/teacher-exam/ReleaseView";
import { fmtPoints } from "@/lib/teacher-exam/model";
import { releaseForStaff } from "@/server/services/teacher-exam-release.service";

export const metadata: Metadata = { title: "Xem bản đề" };

/** Bản đề đã chốt của mình, hoặc đề của giáo viên khác đã vào kho chung. */
export default async function ReleasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/releases/${id}`);
  const r = await orNotFound(releaseForStaff(getDb(), user, id));
  return (
    <div className="flex flex-col gap-4">
      <div><h1 className="break-words font-headline text-2xl font-bold">{r.title}</h1><p className="text-sm text-ink-muted">Bản {r.number} • {r.questionCount} câu • thang điểm {fmtPoints(r.scale)}. Bản này chỉ để xem.</p></div>
      <ReleaseView releaseId={id} content={r.content} />
    </div>
  );
}
