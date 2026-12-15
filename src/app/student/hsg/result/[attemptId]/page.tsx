import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, XCircle, RotateCcw, Bookmark, Clock } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getAttemptView } from "@/server/services/exam.service";
import { ApiError } from "@/server/http";
import { MarkedText } from "@/components/ui/MarkedText";
import { answerLabel, correctLabel } from "@/lib/exam-labels";
import { toTenScale } from "@/lib/grading";

export const metadata: Metadata = { title: "Kết quả & giải thích" };

export default async function ResultPage({ params, searchParams }: { params: Promise<{ attemptId: string }>; searchParams: Promise<{ auto?: string }> }) {
  const { attemptId } = await params;
  const user = await requireRole(["STUDENT"], `/student/hsg/result/${attemptId}`);
  let view;
  try {
    view = await getAttemptView(getDb(), user.id, attemptId);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  if (view.attempt.status !== "SUBMITTED") redirect(`/exam/${attemptId}`);
  const { attempt, set, questions } = view;
  const results = new Map((attempt.results ?? []).map((r) => [r.questionId, r]));
  const score = attempt.score ?? 0;
  const max = attempt.maxScore ?? questions.length;
  const ten = toTenScale(score, max);
  const wrong = questions.filter((q) => !results.get(q.id)?.correct).length;
  const mins = attempt.submittedAt ? Math.max(1, Math.round((attempt.submittedAt.getTime() - attempt.startedAt.getTime()) / 60000)) : null;
  const auto = attempt.autoSubmitted || (await searchParams).auto === "1";

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <section className="aurora-diag flex flex-col gap-4 rounded-3xl p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-mono text-xs font-bold text-amber-300">{set.code} • KẾT QUẢ</span>
          <h1 className="font-headline text-2xl font-extrabold">{set.title}</h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-200"><Clock className="h-4 w-4" aria-hidden /> {mins ? `Làm trong ${mins} phút` : ""}{auto ? " • Hệ thống tự nộp khi hết giờ" : ""}</p>
        </div>
        <div className="text-center" data-testid="score">
          <p className="font-mono text-5xl font-bold text-amber-300 tabular">{ten.toLocaleString("vi-VN")}</p>
          <p className="text-sm text-slate-200">điểm (hệ 10) • đúng {score}/{max} câu</p>
        </div>
      </section>
      <div className="flex flex-wrap gap-2">
        <Link href={`/student/hsg/${set.code}`} className="btn-primary"><RotateCcw className="h-4 w-4" aria-hidden /> Làm lại đề</Link>
        {wrong > 0 && <Link href="/student/hsg/mistakes" className="btn-ghost"><Bookmark className="h-4 w-4" aria-hidden /> Ôn {wrong} câu sai trong Kho câu sai</Link>}
        <Link href="/student/hsg" className="btn-ghost">Ngân hàng đề</Link>
      </div>
      <p className="text-xs text-ink-muted">Điểm chấm tự động cho câu trắc nghiệm và điền từ. Bộ đề thử nghiệm – đáp án đang chờ giáo viên rà soát.</p>
      <ol className="flex flex-col gap-3" data-testid="result-list">
        {questions.map((q, i) => {
          const r = results.get(q.id);
          const ok = Boolean(r?.correct);
          return (
            <li key={q.id} className={`card flex flex-col gap-2 border-l-4 p-5 ${ok ? "border-l-emerald-500" : "border-l-rose-500"}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-ink-muted">Câu {i + 1} • {q.section}</span>
                {ok ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-success"><CheckCircle2 className="h-4 w-4" aria-hidden /> Đúng</span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-bold text-error"><XCircle className="h-4 w-4" aria-hidden /> {r?.given === null || r?.given === undefined ? "Bỏ trống" : "Sai"}</span>
                )}
              </div>
              <p className="font-semibold"><MarkedText text={q.prompt} /></p>
              {q.options && (
                <p className="text-sm text-ink-muted">{q.options.map((o, k) => <span key={k} className="mr-3 inline-block"><MarkedText text={answerLabel(q.options, k)} /></span>)}</p>
              )}
              <div className="grid gap-1 text-sm sm:grid-cols-2">
                <p>Em chọn: <strong className={ok ? "text-success" : "text-error"}><MarkedText text={answerLabel(q.options, r?.given ?? null)} /></strong></p>
                <p>Đáp án đúng: <strong className="text-success"><MarkedText text={q.answer ? correctLabel(q.options, q.answer) : ""} /></strong></p>
              </div>
              <p className="rounded-xl bg-slate-50 p-3 text-sm leading-relaxed">💡 {q.explanationVi}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
