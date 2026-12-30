import Link from "next/link";
import { ExplanationDetailView } from "@/components/exam/ExplanationDetail";
import type { Metadata } from "next";
import { ArrowLeft, Bookmark } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { mistakeBank } from "@/server/services/review.service";
import { MistakeSolution, EnrollButton } from "@/components/review/MistakeSolution";
import { MASTERED_STAGE } from "@/lib/smart-review";
import { MarkedText, PromptText, StructureText } from "@/components/ui/MarkedText";
import { answerLabel, correctLabel } from "@/lib/exam-labels";

export const metadata: Metadata = { title: "Kho câu làm sai" };

export default async function MistakesPage() {
  const user = await requireRole(["STUDENT"], "/student/hsg/mistakes");
  const { open: items, history } = await mistakeBank(getDb(), user.id);
  const sets = [...new Map(items.map((i) => [i.setCode, i.setName])).entries()];
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href="/student/hsg" className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Ngân hàng đề</Link>
      <h1 className="flex items-center gap-2 font-headline text-2xl font-extrabold"><Bookmark className="h-7 w-7 text-rose-600" aria-hidden /> Kho câu làm sai</h1>
      <p className="text-sm text-ink-muted">Câu làm sai được lưu tự động. Khi làm lại đề và trả lời đúng, câu sẽ được đánh dấu đã khắc phục và rời khỏi kho. Câu đang cần ôn được thu gọn đáp án để em tự làm lại trước; em vẫn có thể mở lời giải bất cứ lúc nào.</p>
      {items.length > 0 && (
        <Link href="/student/review" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-l-[6px] border-l-violet-600 bg-violet-50 p-4 text-sm font-semibold text-violet-900" data-testid="mistakes-review-link">
          <span>Ôn từng câu theo lịch ghi nhớ 1–3–7–14–30 ngày trong Smart Review (đáp án chỉ hiện sau khi em trả lời).</span>
          <span className="inline-flex min-h-11 items-center rounded-xl bg-violet-700 px-4 font-bold text-white">Mở Smart Review</span>
        </Link>
      )}
      {items.length === 0 ? (
        <p className="card p-6 text-sm text-ink-muted" data-testid="mistakes-empty">Chưa có câu sai nào cần ôn. Hãy làm thử một đề trong <Link href="/student/hsg" className="font-bold text-aurora-blue underline">Ngân hàng đề</Link>.</p>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {sets.map(([c, name]) => <Link key={c} href={`/student/hsg/${c}`} className="btn-ghost">Làm lại {name === c ? `đề ${c}` : name}</Link>)}
          </div>
          <ul className="de-thi flex flex-col gap-4" data-testid="mistake-list">
            {items.map((m) => (
              <li key={m.questionId} className="card flex flex-col gap-4 p-6" data-testid="mistake-item" data-status={m.status}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-aurora-blue">{m.setName} • Câu {m.position} • {m.section}</span>
                  <span className="flex flex-wrap gap-1.5">
                    {m.status === "NEEDS_REVIEW" && <span className="chip bg-violet-50 text-violet-800">Cần ôn</span>}
                    {m.status === "SCHEDULED" && <span className="chip bg-sky-50 text-sky-800">Đang củng cố {m.stage}/{MASTERED_STAGE}</span>}
                    {m.status === "MASTERED" && <span className="chip bg-emerald-50 text-emerald-800">Đã ghi nhớ</span>}
                    <span className="chip bg-rose-50 text-rose-700">Sai {m.wrongCount} lần</span>
                  </span>
                </div>
                <p className="text-2xl font-semibold leading-normal"><PromptText text={m.prompt} fix={m.solution && m.type === "TEXT" ? m.solution.answer.accepted?.[0] : null} /></p>
                {m.type === "MCQ" && m.options && !m.solution && (
                  <p className="grid gap-1 text-lg sm:grid-cols-2" data-testid="mistake-options">
                    {m.options.map((o, i) => <span key={i}><span className="font-bold">{String.fromCharCode(65 + i)}.</span> <MarkedText text={o} /></span>)}
                  </p>
                )}
                <p>Lần gần nhất em chọn: <strong className="text-error"><MarkedText text={answerLabel(m.options, m.type === "MCQ" && m.lastGiven !== null ? Number(m.lastGiven) : m.lastGiven)} /></strong></p>
                {m.solution ? (
                  <>
                    <p>Đáp án đúng: <strong className="text-success"><MarkedText text={correctLabel(m.options, m.solution.answer)} /></strong></p>
                    <p className="rounded-xl bg-slate-50 px-4 py-3">💡 <StructureText text={m.solution.explanationVi} /></p>
                    {m.solution.explanationDetail && <ExplanationDetailView detail={m.solution.explanationDetail} options={m.options} />}
                  </>
                ) : (
                  <MistakeSolution questionId={m.questionId} paused={m.status === "PAUSED"} assistedActive={m.assistedActive} />
                )}
              </li>
            ))}
          </ul>
        </>
      )}
      {history.length > 0 && (
        <details className="card p-5" data-testid="mistake-history">
          <summary className="cursor-pointer font-headline text-lg font-semibold">Câu đã khắc phục trước khi có Smart Review ({history.length})</summary>
          <p className="mt-2 text-sm text-ink-muted">Các câu này em đã làm đúng lại trong bài thi nên không tự vào lịch ôn. Em có thể chủ động đưa vào lịch ôn; nếu làm sai lại, câu sẽ tự vào Smart Review.</p>
          <ul className="mt-3 flex flex-col gap-3">
            {history.map((h) => (
              <li key={h.questionId} className="flex flex-wrap items-center justify-between gap-3 border-t border-ke pt-3" data-testid="history-item">
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-xs font-bold text-aurora-blue">{h.setName} • Câu {h.position} • {h.section}</span>
                  <span className="de-thi block break-words text-lg"><PromptText text={h.prompt} /></span>
                </span>
                {h.canEnroll && <EnrollButton questionId={h.questionId} />}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
