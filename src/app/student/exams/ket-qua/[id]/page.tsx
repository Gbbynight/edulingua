import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { orNotFound } from "@/server/page-guard";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LateNotice } from "@/components/given-exam/LateNotice";
import { ResultView } from "@/components/given-exam/ResultView";
import { fmtScore } from "@/lib/teacher-exam/assign";
import { viTime } from "@/lib/teacher-exam/time";
import { assignmentForStudent, resultForStudent } from "@/server/services/teacher-exam-assign.service";

export const metadata: Metadata = { title: "Kết quả bài làm" };

export default async function GivenResult({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["STUDENT"], `/student/exams/ket-qua/${id}`);
  const r = await orNotFound(resultForStudent(getDb(), user.id, id));
  if (r.inProgress) redirect(`/exam/giao/${id}`);
  // Bài đã hủy khỏi kho chung, lớp đã lưu trữ…: trang bài không còn, đưa về danh sách
  const listed = await assignmentForStudent(getDb(), user.id, r.assignmentId).then(() => true, () => false);
  const wait = r.gradingStatus === "PENDING_MANUAL";
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href={listed ? `/student/exams/${r.assignmentId}` : "/student/exams"} className="inline-flex min-h-11 items-center gap-1 self-start font-bold text-aurora-blue"><ArrowLeft className="h-4 w-4" aria-hidden /> {listed ? "Về bài" : "Đề của thầy cô"}</Link>
      <LateNotice userId={user.id} id={id} />
      <div className="card flex flex-col gap-3 p-5">
        <h1 className="break-words font-headline text-2xl font-bold">{r.title}</h1>
        <p className="text-sm text-ink-muted">Lượt {r.attemptNo} • nộp lúc {viTime(r.submittedAt)}{r.autoSubmitted ? " • hệ thống tự nộp khi hết giờ hoặc khi thầy cô thu bài" : ""}</p>
        <p className="font-headline text-3xl font-bold text-cham" data-testid="score">{fmtScore(r.score)}<span className="text-xl">/{fmtScore(r.maxScore)} điểm</span></p>
        {wait && <p className="font-bold text-on-warning-container" data-testid="wait-grade">Đây là điểm phần máy chấm. Phần tự luận, nói đang chờ thầy cô chấm.</p>}
        {r.isPublic && <p className="text-sm">Câu tự luận, câu nói của đề tự luyện không có người chấm. Em so bài của mình với bài mẫu nếu đề có.</p>}
        {r.feedback && <p className="whitespace-pre-line break-words rounded-2xl bg-nen p-4"><strong>Nhận xét của thầy cô:</strong> {r.feedback}</p>}
      </div>
      {r.open ? (
        <>
          {r.shuffled && <p className="text-sm text-ink-muted">Lúc làm bài, câu hoặc phương án đã được đảo. Dưới đây xếp theo đề gốc, câu trả lời của em vẫn đúng như đã chọn.</p>}
          <ResultView files={`/api/v1/student/exams/submissions/${id}/files`} content={r.content} answers={r.answers} marks={r.marks} manual={r.manual} recordings={r.recordings} />
        </>
      ) : <p className="rounded-2xl bg-info-container p-4 text-on-info-container" data-testid="answers-locked">Đáp án chưa mở. {r.revealWhen === "AFTER_DUE" ? `Em xem được sau ${viTime(r.dueAt)}.` : r.revealWhen === "MANUAL" ? "Em xem được khi thầy cô công bố." : "Em xem được khi dùng hết lượt làm hoặc khi bài kết thúc."}</p>}
    </div>
  );
}
