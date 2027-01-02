import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import Link from "next/link";
import { SHARE_VI } from "@/lib/teacher-exam/assign";
import { KIND_VI, type ExamKind } from "@/lib/teacher-exam/model";
import { viTime } from "@/lib/teacher-exam/time";
import { listShareQueue } from "@/server/services/teacher-exam-release.service";

export const metadata: Metadata = { title: "Duyệt đề của giáo viên" };

export default async function ShareQueue() {
  await requireRole(["ADMIN"], "/admin/teacher-exams");
  const rows = await listShareQueue(getDb());
  const waiting = rows.filter((r) => r.status === "PENDING").length;
  return (
    <div className="flex flex-col gap-5">
      <div><h1 className="font-headline text-2xl font-bold sm:text-3xl">Duyệt đề của giáo viên</h1><p>{waiting ? `${waiting} đề đang chờ duyệt.` : "Không có đề nào chờ duyệt."} Chỉ những đề giáo viên gửi duyệt mới hiện ở đây.</p></div>
      <ul className="flex flex-col gap-3" data-testid="share-queue">
        {rows.map((r) => (
          <li key={r.id} className="card flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="break-words font-headline text-lg font-bold">{r.title}</p>
              <p className="break-words text-sm text-ink-muted">{[r.author, r.grade && `Lớp ${r.grade}`, KIND_VI[r.kind as ExamKind], `${r.questionCount} câu`, `Bản ${r.number}`, r.requestedAt && `Gửi ${viTime(r.requestedAt)}`].filter(Boolean).join(" • ")}</p>
              <p className="mt-1"><span className={`chip ${SHARE_VI[r.status]?.cls ?? ""}`}>{SHARE_VI[r.status]?.label}</span></p>
            </div>
            <Link href={`/admin/teacher-exams/${r.id}`} className={`${r.status === "PENDING" ? "btn-primary" : "btn-ghost"} self-start sm:self-center`}>{r.status === "PENDING" ? "Xem và duyệt" : "Xem đề"}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
