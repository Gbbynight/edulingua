import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { ApiError } from "@/server/http";
import { getPlacementView } from "@/server/services/placement.service";
import { PlacementPlayer } from "@/components/placement/PlacementPlayer";
import { GradeLevelResult } from "@/components/placement/GradeLevelResult";
import { SkillProfile } from "@/components/placement/SkillProfile";
import { MarkedText } from "@/components/ui/MarkedText";
import { PLACEMENT_SKILL_VI } from "@/lib/placement";

export const metadata: Metadata = { title: "Kiểm tra đầu vào" };

export default async function PlacementAttempt({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireRole(["STUDENT"], `/student/placement/${id}`);
  let v;
  try {
    v = await getPlacementView(getDb(), user.id, id);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
  // Bài dở của bản trước v0.32: về trang đầu để bắt đầu bài mới
  if (v.status === "IN_PROGRESS" && !v.stage) redirect("/student/placement");
  const many = new Set((v.results ?? []).map((r) => r.grade)).size > 1;
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6 sm:px-6">
      <Link href="/student/placement" className="flex items-center gap-1 self-start text-sm font-bold text-aurora-blue hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Kiểm tra đầu vào</Link>
      {v.status === "IN_PROGRESS" ? (
        <>
          <h1 className="font-headline text-2xl font-bold">Bài kiểm tra đầu vào</h1>
          <p className="text-sm text-ink-muted" data-testid="stage-note">
            {v.stage === 1 ? "Chặng 1. Thường em sẽ làm 2 chặng, mỗi chặng 18 câu, khoảng 10 phút. Câu nào chưa biết thì để trống." : `Chặng ${v.stage}. Em đã nộp ${v.stage! - 1} chặng, bài làm đã được lưu. Chặng này giúp biết rõ hơn mức của em.`}
          </p>
          <PlacementPlayer key={v.stage} stage={v.stage!} listeningOff={v.listeningOff} id={v.id} groups={v.groups} items={v.items} listenCounts={v.listenCounts ?? {}} ownerId={user.id} />
        </>
      ) : (
        <>
          <h1 className="font-headline text-2xl font-bold" data-testid="placement-result-heading">Kết quả kiểm tra đầu vào</h1>
          {v.profile && <GradeLevelResult profile={v.profile} />}
          {v.profile && (
            <div className="card p-5">
              <h2 className="mb-1 font-headline text-lg font-bold">Hồ sơ năng lực của em</h2>
              {v.profile.ownGrade !== undefined && <p className="mb-2 text-xs text-ink-muted">Thanh từng kỹ năng tính trên các chặng từ lớp {v.profile.ownGrade} trở xuống, để so với lớp em đang học.</p>}
              <p className="mb-3 text-sm">Em làm đúng <b data-testid="placement-correct">{v.profile.correct}/{v.profile.total}</b> câu được chấm.</p>
              <SkillProfile profile={v.profile} />
            </div>
          )}
          <Link href="/student/lessons" className="btn-ghost self-start">Xem bài học của thầy cô</Link>
          <details className="card p-4">
            <summary className="cursor-pointer text-sm font-bold">Xem lại từng câu và lời giải</summary>
            <ol className="mt-3 flex flex-col gap-2">
              {(v.results ?? []).map((r) => (
                <li key={r.id} className="rounded-2xl border border-slate-100 p-3 text-sm">
                  <p className="flex items-start gap-2 font-semibold">
                    {r.correct ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-label="Đúng" /> : <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-label="Chưa đúng" />}
                    <span><span className="mr-1 text-[11px] font-bold uppercase text-ink-muted">{many && r.grade ? `Lớp ${r.grade} · ` : ""}{PLACEMENT_SKILL_VI[r.skill]}</span><span className="whitespace-pre-line"><MarkedText text={r.prompt} /></span></span>
                  </p>
                  {r.expected && <p className="mt-1">Đáp án: <b><MarkedText text={r.expected} /></b></p>}
                  {r.explanationVi && <p className="mt-1 text-ink-muted">{r.explanationVi}</p>}
                </li>
              ))}
            </ol>
          </details>
        </>
      )}
    </div>
  );
}
