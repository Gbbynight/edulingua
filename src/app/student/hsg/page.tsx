import Link from "next/link";
import type { Metadata } from "next";
import { Trophy, Timer, ListOrdered } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listExamSets } from "@/server/services/content.service";
import { ModuleHero } from "@/components/student/ModuleHero";
import { ContentStatus, PhaseNotice } from "@/components/ui/Status";

export const metadata: Metadata = { title: "Ôn luyện Tiếng Anh & HSG" };

const DIFFICULTY: Record<string, { label: string; cls: string }> = {
  NHAN_BIET: { label: "Nhận biết", cls: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  THONG_HIEU: { label: "Thông hiểu", cls: "bg-sky-50 text-sky-800 border-sky-200" },
  VAN_DUNG: { label: "Vận dụng", cls: "bg-amber-50 text-amber-900 border-amber-200" },
  VAN_DUNG_CAO: { label: "Vận dụng cao • HSG", cls: "bg-rose-50 text-rose-800 border-rose-200" },
};

export default async function HsgHub({ searchParams }: { searchParams: Promise<{ grade?: string; difficulty?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/hsg");
  const sp = await searchParams;
  const gradeParam = sp.grade === "all" ? null : Number(sp.grade ?? user.grade ?? 0) || null;
  const all = await listExamSets(getDb());
  const diff = sp.difficulty && DIFFICULTY[sp.difficulty] ? sp.difficulty : null;
  const sets = all.filter((e) => (!gradeParam || e.grade === gradeParam) && (!diff || e.difficulty === diff));
  const q = (o: Record<string, string | number | null>) => {
    const p = new URLSearchParams();
    const merged = { grade: gradeParam ?? "all", difficulty: diff, ...o };
    Object.entries(merged).forEach(([k, v]) => v !== null && v !== undefined && p.set(k, String(v)));
    return `/student/hsg?${p.toString()}`;
  };

  return (
    <>
      <ModuleHero
        theme="hsg"
        eyebrow="Olympiad Prep • Phân hệ 1"
        title="Ôn luyện Tiếng Anh & Học sinh giỏi Lớp 6–9"
        subtitle="Ngân hàng đề 4 kỹ năng phân tầng Nhận biết → Vận dụng cao, thi thử có giới hạn thời gian, chấm điểm và giải thích chi tiết."
        Icon={Trophy}
        assetKey="module-hsg"
        stats={[
          { label: "Bộ đề", value: all.length },
          { label: "Đã xuất bản", value: all.filter((e) => e.status === "PUBLISHED").length },
        ]}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6">
        <div className="flex flex-col gap-3">
          <nav aria-label="Lọc theo khối" className="flex flex-wrap gap-2">
            {[null, 6, 7, 8, 9].map((g) => (
              <Link key={g ?? "all"} href={q({ grade: g ?? "all" })} className={`chip border px-3 py-1 text-xs ${gradeParam === g ? "border-aurora-blue bg-aurora-blue text-white" : "border-slate-200 bg-white text-ink-muted"}`}>
                {g ? `Lớp ${g}` : "Mọi khối"}
              </Link>
            ))}
          </nav>
          <nav aria-label="Lọc theo mức độ" className="flex flex-wrap gap-2">
            <Link href={q({ difficulty: null })} className={`chip border px-3 py-1 text-xs ${!diff ? "border-aurora-blue bg-blue-50 text-aurora-blue" : "border-slate-200 bg-white text-ink-muted"}`}>Mọi mức độ</Link>
            {Object.entries(DIFFICULTY).map(([k, v]) => (
              <Link key={k} href={q({ difficulty: k })} className={`chip border px-3 py-1 text-xs ${diff === k ? "border-aurora-blue bg-blue-50 text-aurora-blue" : "border-slate-200 bg-white text-ink-muted"}`}>{v.label}</Link>
            ))}
          </nav>
        </div>

        {sets.length === 0 ? (
          <p className="card p-6 text-sm text-ink-muted">Chưa có bộ đề phù hợp bộ lọc.</p>
        ) : (
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2" data-testid="exam-list">
            {sets.map((e) => (
              <li key={e.id} className="card flex flex-col gap-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-aurora-blue">{e.code} • Lớp {e.grade}</span>
                    <h2 className="font-headline text-base font-extrabold">{e.title}</h2>
                  </div>
                  <span className={`chip shrink-0 border ${DIFFICULTY[e.difficulty]?.cls}`}>{DIFFICULTY[e.difficulty]?.label}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {e.skills.map((s) => (
                    <span key={s} className="chip border border-slate-200 bg-slate-50 text-ink-muted">{s}</span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span className="flex items-center gap-3 font-mono tabular">
                    <span className="flex items-center gap-1"><Timer className="h-3.5 w-3.5" aria-hidden /> {e.durationMinutes} phút</span>
                    <span className="flex items-center gap-1"><ListOrdered className="h-3.5 w-3.5" aria-hidden /> ~{e.plannedQuestions} câu (dự kiến)</span>
                  </span>
                  <ContentStatus status={e.status} />
                </div>
              </li>
            ))}
          </ul>
        )}
        <PhaseNotice>
          Đây là khung 10 bộ đề MVP. Câu hỏi, đáp án, giải thích, làm bài có đồng hồ, tự lưu bài và kho câu làm sai sẽ được triển khai ở Giai đoạn 4. Đề chỉ mở làm bài sau khi được rà soát chuyên môn và xuất bản.
        </PhaseNotice>
      </div>
    </>
  );
}
