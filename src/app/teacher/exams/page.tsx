import Link from "next/link";
import type { Metadata } from "next";
import { FilePlus2 } from "lucide-react";
import { ExamList } from "@/components/teacher-exam/ExamList";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listExams } from "@/server/services/teacher-exam.service";

export const metadata: Metadata = { title: "Đề của tôi" };

export default async function MyExams() {
  const user = await requireRole(["TEACHER"], "/teacher/exams");
  const rows = await listExams(getDb(), user.id);
  const time = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" });
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-headline text-2xl font-bold sm:text-3xl">Đề của tôi</h1>
          <p className="text-base text-ink-muted">Đề chỉ mình thầy cô xem được, cho tới khi giao cho lớp hoặc được duyệt vào kho chung.</p>
        </div>
        <Link href="/teacher/exams/new" className="btn-quest"><FilePlus2 className="h-5 w-5" aria-hidden /> Đăng đề</Link>
      </div>
      <ExamList rows={rows.map(({ updatedAt, ...r }) => ({ ...r, updated: time.format(updatedAt) }))} />
    </div>
  );
}
