import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, XCircle, RotateCcw, Bookmark, Clock, Hourglass, PenLine, Headphones } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getAttemptView } from "@/server/services/exam.service";
import { listListening } from "@/server/services/listening.service";
import { ApiError } from "@/server/http";
import { MarkedText, PromptText, StructureText } from "@/components/ui/MarkedText";
import { answerLabel, correctLabel, isTrial, sourceNoteFor } from "@/lib/exam-labels";
import { toTenScale } from "@/lib/grading";
import { EXAM_PARTS } from "@/lib/curriculum";
import { ExplanationDetailView } from "@/components/exam/ExplanationDetail";
import { GroupSummary } from "@/components/exam/GroupSummary";
import { setRef } from "@/lib/skill-lessons";
import { examHubHref } from "@/lib/exam-grade";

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
  const { attempt, set, questions, groups } = view;
  // Chỉ dẫn sang bài nghe thật sự mở được (đề còn phát hành, lời khớp file mốc)
  const practicable = new Set(groups.some((g) => g.listeningId) ? (await listListening(getDb(), user.id)).filter((l) => !l.locked).map((l) => l.id) : []);
  const sourceNote = sourceNoteFor(set.sourceNote, set.status);
  const results = new Map((attempt.results ?? []).map((r) => [r.questionId, r]));
  const manual = attempt.manualScores ?? {};
  const score = attempt.score ?? 0;
  const max = attempt.maxScore ?? questions.length;
  const pending = attempt.gradingStatus === "PENDING_MANUAL";
  const ten = toTenScale(score, max);
  const wrong = questions.filter((q) => q.type !== "ESSAY" && !results.get(q.id)?.correct).length;
  const mins = attempt.submittedAt ? Math.max(1, Math.round((attempt.submittedAt.getTime() - attempt.startedAt.getTime()) / 60000)) : null;
  const auto = attempt.autoSubmitted || (await searchParams).auto === "1";

  // Điểm từng phần
  const partRows = EXAM_PARTS.map((p) => {
    const gIds = new Set(groups.filter((g) => g.part === p.key).map((g) => g.id));
    const qs = questions.filter((q) => q.groupId && gIds.has(q.groupId));
    let got = 0;
    let total = 0;
    let waiting = false;
    for (const q of qs) {
      total += q.points;
      const r = results.get(q.id);
      if (q.type === "ESSAY") {
        if (manual[q.id]) got += manual[q.id].score;
        else if (r?.pending) waiting = true;
      } else if (r?.correct) got += q.points;
    }
    return { ...p, got, total, waiting, count: qs.length };
  }).filter((p) => p.count > 0);

  const sections = groups.length
    ? groups.map((g) => ({ g, qs: questions.filter((q) => q.groupId === g.id) }))
    : [{ g: null, qs: questions }];
  let n = 0;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <section className="aurora-diag flex flex-col gap-4 rounded-3xl p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-mono text-xs font-bold text-amber-300">{setRef(set)} • KẾT QUẢ</span>
          <h1 className="font-headline text-2xl font-extrabold">{set.title}</h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-200"><Clock className="h-4 w-4" aria-hidden /> {mins ? `Làm trong ${mins} phút` : ""}{auto ? " • Hệ thống tự nộp khi hết giờ" : ""}</p>
        </div>
        <div className="text-center" data-testid="score">
          <p className="font-mono text-5xl font-bold text-amber-300 tabular">{ten.toLocaleString("vi-VN")}</p>
          <p className="text-sm text-slate-200">điểm (hệ 10){pending ? " – tạm tính" : ""} • {score.toLocaleString("vi-VN")}/{max} điểm thô</p>
        </div>
      </section>
      {pending && (
        <p className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-warning-container p-4 text-sm text-on-warning-container" data-testid="pending-note">
          <Hourglass className="h-5 w-5 shrink-0" aria-hidden /> Bài viết đoạn văn đang chờ giáo viên chấm. Điểm hiện tại chưa gồm phần này.
        </p>
      )}
      {partRows.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4" data-testid="part-scores">
          {partRows.map((p) => (
            <li key={p.key} className="card p-4">
              <p className="text-xs font-bold text-ink-muted">{p.vi}</p>
              <p className="font-mono text-xl font-bold">{p.got.toLocaleString("vi-VN")}<span className="text-sm text-ink-muted">/{p.total}</span></p>
              {p.waiting && <p className="text-[11px] font-semibold text-warning">Chờ chấm bài viết</p>}
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-2">
        <Link href={`/student/hsg/${set.code}`} className="btn-primary"><RotateCcw className="h-4 w-4" aria-hidden /> Làm lại đề</Link>
        {wrong > 0 && <Link href="/student/hsg/mistakes" className="btn-ghost"><Bookmark className="h-4 w-4" aria-hidden /> Ôn {wrong} câu sai trong Kho câu sai</Link>}
        <Link href={examHubHref(set.grade)} className="btn-ghost">Ngân hàng đề</Link>
      </div>
      <p className="text-xs text-ink-muted">Trắc nghiệm và điền từ được chấm tự động; bài viết đoạn văn do giáo viên chấm.{isTrial(set.status) ? " Bộ đề thử nghiệm – đáp án đang chờ giáo viên rà soát." : ""}{sourceNote ? ` ${sourceNote}` : ""}</p>

      <div className="flex flex-col gap-6" data-testid="result-list">
        {sections.map(({ g, qs }) => (
          <section key={g?.id ?? "all"} className="flex flex-col gap-3">
            {g && (
              <div className="flex flex-col gap-2">
                <h2 className="font-headline text-lg font-extrabold">{g.title}</h2>
                {g.transcript && (
                  <details className="rounded-2xl border border-indigo-200 bg-indigo-50 p-3 text-sm">
                    <summary className="cursor-pointer font-bold text-aurora-blue">Xem lời thoại bài nghe</summary>
                    <p className="mt-2 whitespace-pre-line leading-relaxed" data-testid="transcript">{g.transcript}</p>
                  </details>
                )}
                {practicable.has(g.listeningId ?? "") && <Link href={`/student/listening/${g.listeningId}`} prefetch={false} className="btn-ghost self-start" data-testid="listening-link"><Headphones className="h-4 w-4" aria-hidden /> Luyện nghe 6 bước với bài này</Link>}
                {g.passage && (
                  <details className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm">
                    <summary className="cursor-pointer font-bold text-aurora-teal">Xem lại bài đọc</summary>
                    <p className="mt-2 whitespace-pre-line leading-relaxed">{g.passage}</p>
                  </details>
                )}
              </div>
            )}
            <ol className="de-thi flex flex-col gap-4">
              {qs.map((q) => {
                n++;
                const r = results.get(q.id);
                if (q.type === "ESSAY") {
                  const m = manual[q.id];
                  return (
                    <li key={q.id} className="card flex flex-col gap-2 border-l-4 border-l-amber-400 p-5" data-testid="essay-result">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-ink-muted">Câu {n} • {q.section}</span>
                        <span className="flex items-center gap-1 text-xs font-bold text-amber-700"><PenLine className="h-4 w-4" aria-hidden />
                          {m ? `${m.score.toLocaleString("vi-VN")}/${q.points} điểm` : r?.pending ? "Chờ giáo viên chấm" : "Bỏ trống"}</span>
                      </div>
                      <p className="whitespace-pre-line font-semibold"><MarkedText text={q.prompt} /></p>
                      {typeof r?.given === "string" && r.given && <p className="whitespace-pre-line rounded-xl border border-slate-200 p-3 text-sm leading-relaxed">{r.given}</p>}
                      {m?.comment && <p className="rounded-xl bg-amber-50 p-3 text-sm"><strong>Nhận xét của {m.gradedBy}:</strong> {m.comment}</p>}
                      <p className="rounded-xl bg-slate-50 px-4 py-3">💡 <StructureText text={q.explanationVi ?? ""} /></p>
                    </li>
                  );
                }
                const ok = Boolean(r?.correct);
                return (
                  <li key={q.id} className={`card flex flex-col gap-4 border-l-4 p-6 ${ok ? "border-l-emerald-500" : "border-l-rose-500"}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-ink-muted">Câu {n} • {q.section}{q.curriculum ? ` • ${q.curriculum}` : ""}</span>
                      {ok ? (
                        <span className="flex items-center gap-1 text-xs font-bold text-success"><CheckCircle2 className="h-4 w-4" aria-hidden /> Đúng</span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs font-bold text-error"><XCircle className="h-4 w-4" aria-hidden /> {r?.given === null || r?.given === undefined ? "Bỏ trống" : "Sai"}</span>
                      )}
                    </div>
                    <p className="whitespace-pre-line text-2xl font-semibold leading-normal"><PromptText text={q.prompt} fix={q.type === "TEXT" ? q.answer?.accepted?.[0] : null} /></p>
                    {q.options && q.options.length > 2 && (
                      <p className="flex flex-wrap gap-x-5 gap-y-1">{q.options.map((o, k) => {
                        const right = q.answer?.correctIndex === k;
                        return <span key={k} className={right ? "font-bold text-ngoc-dam" : "text-[#B00000]"}>{right ? "✓ " : "✗ "}<MarkedText text={answerLabel(q.options, k)} /></span>;
                      })}</p>
                    )}
                    <div className="grid gap-2 sm:grid-cols-2">
                      <p>Em chọn: <strong className={ok ? "text-success" : "text-error"}><MarkedText text={answerLabel(q.options, r?.given ?? null)} /></strong></p>
                      <p>Đáp án đúng: <strong className="text-success"><MarkedText text={q.answer ? correctLabel(q.options, q.answer) : ""} /></strong></p>
                    </div>
                    <p className="rounded-xl bg-slate-50 px-4 py-3">💡 <StructureText text={q.explanationVi ?? ""} /></p>
                    {q.explanationDetail && <ExplanationDetailView detail={q.explanationDetail} options={q.options} />}
                  </li>
                );
              })}
            </ol>
            <GroupSummary notes={qs.find((q) => q.explanationDetail?.groupNotes)?.explanationDetail?.groupNotes} />
          </section>
        ))}
      </div>
    </div>
  );
}
