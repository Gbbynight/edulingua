import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SHARE_VI } from "@/lib/teacher-exam/assign";
import { UNTITLED } from "@/lib/teacher-exam/model";
import { viTime } from "@/lib/teacher-exam/time";
import { listReleases } from "@/server/services/teacher-exam-release.service";

export const metadata: Metadata = { title: "Lịch sử phiên bản" };

export default async function Versions({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/exams/${id}/versions`);
  const { exam, releases } = await orNotFound(listReleases(getDb(), user.id, id));
  return (
    <div className="flex max-w-4xl flex-col gap-5">
      <Link href={`/teacher/exams/${id}?buoc=3`} className="inline-flex min-h-11 items-center gap-1 self-start font-bold text-aurora-blue"><ArrowLeft className="h-4 w-4" aria-hidden /> Về đề</Link>
      <div><h1 className="break-words font-headline text-2xl font-bold">Lịch sử phiên bản: {exam.title || UNTITLED}</h1><p>Mỗi lần giao hoặc gửi duyệt, hệ thống giữ lại nguyên bản đề lúc đó. Sửa đề không làm đổi các bản này, nên bài làm và điểm cũ luôn khớp với đáp án cũ.</p></div>
      {!releases.length && <p className="card p-6">Đề chưa được giao hay gửi duyệt lần nào.</p>}
      {releases.length > 0 && releases[0].sourceVersion !== exam.version && <p className="rounded-2xl bg-info-container p-4 text-on-info-container">Bản nháp đã sửa thêm sau bản {releases[0].number}. Lần giao tới sẽ tạo bản {releases[0].number + 1}.</p>}
      <ul className="flex flex-col gap-3" data-testid="versions">
        {releases.map((r) => (
          <li key={r.id} className="card flex flex-col gap-2 p-4">
            <p className="flex flex-wrap items-center gap-2 font-headline text-lg font-bold">Bản {r.number} {r.shareStatus !== "NONE" && <span className={`chip ${SHARE_VI[r.shareStatus]?.cls}`}>{SHARE_VI[r.shareStatus]?.label}</span>}</p>
            <p className="break-words text-sm text-ink-muted">{r.title} • {r.questionCount} câu • {r.submissions} bài làm • tạo lúc {viTime(r.createdAt)}</p>
            {r.shareNote && <p className="whitespace-pre-line break-words"><strong>Ý kiến của người duyệt:</strong> {r.shareNote}</p>}
            {r.assigned.length > 0 && <p>Đang giao: {r.assigned.map((a, i) => <span key={a.id}>{i > 0 && ", "}<Link className="font-bold text-aurora-blue underline underline-offset-4" href={`/teacher/assigned/${a.id}`}>{a.className}</Link></span>)}</p>}
            <Link href={`/teacher/releases/${r.id}`} className="btn-ghost self-start">Xem bản này</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
