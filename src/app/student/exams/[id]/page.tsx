import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { StartButton } from "@/components/given-exam/StartButton";
import { fmtScore, revealText, type Reveal } from "@/lib/teacher-exam/assign";
import { viTime } from "@/lib/teacher-exam/time";
import { assignmentForStudent } from "@/server/services/teacher-exam-assign.service";

export const metadata: Metadata = { title: "Bài thầy cô giao" };
const REVEAL: Record<Reveal, string> = { AFTER_SUBMIT: "ngay khi nộp bài", AFTER_DUE: "sau hạn nộp", MANUAL: "khi thầy cô công bố" };

export default async function GivenExam({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["STUDENT"], `/student/exams/${id}`);
  const r = await orNotFound(assignmentForStudent(getDb(), user.id, id));
  const can = r.state === "DOING" || r.state === "TODO" || r.state === "AGAIN";
  const facts: [string, string][] = [
    ["Kiểu bài", r.mode === "TEST" ? "Kiểm tra" : "Tự luyện"], ["Số câu", String(r.questionCount)], ["Thời gian", r.durationMinutes ? `${r.durationMinutes} phút` : "Không giới hạn"],
    ["Số lượt làm", r.maxAttempts ? `${Math.max(0, r.maxAttempts - r.attempts.length)} lượt còn lại trên ${r.maxAttempts}` : "Không giới hạn"], ["Hạn nộp", r.dueAt ? viTime(r.dueAt) : "Không có"],
    ["Xem đáp án", r.mode === "TEST" && r.revealWhen === "AFTER_SUBMIT" ? revealText("AFTER_SUBMIT", "TEST", r.maxAttempts !== null).toLowerCase() : REVEAL[r.revealWhen as Reveal]],
  ];
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href="/student/exams" className="inline-flex min-h-11 items-center gap-1 self-start font-bold text-aurora-blue"><ArrowLeft className="h-4 w-4" aria-hidden /> Bài thầy cô giao</Link>
      <div className="card flex flex-col gap-4 p-5">
        <div><h1 className="break-words font-headline text-2xl font-bold">{r.title}</h1><p className="text-ink-muted">{[r.className, `Thầy cô: ${r.author}`].filter(Boolean).join(" • ")}</p></div>
        {r.instructions && <p className="whitespace-pre-line break-words rounded-2xl bg-nen p-4">{r.instructions}</p>}
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">{facts.map(([k, v]) => <div key={k}><dt className="text-sm text-ink-muted">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
        {r.durationMinutes !== null && r.state !== "DOING" && can && <p className="text-sm">Bấm vào làm là bắt đầu tính giờ. Em rời trang thì giờ vẫn chạy.</p>}
        {can ? <StartButton id={id} label={r.state === "DOING" ? "Làm tiếp" : r.state === "AGAIN" ? "Làm lại" : "Vào làm bài"} /> : <p className="font-bold" data-testid="given-state">{r.state === "SOON" ? `Bài mở lúc ${viTime(r.opensAt)}.` : r.state === "MISSED" ? "Bài đã hết hạn, em chưa làm bài này." : "Em đã hoàn thành bài này."}</p>}
      </div>
      {r.attempts.some((t) => t.status === "SUBMITTED") && (
        <section className="flex flex-col gap-2" aria-labelledby="att-h">
          <h2 id="att-h" className="font-headline text-xl font-bold">Các lượt đã nộp</h2>
          <ul className="flex flex-col gap-2">{r.attempts.filter((t) => t.status === "SUBMITTED").map((t) => <li key={t.id} className="card flex flex-wrap items-center gap-3 p-4"><div className="min-w-0 flex-1"><p className="font-bold">Lượt {t.no}: {t.gradingStatus === "PENDING_MANUAL" ? "chờ thầy cô chấm phần tự luận" : `${fmtScore(t.score)}/${fmtScore(t.maxScore)} điểm`}</p><p className="text-sm text-ink-muted">Nộp lúc {viTime(t.submittedAt)}</p></div><Link href={`/student/exams/ket-qua/${t.id}`} className="btn-ghost">Xem kết quả</Link></li>)}</ul>
        </section>
      )}
    </div>
  );
}
