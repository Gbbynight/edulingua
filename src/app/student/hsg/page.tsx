import Link from "next/link";
import type { Metadata } from "next";
import { Trophy, Timer, ListOrdered, ArrowRight, Bookmark, History, FlaskConical, ListTree } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listExamSetsForStudent, listMistakes, listRecentAttempts } from "@/server/services/exam.service";
import { ModuleHero } from "@/components/student/ModuleHero";
import { ContentStatus, PhaseNotice } from "@/components/ui/Status";
import { CATEGORY_ORDER, CATEGORY_STYLE, EXAM_CATEGORIES, isExamCategory, type ExamCategory } from "@/lib/exam-category";
import { toTenScale } from "@/lib/grading";

export const metadata: Metadata = { title: "Ôn luyện Tiếng Anh & HSG" };

const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

export default async function HsgHub({ searchParams }: { searchParams: Promise<{ grade?: string; type?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/hsg");
  const sp = await searchParams;
  const db = getDb();
  const [all, mistakes, recent] = await Promise.all([listExamSetsForStudent(db, user.id), listMistakes(db, user.id), listRecentAttempts(db, user.id, 5)]);
  const gradeParam = sp.grade === "all" ? null : Number(sp.grade ?? user.grade ?? 0) || null;
  const type: ExamCategory | null = isExamCategory(sp.type) ? sp.type : null;
  const inGrade = all.filter((e) => !gradeParam || e.grade === gradeParam);
  const sets = inGrade.filter((e) => !type || e.category === type);
  const countOf = (c: ExamCategory) => inGrade.filter((e) => e.category === c).length;
  // Không lọc dạng bài: hiện từng nhóm dạng bài có đề; có lọc: một nhóm.
  const sections = (type ? [type] : CATEGORY_ORDER).map((c) => ({ c, items: sets.filter((e) => e.category === c) })).filter((x) => x.items.length > 0);
  const q = (o: Record<string, string | number | null>) => {
    const p = new URLSearchParams();
    const merged = { grade: gradeParam ?? "all", type, ...o };
    Object.entries(merged).forEach(([k, v]) => v !== null && v !== undefined && p.set(k, String(v)));
    return `/student/hsg?${p.toString()}`;
  };
  const takeable = all.filter((s) => s.takeable).length;

  return (
    <>
      <ModuleHero
        theme="hsg"
        eyebrow="Olympiad Prep • Phân hệ 1"
        title="Ôn luyện Tiếng Anh & Học sinh giỏi Lớp 6–9"
        subtitle="Đề luyện theo từng khối và từng dạng bài: phát âm – trọng âm, kiến thức ngôn ngữ, đọc, viết và bộ đề tổng hợp; chấm điểm, giải thích chi tiết."
        Icon={Trophy}
        assetKey="module-hsg"
        stats={[
          { label: "Bộ đề", value: all.length },
          { label: "Làm được", value: takeable },
          { label: "Câu cần ôn lại", value: mistakes.length },
        ]}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link href="/student/hsg/curriculum" className="card flex items-center gap-3 p-4 hover:shadow-md" data-testid="curriculum-link">
            <ListTree className="h-8 w-8 text-aurora-blue" aria-hidden />
            <div>
              <p className="font-headline text-sm font-extrabold">Khung chương trình</p>
              <p className="text-xs text-ink-muted">Ngữ pháp trọng tâm từng Unit lớp 6–9</p>
            </div>
          </Link>
          <Link href="/student/hsg/mistakes" className="card flex items-center gap-3 p-4 hover:shadow-md" data-testid="mistake-link">
            <Bookmark className="h-8 w-8 text-rose-600" aria-hidden />
            <div>
              <p className="font-headline text-sm font-extrabold">Kho câu làm sai</p>
              <p className="text-xs text-ink-muted">{mistakes.length} câu chưa khắc phục • ôn lại kèm giải thích</p>
            </div>
          </Link>
          <div className="card flex items-start gap-3 p-4">
            <History className="h-8 w-8 shrink-0 text-aurora-blue" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="font-headline text-sm font-extrabold">Lịch sử làm bài</p>
              {recent.length === 0 ? (
                <p className="text-xs text-ink-muted">Chưa có bài nào được nộp.</p>
              ) : (
                <ul className="mt-1 flex flex-col gap-1 text-xs" data-testid="attempt-history">
                  {recent.map((a) => (
                    <li key={a.id}>
                      <Link href={`/student/hsg/result/${a.id}`} className="flex justify-between gap-2 hover:underline">
                        <span className="truncate">{a.code} • {a.submittedAt ? fmt.format(a.submittedAt) : ""}</span>
                        <span className="font-mono font-bold text-aurora-blue">{a.score}/{a.maxScore}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <nav aria-label="Lọc theo khối" className="flex flex-wrap gap-2">
            {[null, 6, 7, 8, 9].map((g) => (
              <Link key={g ?? "all"} href={q({ grade: g ?? "all" })} className={`chip border-2 px-3.5 py-1.5 text-sm font-bold ${gradeParam === g ? "border-aurora-blue bg-aurora-blue text-white" : "border-slate-300 bg-white text-ink"}`}>
                {g ? `Lớp ${g}` : "Mọi khối"}
              </Link>
            ))}
          </nav>
          <nav aria-label="Lọc theo dạng bài" className="flex flex-wrap gap-2" data-testid="type-filter">
            <Link href={q({ type: null })} className={`chip border-2 px-3.5 py-1.5 text-sm font-bold ${!type ? "border-aurora-blue bg-aurora-blue text-white" : "border-slate-300 bg-white text-ink"}`}>Mọi dạng bài ({inGrade.length})</Link>
            {CATEGORY_ORDER.map((c) => (
              <Link key={c} href={q({ type: c })} aria-current={type === c ? "true" : undefined} className={`chip border-2 px-3.5 py-1.5 text-sm font-bold ${type === c ? CATEGORY_STYLE[c].active : CATEGORY_STYLE[c].chip}`}>
                <span aria-hidden>{CATEGORY_STYLE[c].icon}</span> {EXAM_CATEGORIES[c]} ({countOf(c)})
              </Link>
            ))}
          </nav>
        </div>

        {sections.length === 0 ? (
          <p className="card p-6 text-sm text-ink-muted">Chưa có bộ đề phù hợp bộ lọc.</p>
        ) : (
          <div className="flex flex-col gap-6" data-testid="exam-list">
            {sections.map(({ c, items }) => (
              <section key={c} aria-labelledby={`type-${c}`} className="flex flex-col gap-3" data-testid={`type-section-${c}`}>
                <h2 id={`type-${c}`} className={`flex items-center gap-2 font-headline text-xl font-extrabold ${CATEGORY_STYLE[c].heading}`}>
                  <span className={`h-6 w-1.5 rounded-full ${CATEGORY_STYLE[c].dot}`} aria-hidden />
                  <span aria-hidden>{CATEGORY_STYLE[c].icon}</span> {EXAM_CATEGORIES[c]} <span className="text-sm font-semibold text-ink-muted">· {items.length} bộ</span>
                </h2>
                <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {items.map((e) => {
                    const Wrapper = e.takeable ? Link : "div";
                    return (
                      <li key={e.id}>
                        <Wrapper href={`/student/hsg/${e.code}`} className={`card flex h-full flex-col gap-3 border-l-[6px] p-5 ${CATEGORY_STYLE[e.category].bar} ${e.takeable ? "hover-lift hover:border-aurora-blue" : "opacity-80"}`} data-testid={`exam-${e.code}`}>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="font-mono text-[11px] font-bold text-aurora-blue">{e.code} • Lớp {e.grade}</span>
                              <h3 className="font-headline text-base font-extrabold">{e.title}</h3>
                            </div>
                            <span className={`chip shrink-0 border font-bold ${CATEGORY_STYLE[e.category].badge}`}><span aria-hidden>{CATEGORY_STYLE[e.category].icon}</span> {EXAM_CATEGORIES[e.category]}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {e.skills.map((s) => <span key={s} className="chip border border-slate-200 bg-slate-50 text-ink-muted">{s}</span>)}
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                            <span className="flex items-center gap-3 font-mono tabular">
                              <span className="flex items-center gap-1"><Timer className="h-3.5 w-3.5" aria-hidden /> {e.durationMinutes} phút</span>
                              <span className="flex items-center gap-1"><ListOrdered className="h-3.5 w-3.5" aria-hidden /> {e.takeable ? `${e.questionCount} câu` : `~${e.plannedQuestions} câu (dự kiến)`}</span>
                            </span>
                            {e.takeable ? (
                              <span className="chip border border-amber-200 bg-amber-50 text-amber-900"><FlaskConical className="h-3 w-3" aria-hidden /> Bản thử nghiệm</span>
                            ) : (
                              <ContentStatus status={e.status} />
                            )}
                          </div>
                          {e.takeable && (
                            <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                              <span className="text-ink-muted">
                                {e.attemptCount > 0 ? <>Đã làm {e.attemptCount} lần • cao nhất <strong className="font-mono text-ink">{toTenScale(e.bestScore ?? 0, e.questionCount)}/10</strong></> : "Chưa làm"}
                              </span>
                              <span className="flex items-center gap-1 font-bold text-aurora-blue">{e.inProgressId ? "Tiếp tục bài" : "Vào phòng thi"} <ArrowRight className="h-4 w-4" aria-hidden /></span>
                            </div>
                          )}
                        </Wrapper>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
        <PhaseNotice>
          Hai bộ đề HSG6-01 và HSG8-01 đủ 4 phần Nghe – Kiến thức ngôn ngữ – Đọc – Viết (tự soạn, chờ giáo viên rà soát). Bài viết đoạn văn do giáo viên chấm. 8 bộ đề còn lại sẽ bổ sung khi có câu hỏi.
        </PhaseNotice>
      </div>
    </>
  );
}
