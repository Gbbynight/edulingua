import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import Link from "next/link";
import { viTime } from "@/lib/teacher-exam/time";
import { listToGrade } from "@/server/services/teacher-exam-assign.service";

export const metadata: Metadata = { title: "Chấm bài" };

export default async function Grading() {
  const user = await requireRole(["TEACHER"], "/teacher/grading");
  const rows = await listToGrade(getDb(), user.id);
  return (
    <div className="flex flex-col gap-5">
      <div><h1 className="font-headline text-2xl font-bold sm:text-3xl">Chấm bài</h1><p>Các bài có câu tự luận hoặc câu nói trong đề của thầy cô. Câu trắc nghiệm, điền từ máy đã chấm. Bài nộp trước xếp trước.</p></div>
      {!rows.length && <p className="card p-6">Không có bài nào chờ chấm.</p>}
      <ul className="flex flex-col gap-3" data-testid="to-grade">
        {rows.map((r) => (
          <li key={r.id} className="card flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1"><p className="break-words font-headline text-lg font-bold">{r.student}</p><p className="break-words text-sm text-ink-muted">{r.title} • {r.className} • lượt {r.attemptNo} • nộp {viTime(r.submittedAt)}</p></div>
            <Link href={`/teacher/assigned/${r.assignmentId}/${r.id}`} className="btn-primary self-start sm:self-center">Chấm bài</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
