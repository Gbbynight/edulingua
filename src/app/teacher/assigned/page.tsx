import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import Link from "next/link";
import { FileText } from "lucide-react";
import { MODE_VI, type Mode } from "@/lib/teacher-exam/assign";
import { viTime } from "@/lib/teacher-exam/time";
import { listAssigned } from "@/server/services/teacher-exam-assign.service";

export const metadata: Metadata = { title: "Bài đã giao" };

export default async function Assigned({ searchParams }: { searchParams: Promise<{ moi?: string }> }) {
  const user = await requireRole(["TEACHER"], "/teacher/assigned");
  const rows = await listAssigned(getDb(), user.id);
  const now = new Date();
  const { moi } = await searchParams;
  return (
    <div className="flex flex-col gap-5">
      <h1 className="font-headline text-2xl font-bold sm:text-3xl">Bài đã giao</h1>
      {moi && <p role="status" className="rounded-2xl bg-success-container p-4 font-bold text-on-success-container">Đã giao đề. Học sinh thấy bài ở trang chủ và mục Bài thầy cô giao.</p>}
      {!rows.length && <div className="card flex flex-col items-start gap-3 p-6"><p>Thầy cô chưa giao đề nào.</p><Link href="/teacher/exams" className="btn-primary"><FileText className="h-4 w-4" aria-hidden /> Chọn đề để giao</Link></div>}
      <ul className="flex flex-col gap-3" data-testid="assigned-list">
        {rows.map((r) => {
          const over = r.closedAt || (r.dueAt && r.dueAt < now);
          return (
            <li key={r.id} className="card flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <Link href={`/teacher/assigned/${r.id}`} className="break-words font-headline text-lg font-bold hover:underline">{r.title}</Link>
                <p className="text-sm text-ink-muted">{[r.className, MODE_VI[r.mode as Mode], `${r.questionCount} câu`, r.dueAt ? `Hạn ${viTime(r.dueAt)}` : "Không có hạn nộp"].join(" • ")}</p>
                <p className="mt-1 flex flex-wrap gap-2"><span className={`chip ${over ? "bg-slate-100 text-slate-700" : "bg-success-container text-on-success-container"}`}>{over ? "Đã kết thúc" : "Đang mở"}</span>{r.pending > 0 && <span className="chip bg-warning-container text-on-warning-container">{r.pending} bài chờ chấm</span>}</p>
              </div>
              <p className="text-base font-bold tabular">{r.submitted}/{r.members} em đã nộp</p>
              <Link href={`/teacher/assigned/${r.id}`} className="btn-primary self-start sm:self-center">Xem kết quả</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
