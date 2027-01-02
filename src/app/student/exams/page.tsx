import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import Link from "next/link";
import { GivenCard } from "@/components/given-exam/GivenCard";
import { listForStudent } from "@/server/services/teacher-exam-assign.service";

export const metadata: Metadata = { title: "Bài thầy cô giao" };

export default async function StudentExams({ searchParams }: { searchParams: Promise<{ khoi?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/exams");
  const { assigned, shared } = await listForStudent(getDb(), user.id);
  const grades = [...new Set(shared.map((r) => r.grade))].filter((g): g is number => g !== null);
  const wanted = Number((await searchParams).khoi);
  const grade = grades.includes(wanted) ? wanted : user.grade && grades.includes(user.grade) ? user.grade : grades[0];
  const order = ["DOING", "TODO", "SOON", "AGAIN", "DONE", "MISSED"];
  const mine = [...assigned].sort((a, b) => order.indexOf(a.state) - order.indexOf(b.state) || (a.dueAt?.getTime() ?? Infinity) - (b.dueAt?.getTime() ?? Infinity) || b.id.localeCompare(a.id));
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-6 sm:px-6">
      <section className="flex flex-col gap-3" aria-labelledby="mine-h">
        <h1 id="mine-h" className="font-headline text-2xl font-bold sm:text-3xl">Bài thầy cô giao</h1>
        {mine.length ? <ul className="flex flex-col gap-3">{mine.map((r) => <GivenCard key={r.id} r={r} />)}</ul> : <p className="card p-6">Chưa có đề nào được giao cho lớp của em.</p>}
      </section>
      {shared.length > 0 && (
        <section className="flex flex-col gap-3" aria-labelledby="sh-h">
          <h2 id="sh-h" className="font-headline text-xl font-bold sm:text-2xl">Đề tự luyện của thầy cô</h2>
          <p>Em làm bao nhiêu lần cũng được, nộp xong xem ngay đáp án và giải thích.</p>
          <nav aria-label="Chọn khối" className="flex flex-wrap gap-2">{grades.map((g) => <Link key={g} href={`?khoi=${g}`} scroll={false} aria-current={g === grade ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-xl border px-4 font-bold ${g === grade ? "border-cham bg-cham text-white" : "border-slate-300 bg-white"}`}>Lớp {g}</Link>)}</nav>
          <ul className="flex flex-col gap-3" data-testid="shared-exams">{shared.filter((r) => r.grade === grade).map((r) => <GivenCard key={r.id} r={r} />)}</ul>
        </section>
      )}
    </div>
  );
}
