import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getStudentAttemptForTeacher } from "@/server/services/report.service";
import { ApiError } from "@/server/http";
import { MarkedText, PromptText } from "@/components/ui/MarkedText";
import { PrintButton } from "@/components/teacher/PrintButton";
import { EssayGradeForm } from "@/components/teacher/EssayGradeForm";
import { answerLabel, correctLabel } from "@/lib/exam-labels";
import { toTenScale } from "@/lib/grading";

export const metadata: Metadata = { title: "Bài làm của học sinh" };
const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

export default async function TeacherAttemptPage({ params }: { params: Promise<{ classId: string; attemptId: string }> }) {
  const { classId, attemptId } = await params;
  const user = await requireRole(["TEACHER"], `/teacher/classes/${classId}/attempts/${attemptId}`);
  let data;
  try {
    data = await getStudentAttemptForTeacher(getDb(), user.id, classId, attemptId);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  const { attempt, set, questions, studentName } = data;
  const results = new Map((attempt.results ?? []).map((x) => [x.questionId, x]));
  const manual = attempt.manualScores ?? {};
  const pending = attempt.gradingStatus === "PENDING_MANUAL";
  return (
    <div className="flex flex-col gap-5">
      <Link href={`/teacher/classes/${classId}/results?exam=${set.code}`} className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline print:hidden"><ArrowLeft className="h-4 w-4" aria-hidden /> Kết quả lớp</Link>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-headline text-2xl font-bold" data-testid="attempt-student">{studentName}</h1>
          <p className="text-sm text-ink-muted">{set.code} • {set.title} • nộp {attempt.submittedAt ? fmt.format(attempt.submittedAt) : ""}{attempt.autoSubmitted ? " (tự nộp khi hết giờ)" : ""}</p>
        </div>
        <div className="flex items-center gap-3">
          <p className="font-mono text-2xl font-bold text-aurora-teal" data-testid="attempt-score">{toTenScale(attempt.score ?? 0, attempt.maxScore ?? questions.length).toLocaleString("vi-VN")} <span className="text-sm text-ink-muted">({(attempt.score ?? 0).toLocaleString("vi-VN")}/{attempt.maxScore}){pending ? " • chờ chấm bài viết" : ""}</span></p>
          <PrintButton />
        </div>
      </div>
      <ol className="de-thi flex flex-col gap-3">
        {questions.map((q, i) => {
          const res = results.get(q.id);
          const ok = Boolean(res?.correct);
          if (q.type === "ESSAY") {
            const m = manual[q.id];
            return (
              <li key={q.id} className="flex flex-col gap-2 rounded-lg border border-l-4 border-outline-variant border-l-amber-400 bg-surface p-4" data-testid="teacher-essay">
                <div className="flex justify-between text-xs">
                  <span className="font-mono font-bold text-ink-muted">Câu {i + 1} • {q.section} • {q.points} điểm</span>
                  <span className="font-bold text-amber-700">{m ? `Đã chấm: ${m.score.toLocaleString("vi-VN")}/${q.points}` : res?.pending ? "Chờ chấm" : "Học sinh bỏ trống"}</span>
                </div>
                <p className="whitespace-pre-line font-semibold"><MarkedText text={q.prompt} /></p>
                {q.rubric && <p className="text-xs text-ink-muted"><strong>Thang chấm:</strong> {q.rubric}</p>}
                {typeof res?.given === "string" && res.given && (
                  <p className="whitespace-pre-line rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-relaxed" data-testid="essay-text">{res.given}</p>
                )}
                {res?.pending && <EssayGradeForm classId={classId} attemptId={attemptId} questionId={q.id} maxPoints={q.points} initial={m ? { score: m.score, comment: m.comment } : undefined} />}
              </li>
            );
          }
          return (
            <li key={q.id} className={`rounded-lg border border-l-4 border-outline-variant bg-surface p-4 ${ok ? "border-l-emerald-500" : "border-l-rose-500"}`}>
              <div className="flex justify-between text-xs">
                <span className="font-mono font-bold text-ink-muted">Câu {i + 1} • {q.section}</span>
                {ok ? <span className="flex items-center gap-1 font-bold text-success"><CheckCircle2 className="h-4 w-4" aria-hidden /> Đúng</span> : <span className="flex items-center gap-1 font-bold text-error"><XCircle className="h-4 w-4" aria-hidden /> {res?.given === null || res?.given === undefined ? "Bỏ trống" : "Sai"}</span>}
              </div>
              <p className="mt-2 text-lg font-semibold"><PromptText text={q.prompt} fix={q.type === "TEXT" ? q.answer.accepted?.[0] : null} /></p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <p>Học sinh chọn: <strong className={ok ? "text-success" : "text-error"}><MarkedText text={answerLabel(q.options, res?.given ?? null)} /></strong></p>
                <p>Đáp án: <strong className="text-success"><MarkedText text={correctLabel(q.options, q.answer)} /></strong></p>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="text-xs text-ink-muted">Phần trắc nghiệm/điền từ chấm tự động. Phần viết đoạn văn do giáo viên chấm theo thang điểm; gợi ý chấm bằng AI sẽ bổ sung khi có khóa API (giáo viên vẫn quyết định điểm cuối).</p>
    </div>
  );
}
