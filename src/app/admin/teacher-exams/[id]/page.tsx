import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ShareReview } from "@/components/admin/ShareReview";
import { ReleaseView } from "@/components/teacher-exam/ReleaseView";
import { SHARE_VI } from "@/lib/teacher-exam/assign";
import { fmtPoints } from "@/lib/teacher-exam/model";
import { releaseForStaff } from "@/server/services/teacher-exam-release.service";

export const metadata: Metadata = { title: "Duyệt đề" };

export default async function ReviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["ADMIN"], `/admin/teacher-exams/${id}`);
  const r = await orNotFound(releaseForStaff(getDb(), user, id));
  return (
    <div className="flex flex-col gap-4">
      <Link href="/admin/teacher-exams" className="inline-flex min-h-11 items-center gap-1 self-start font-bold text-aurora-blue"><ArrowLeft className="h-4 w-4" aria-hidden /> Duyệt đề</Link>
      <div><h1 className="break-words font-headline text-2xl font-bold">{r.title}</h1><p className="text-sm text-ink-muted">{[r.grade && `Lớp ${r.grade}`, `Bản ${r.number}`, `${r.questionCount} câu`, `Thang điểm ${fmtPoints(r.scale)}`].filter(Boolean).join(" • ")}</p><p className="mt-1"><span className={`chip ${SHARE_VI[r.shareStatus]?.cls}`} data-testid="share-status">{SHARE_VI[r.shareStatus]?.label}</span></p>{r.shareNote && <p className="mt-1 whitespace-pre-line break-words"><strong>Ý kiến đã ghi:</strong> {r.shareNote}</p>}</div>
      <ShareReview key={r.shareStatus} id={id} status={r.shareStatus} />
      <ReleaseView releaseId={id} content={r.content} />
    </div>
  );
}
