import Link from "next/link";
import { ExplanationDetailView } from "@/components/exam/ExplanationDetail";
import type { Metadata } from "next";
import { ArrowLeft, Bookmark } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listMistakes } from "@/server/services/exam.service";
import { MarkedText, PromptText, StructureText } from "@/components/ui/MarkedText";
import { answerLabel, correctLabel } from "@/lib/exam-labels";

export const metadata: Metadata = { title: "Kho câu làm sai" };

export default async function MistakesPage() {
  const user = await requireRole(["STUDENT"], "/student/hsg/mistakes");
  const items = await listMistakes(getDb(), user.id);
  const sets = [...new Set(items.map((i) => i.setCode))];
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href="/student/hsg" className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Ngân hàng đề</Link>
      <h1 className="flex items-center gap-2 font-headline text-2xl font-extrabold"><Bookmark className="h-7 w-7 text-rose-600" aria-hidden /> Kho câu làm sai</h1>
      <p className="text-sm text-ink-muted">Câu làm sai được lưu tự động. Khi làm lại đề và trả lời đúng, câu sẽ được đánh dấu đã khắc phục và rời khỏi kho.</p>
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
            {sets.map((c) => <Link key={c} href={`/student/hsg/${c}`} className="btn-ghost">Làm lại đề {c}</Link>)}
          </div>
          <ul className="de-thi flex flex-col gap-4" data-testid="mistake-list">
            {items.map((m) => (
              <li key={m.questionId} className="card flex flex-col gap-4 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-aurora-blue">{m.setCode} • {m.section}</span>
                  <span className="chip bg-rose-50 text-rose-700">Sai {m.wrongCount} lần</span>
                </div>
                <p className="text-2xl font-semibold leading-normal"><PromptText text={m.prompt} fix={m.type === "TEXT" ? m.answer.accepted?.[0] : null} /></p>
                <div className="grid gap-2 sm:grid-cols-2">
                  <p>Lần gần nhất em chọn: <strong className="text-error"><MarkedText text={answerLabel(m.options, m.type === "MCQ" && m.lastGiven !== null ? Number(m.lastGiven) : m.lastGiven)} /></strong></p>
                  <p>Đáp án đúng: <strong className="text-success"><MarkedText text={correctLabel(m.options, m.answer)} /></strong></p>
                </div>
                <p className="rounded-xl bg-slate-50 px-4 py-3">💡 <StructureText text={m.explanationVi} /></p>
                {m.explanationDetail && <ExplanationDetailView detail={m.explanationDetail} options={m.options} />}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
