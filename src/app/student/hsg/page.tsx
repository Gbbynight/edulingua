import Link from "next/link";
import type { Metadata } from "next";
import { Trophy, Timer, ListOrdered, ArrowRight, Bookmark, History, FlaskConical, ListTree, Brain } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listExamSetsForStudent, listMistakes, listRecentAttempts } from "@/server/services/exam.service";
import { listSkillLessons } from "@/server/services/skill-lessons.service";
import { countListening, listListening } from "@/server/services/listening.service";
import { GRAMMAR_GRADES } from "@/server/services/grammar.service";
import { reviewSummaryForRequest } from "@/server/services/review.service";
import { MountainHero } from "@/components/brand/MountainHero";
import { SkillLessonList } from "@/components/exam/SkillLessonList";
import { ListeningSkillList } from "@/components/exam/ListeningSkillList";
import { ContentStatus, PhaseNotice } from "@/components/ui/Status";
import { CATEGORY_ORDER, CATEGORY_STYLE, EXAM_CATEGORIES, defaultCategory, isExamCategory, type ExamCategory } from "@/lib/exam-category";
import { compareSets, setRef, setRefGrade } from "@/lib/skill-lessons";
import { toTenScale } from "@/lib/grading";
import { localDate } from "@/lib/learning";
import { ENTRANCE_GRADE, EXAM_GRADES, gradeLabel } from "@/lib/exam-grade";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ grade?: string }> }): Promise<Metadata> {
  return { title: Number((await searchParams).grade) === ENTRANCE_GRADE ? "Ôn thi vào 10 THPT" : "Ôn luyện Tiếng Anh & HSG" };
}

const fmt = new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeStyle: "short", timeZone: "Asia/Ho_Chi_Minh" });

export default async function HsgHub({ searchParams }: { searchParams: Promise<{ grade?: string; type?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/hsg");
  const sp = await searchParams;
  const db = getDb();
  const [all, allLessons, listeningCounts, mistakes, recent, review] = await Promise.all([listExamSetsForStudent(db, user.id), listSkillLessons(db, user.id), countListening(db, user.id), listMistakes(db, user.id), listRecentAttempts(db, user.id, 5), reviewSummaryForRequest(db, user.id)]);
  const entrance = Number(sp.grade) === ENTRANCE_GRADE;
  const gradeParam = sp.grade === "all" ? null : Number(sp.grade ?? user.grade ?? 0) || null;
  // Kĩ năng nghe: dẫn tới bài luyện 6 bước; bài nghe trong Bộ đề giữ nguyên. Đang xem mục này thì đếm theo đúng danh sách
  // (danh sách bỏ bài có lời lệch file mốc), các mục khác đếm nhanh, không tải lời bài nghe.
  const listening = sp.type === "NGHE" ? (await listListening(db, user.id)).filter((l) => !gradeParam || l.grade === gradeParam) : null;
  const listeningCount = listening ? listening.length : gradeParam ? (listeningCounts.get(gradeParam) ?? 0) : [...listeningCounts.values()].reduce((a, b) => a + b, 0);
  // Khối chưa có bài nghe: ẩn mục Kĩ năng nghe; đổi sang khối đó thì mở dạng bài phù hợp, không hiện trang trống
  const chosen: ExamCategory | null = isExamCategory(sp.type) && (sp.type !== "NGHE" || listeningCount > 0) ? sp.type : null;
  const inGrade = all.filter((e) => !gradeParam || e.grade === gradeParam);
  const type = chosen ?? defaultCategory(inGrade.map((e) => ({ ...e, resumable: e.takeable && e.inProgressId !== null && !e.inProgressExpired })));
  // 4 mục kĩ năng: bài lấy từ các Bộ đề (+ đề riêng của dạng đó nếu có)
  const lessonsInGrade = allLessons.filter((l) => !gradeParam || l.grade === gradeParam);
  const lessons = lessonsInGrade.filter((l) => l.category === type);
  const listeningItems = type === "NGHE" ? (listening ?? []) : [];
  const countOf = (c: ExamCategory) => (c === "NGHE" ? listeningCount : 0) + inGrade.filter((e) => e.category === c).length + lessonsInGrade.filter((l) => l.category === c).length;
  // Luôn xem một dạng bài; đề làm được đứng trước, Bộ đề theo số thứ tự.
  const sections = [{ c: type, items: inGrade.filter((e) => e.category === type).sort(compareSets) }].filter((x) => x.items.length > 0 || lessons.length > 0 || listeningItems.length > 0);
  const q = (o: Record<string, string | number | null>) => {
    const p = new URLSearchParams();
    // Chỉ giữ dạng bài học sinh đã tự chọn; đổi khối khi chưa chọn thì khối mới tự mở dạng phù hợp.
    const merged = { grade: gradeParam ?? "all", type: chosen, ...o };
    Object.entries(merged).forEach(([k, v]) => v !== null && v !== undefined && p.set(k, String(v)));
    return `/student/hsg?${p.toString()}`;
  };
  // Số liệu của nhánh đang xem: vào 10 tính riêng, không lẫn với HSG lớp 6–9
  const track = all.filter((s) => (s.grade === ENTRANCE_GRADE) === entrance);
  const takeable = track.filter((s) => s.takeable).length;

  const planned = track.length - takeable;
  const inReview = track.filter((s) => s.takeable && s.status === "IN_REVIEW").length;
  const published = takeable - inReview;

  return (
    <>
      {/* Đầu trang theo thiết kế D: nền chàm, dãy núi, số liệu thật */}
      <MountainHero
        id="hsg-title"
        eyebrow={entrance ? "Ôn thi tuyển sinh" : "Ôn luyện học sinh giỏi"}
        Icon={Trophy}
        title={entrance ? <>Ôn thi vào 10 THPT – Tiếng Anh</> : <>Ôn luyện Tiếng Anh &amp; Học sinh giỏi lớp 6–9</>}
        subtitle={entrance ? "Đề theo cấu trúc thi tuyển sinh lớp 10: 40 câu, 60 phút. Làm xong được chấm điểm ngay, xem giải thích từng câu; câu sai tự vào kho để ôn lại." : "Chọn khối và dạng bài em muốn luyện. Làm xong được chấm điểm ngay, xem giải thích từng câu; câu sai tự vào kho để ôn lại."}
        mascot="thinking"
        back={{ href: "/student/practice", label: "Luyện" }}
        overlap
        stats={[
          { label: "Bộ đề luyện được", value: track.filter((s) => s.takeable && s.category === "BO_DE").length },
          { label: "Cần ôn hôm nay", value: review.toReview },
          { label: "Đề đang soạn", value: planned },
        ]}
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-7 px-4 pb-10 sm:px-6">
        {/* Lối tắt: khung chương trình, kho câu sai, lịch sử */}
        <div className="relative -mt-16 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link href="/student/hsg/curriculum" className="hover-lift flex items-center gap-4 rounded-3xl bg-white p-4 shadow-[0_2px_10px_rgb(27_42_74/0.15)]" data-testid="curriculum-link">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sky-100 text-sky-800"><ListTree className="h-6 w-6" aria-hidden /></span>
            <span className="flex flex-col">
              <span className="font-headline text-base font-semibold">Khung chương trình</span>
              <span className="text-sm text-ink-muted">Ngữ pháp trọng tâm từng Unit lớp 6–9</span>
            </span>
          </Link>
          <Link href="/student/hsg/mistakes" className="hover-lift flex items-center gap-4 rounded-3xl bg-white p-4 shadow-[0_2px_10px_rgb(27_42_74/0.15)]" data-testid="mistake-link">
            <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-rose-100 text-rose-800">
              <Bookmark className="h-6 w-6" aria-hidden />
              {mistakes.length > 0 && <span className="absolute -right-1.5 -top-1.5 min-w-6 rounded-full bg-rose-700 px-1.5 text-center text-xs font-bold leading-6 text-white tabular">{mistakes.length}</span>}
            </span>
            <span className="flex flex-col">
              <span className="font-headline text-base font-semibold">Kho câu làm sai</span>
              <span className="text-sm text-ink-muted">{mistakes.length > 0 ? `${mistakes.length} câu chưa khắc phục · ôn lại kèm giải thích` : "Chưa có câu sai nào cần ôn"}</span>
            </span>
          </Link>
          <div className="flex items-start gap-4 rounded-3xl bg-white p-4 shadow-[0_2px_10px_rgb(27_42_74/0.15)]">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-100 text-emerald-800"><History className="h-6 w-6" aria-hidden /></span>
            <div className="min-w-0 flex-1">
              <p className="font-headline text-base font-semibold">Lịch sử làm bài</p>
              {recent.length === 0 ? (
                <p className="text-sm text-ink-muted">Chưa có bài nào được nộp.</p>
              ) : (
                <ul className="mt-1 flex flex-col gap-1 text-sm" data-testid="attempt-history">
                  {recent.map((a) => (
                    <li key={a.id}>
                      <Link href={`/student/hsg/result/${a.id}`} className="flex min-h-8 items-center justify-between gap-2 hover:underline">
                        <span className="truncate">{setRefGrade(a)} · {a.submittedAt ? fmt.format(a.submittedAt) : ""}</span>
                        <span className="font-bold text-ngoc-dam tabular">{a.score}/{a.maxScore}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* v0.13 Smart Review */}
        <Link href="/student/review" className="hover-lift flex flex-wrap items-center gap-4 rounded-3xl border-l-[6px] border-l-violet-600 bg-white p-4 shadow-sm sm:p-5" data-testid="review-link">
          <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-100 text-violet-800">
            <Brain className="h-6 w-6" aria-hidden />
            {review.toReview > 0 && <span className="absolute -right-1.5 -top-1.5 min-w-6 rounded-full bg-violet-700 px-1.5 text-center text-xs font-bold leading-6 text-white tabular">{review.toReview}</span>}
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="font-headline text-base font-semibold">Smart Review – ôn tập thông minh</span>
            <span className="text-sm text-ink-muted">
              {review.total === 0 ? "Câu làm sai sẽ được ôn lại đúng lúc theo lịch 1–3–7–14–30 ngày" : review.toReview > 0 ? `${review.toReview} câu cần ôn hôm nay · khoảng ${review.minutes} phút · ${review.masteredCount} câu đã ghi nhớ` : `Hôm nay không có câu đến hạn · ${review.masteredCount} câu đã ghi nhớ`}
            </span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-violet-800" aria-hidden />
        </Link>

        <div className="flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-sm sm:p-5">
          <p className="text-sm font-bold uppercase tracking-wide text-ink-muted">Khối</p>
          <nav aria-label="Lọc theo khối" className="-mt-2 flex flex-wrap gap-2">
            {[null, ...EXAM_GRADES].map((g) => (
              <Link key={g ?? "all"} href={q({ grade: g ?? "all" })} className={`chip border-2 px-3.5 py-1.5 text-sm font-bold ${gradeParam === g ? "border-aurora-blue bg-aurora-blue text-white" : "border-slate-300 bg-white text-ink"}`}>
                {g === ENTRANCE_GRADE ? "Ôn thi vào 10 THPT" : g ? gradeLabel(g) : "Mọi khối"}
              </Link>
            ))}
          </nav>
          <p className="text-sm font-bold uppercase tracking-wide text-ink-muted">Dạng bài</p>
          <nav aria-label="Lọc theo dạng bài" className="-mt-2 flex flex-wrap gap-2" data-testid="type-filter">
            {CATEGORY_ORDER.filter((c) => c !== "NGHE" || listeningCount > 0).map((c) => (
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
                  <span aria-hidden>{CATEGORY_STYLE[c].icon}</span> {EXAM_CATEGORIES[c]} <span className="text-sm font-semibold text-ink-muted">· {[lessons.length + listeningItems.length > 0 && `${lessons.length + listeningItems.length} bài`, items.length > 0 && `${items.length} ${c === "BO_DE" ? "bộ" : "đề riêng"}`].filter(Boolean).join(" · ")}</span>
                </h2>
                {c === "KIEN_THUC" && gradeParam !== null && GRAMMAR_GRADES.includes(gradeParam) && (
                  <Link href={`/student/grammar?grade=${gradeParam}`} className="flex min-h-14 items-center justify-between gap-3 rounded-3xl bg-white p-4 shadow-sm hover:bg-[#FBFCF9]" data-testid="grammar-link">
                    <span><strong className="font-headline">Chưa chắc lý thuyết?</strong> <span className="text-ink-muted">Xem các chuyên đề ngữ pháp lớp {gradeParam} trước khi luyện.</span></span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-thocam" aria-hidden />
                  </Link>
                )}
                {c === "BO_DE" && gradeParam !== null && listeningCount > 0 && (
                  <Link href={q({ type: "NGHE" })} className="flex min-h-14 items-center justify-between gap-3 rounded-3xl bg-white p-4 shadow-sm hover:bg-[#FBFCF9]" data-testid="listening-hub-link">
                    <span><strong className="font-headline">Muốn nghe tốt hơn?</strong> <span className="text-ink-muted">Luyện 6 bước với các bài nghe của Bộ đề lớp {gradeParam}. Bài nào định thi thử thì nên thi trước.</span></span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-thocam" aria-hidden />
                  </Link>
                )}
                {listeningItems.length > 0 && <ListeningSkillList items={listeningItems} showGrade={!gradeParam} today={localDate()} />}
                {lessons.length > 0 && <SkillLessonList lessons={lessons} showGrade={!gradeParam} />}
                {c !== "BO_DE" && lessons.length > 0 && items.some((e) => e.takeable) && <h3 className="mt-2 font-headline text-lg font-semibold">Làm cả đề, có tính giờ và chấm điểm</h3>}
                {items.length > 0 && <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {items.map((e) => {
                    const Wrapper = e.takeable ? Link : "div";
                    return (
                      <li key={e.id}>
                        <Wrapper href={`/student/hsg/${e.code}`} className={`flex h-full flex-col gap-3 rounded-3xl border-l-[6px] bg-white p-5 shadow-sm ${CATEGORY_STYLE[e.category].bar} ${e.takeable ? "hover-lift" : "opacity-85"}`} data-testid={`exam-${e.code}`}>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="text-sm font-bold text-ink-muted">{setRef(e)} · {gradeLabel(e.grade)}</span>
                              <h3 className="font-headline text-lg font-semibold leading-snug">{e.title}</h3>
                            </div>
                            <span className={`chip shrink-0 border font-bold ${CATEGORY_STYLE[e.category].badge}`}><span aria-hidden>{CATEGORY_STYLE[e.category].icon}</span> {EXAM_CATEGORIES[e.category]}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {e.skills.map((s) => <span key={s} className="rounded-full bg-nen px-2.5 py-0.5 text-sm text-ink">{s}</span>)}
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-muted">
                            <span className="flex items-center gap-3 tabular">
                              <span className="flex items-center gap-1"><Timer className="h-4 w-4" aria-hidden /> {e.durationMinutes} phút</span>
                              <span className="flex items-center gap-1"><ListOrdered className="h-4 w-4" aria-hidden /> {e.takeable ? `${e.questionCount} câu` : `~${e.plannedQuestions} câu (dự kiến)`}</span>
                            </span>
                            {e.takeable && e.status === "IN_REVIEW" ? (
                              <span className="chip border border-amber-200 bg-amber-50 text-amber-900"><FlaskConical className="h-3 w-3" aria-hidden /> Bản thử nghiệm</span>
                            ) : e.takeable ? null : (
                              <ContentStatus status={e.status} />
                            )}
                          </div>
                          {e.takeable && (
                            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#E6EAE2] pt-3 text-sm">
                              <span className="text-ink-muted">
                                {e.attemptCount > 0 ? <>Đã làm {e.attemptCount} lần • cao nhất <strong className="text-ink tabular">{toTenScale(e.bestRatio ?? 0, 1)}/10</strong></> : "Chưa làm"}
                              </span>
                              <span className="inline-flex min-h-10 items-center gap-1 rounded-xl bg-hoi px-4 font-extrabold text-cham shadow-[0_3px_0_#A8561A]">{e.inProgressId ? "Tiếp tục bài" : "Vào phòng thi"} <ArrowRight className="h-4 w-4" aria-hidden /></span>
                            </div>
                          )}
                        </Wrapper>
                      </li>
                    );
                  })}
                </ul>}
              </section>
            ))}
          </div>
        )}
        <PhaseNotice>
          {takeable === 0
            ? "Chưa có bộ đề nào mở để luyện."
            : [published > 0 && `${published} đề đã phát hành`, inReview > 0 && `${inReview} đề thử nghiệm (giáo viên đang rà soát)`].filter(Boolean).join(", ") + " đang mở để luyện."}
          {planned > 0 && ` ${planned} đề đang soạn sẽ mở khi đủ câu hỏi.`}{!entrance && " Phần viết đoạn văn do giáo viên chấm."}
        </PhaseNotice>
      </div>
    </>
  );
}
