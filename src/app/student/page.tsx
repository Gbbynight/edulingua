import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Flame, PlayCircle, CalendarClock, Users, Award, GraduationCap, CheckCircle2, Trophy, Mic, BookOpen, Languages } from "lucide-react";
import { Hoi } from "@/components/brand/Hoi";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { MODULE_HREF } from "@/lib/assignment-links";
import { getStudentPath } from "@/server/services/path.service";
import { RecommendationList, SkillProgress } from "@/components/student/PathViews";
import { getStudentDashboard } from "@/server/services/student.service";
import { JoinClassForm } from "@/components/student/JoinClassForm";
import type { GradeLevel } from "@/lib/placement";
import { callName, formatDue } from "@/lib/learning";
import { InstallHint } from "@/components/pwa/InstallGuide";
import { XuLangAppEntry } from "@/components/discover/DiscoverEntry";
import { reviewSummaryForRequest } from "@/server/services/review.service";
import { GivenCard } from "@/components/given-exam/GivenCard";
import { examsToDo } from "@/server/services/teacher-exam-assign.service";
import { ReviewTodayCard } from "@/components/review/ReviewTodayCard";

export const metadata: Metadata = { title: "Hành trình học tập" };

const MODULE_LABEL: Record<string, string> = {
  LESSONS: "Bài học",
  HSG: "Ôn luyện HSG",
  SPEAKING: "Luyện nói AI",
  STORIES: "Kho truyện",
  DICTIONARY: "Từ điển IPA",
};

/** Mức lớp từ bài đầu vào mới nhất; chưa có thì theo trình độ ghi ở tài khoản. */
function bandFor(level: string | null, gradeLevel: GradeLevel | null) {
  if (gradeLevel) return gradeLevel === 5 ? "Đang củng cố lớp 6" : `Mức tiếng Anh: lớp ${gradeLevel}`;
  if (!level) return "Chưa xếp trình độ";
  return level === "B1" || level === "B2" ? `Trình độ ${level} · hướng HSG` : `Trình độ ${level}`;
}

const KIND_VI: Record<string, string> = {
  ASSIGNMENT: "Bài được giao", PLACEMENT: "Kiểm tra đầu vào", REVIEW_WORDS: "Ôn từ vựng", LESSON: "Bài học",
  STORY: "Đọc truyện", MISTAKES: "Ôn câu sai", PRONUNCIATION: "Phát âm", CHALLENGE: "Thử thách",
};

export default async function StudentHome() {
  const user = await requireRole(["STUDENT"], "/student");
  const db = getDb();
  const [d, path, review, given] = await Promise.all([getStudentDashboard(db, user.id), getStudentPath(db, user.id), reviewSummaryForRequest(db, user.id), examsToDo(db, user.id)]);
  const firstName = callName(user.fullName);

  // Nhiệm vụ hôm nay = 3 đề xuất đầu của lộ trình cá nhân (đánh dấu theo hoạt động thật trong ngày)
  const quests = path.missions;
  const doneCount = quests.filter((q) => q.doneToday).length;
  const questPct = quests.length ? Math.round((doneCount / quests.length) * 100) : 0;
  const firstTodo = quests.find((q) => !q.doneToday);
  const cta = firstTodo ? { href: firstTodo.href, label: firstTodo.title } : { href: "/student/stories", label: "Đọc thêm một truyện" };

  const modules = [
    { href: "/student/hsg", Icon: Trophy, tile: "bg-sky-100 text-sky-800", title: "Ôn luyện HSG", desc: `${d.catalog.examSets} đề theo khối và dạng bài`, cta: "Vào phòng thi", ctaCls: "text-sky-800" },
    { href: "/student/speaking", Icon: Mic, tile: "bg-violet-100 text-violet-800", title: "Luyện nói AI", desc: `${d.catalog.speakingTopics.length} chủ đề · phát âm IPA`, cta: "Chọn chủ đề", ctaCls: "text-violet-800" },
    { href: "/student/stories", Icon: BookOpen, tile: "bg-emerald-100 text-emerald-800", title: "Kho truyện", desc: `${d.catalog.storiesPublished} truyện kèm bài tập`, cta: "Đọc truyện", ctaCls: "text-emerald-800" },
    { href: "/student/dictionary", Icon: Languages, tile: "bg-orange-100 text-orange-800", title: "Từ điển IPA", desc: `${d.catalog.dictionaryEntries} mục từ`, cta: d.notebook.due > 0 ? `Ôn ${d.notebook.due} thẻ đến hạn` : `Sổ tay: ${d.notebook.total} từ`, ctaCls: "text-orange-800" },
  ];

  const today = new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
  const allDone = quests.length > 0 && doneCount === quests.length;
  // "Dành cho em": các đề xuất còn lại của lộ trình, không lặp lại việc đã có trong "Hôm nay"
  const questIds = new Set(quests.map((q) => q.id));
  const moreRecs = path.recommendations.filter((r) => !questIds.has(r.id));
  const className = d.classes[0]?.name;

  return (
    <>

      {/* Đầu trang: lời chào + chuỗi ngày học (dữ liệu thật) */}
      <section className="relative overflow-hidden bg-cham text-white" aria-labelledby="hello">
        <svg className="absolute inset-x-0 bottom-0 h-24 w-full sm:h-28" viewBox="0 0 390 100" preserveAspectRatio="none" aria-hidden>
          <path d="M0 62 L70 26 L130 54 L200 12 L270 50 L330 26 L390 44 V100 H0Z" fill="#24406A" />
          <path d="M0 82 L90 54 L170 78 L250 50 L330 78 L390 64 V100 H0Z" fill="#0E6B62" />
          <path d="M0 96 L120 82 L240 94 L390 80 V100 H0Z" fill="#12857A" />
        </svg>
        <div className="relative mx-auto flex max-w-5xl items-start justify-between gap-4 px-4 pb-24 pt-6 sm:px-6 sm:pb-28 sm:pt-8">
          <div className="flex flex-col gap-2">
            <span className="text-sm text-[#D3DCEC] first-letter:uppercase">{today}{className ? ` · ${className}` : user.grade ? ` · Lớp ${user.grade}` : ""}</span>
            <h1 id="hello" className="font-headline text-3xl font-bold leading-tight sm:text-4xl">Chào {firstName}!</h1>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-cham-2 px-3 text-sm font-bold" data-testid="streak">
                <Flame className="h-4 w-4 text-lua" aria-hidden fill="currentColor" />
                {d.streakDays > 0 ? `${d.streakDays} ngày học liên tiếp` : "Học hôm nay để bắt đầu chuỗi ngày"}
              </span>
              <span className="inline-flex min-h-8 items-center rounded-full bg-white/10 px-3 text-sm font-semibold text-[#D3DCEC]"><span data-testid="level-chip">{bandFor(user.level, path.gradeLevel)}</span></span>
            </div>
          </div>
          <Hoi state={allDone ? "celebrate" : "welcome"} size={64} className="shrink-0 sm:h-28 sm:w-28" />
        </div>
      </section>

      <div className="mx-auto flex max-w-5xl flex-col gap-7 px-4 pb-10 sm:px-6">
        {/* Việc tiếp theo */}
        <section className="relative -mt-20 flex flex-col gap-3 rounded-3xl bg-white p-5 shadow-[0_2px_10px_rgb(27_42_74/0.18)] sm:p-6" aria-labelledby="next-h" data-testid="next-card">
          <span className="text-sm font-bold uppercase tracking-wide text-ngoc-dam">{allDone ? "Hôm nay em đã xong hết" : firstTodo ? `Việc tiếp theo · ${KIND_VI[firstTodo.kind] ?? "Học"}` : "Gợi ý cho em"}</span>
          <h2 id="next-h" className="font-headline text-xl font-semibold leading-snug sm:text-2xl">{allDone ? "Tuyệt vời! Giữ nhịp này nhé." : cta.label}</h2>
          {firstTodo?.reason && !allDone && <p className="text-base text-ink-muted">{firstTodo.reason}</p>}
          <div className="flex items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#E6EAE2]" role="progressbar" aria-valuenow={questPct} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ việc hôm nay">
              <div className="h-full rounded-full bg-ngoc" style={{ width: `${Math.max(questPct, 3)}%` }} />
            </div>
            <span className="text-sm font-semibold tabular">{doneCount}/{quests.length} việc hôm nay</span>
          </div>
          <Link href={cta.href} className="mt-1 inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-hoi px-6 text-lg font-extrabold text-cham shadow-[0_5px_0_#A8561A] transition active:translate-y-[3px] active:shadow-[0_2px_0_#A8561A] motion-reduce:transition-none sm:self-start">
            <PlayCircle className="h-6 w-6" aria-hidden /> {allDone ? "Đọc thêm một truyện" : "Tiếp tục học"}
          </Link>
        </section>

        {/* Hôm nay: nhiệm vụ theo lộ trình + bài thầy cô giao */}
        <section className="flex flex-col gap-3" aria-labelledby="missions-h">
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="missions-h" className="font-headline text-2xl font-semibold">Hôm nay</h2>
            <span className="text-sm font-bold tabular">{doneCount}/{quests.length} việc</span>
          </div>
          {quests.length ? (
            <ol className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm" data-testid="missions">
              {quests.map((m) => (
                <li key={m.id} className="border-b border-[#E6EAE2] last:border-b-0">
                  <Link href={m.href} className="flex min-h-16 items-center gap-4 px-4 py-3 hover:bg-nen sm:px-5" data-testid="mission">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${m.doneToday ? "bg-[#DDEFEC] text-ngoc-dam" : "bg-[#FBE4D2] text-[#7A3409]"}`}>
                      {m.doneToday ? <CheckCircle2 className="h-5 w-5" aria-hidden /> : <PlayCircle className="h-5 w-5" aria-hidden />}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className={`text-base font-semibold ${m.doneToday ? "text-ink-muted line-through" : ""}`}>{m.title}</span>
                      <span className="text-sm text-ink-muted">{KIND_VI[m.kind]}</span>
                    </span>
                    <span className={`shrink-0 text-sm font-bold ${m.doneToday ? "text-ngoc-dam" : "text-[#7A3409]"}`}>{m.doneToday ? "✓ Xong" : "Chưa làm"}</span>
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="rounded-3xl bg-white p-5 text-base text-ink-muted">Chưa có nhiệm vụ – em hãy làm bài kiểm tra đầu vào để hệ thống chọn bài phù hợp.</p>
          )}

          {/* v0.13 Smart Review: câu sai đến hạn ôn (số liệu tổng hợp, không tải lịch sử) */}
          <ReviewTodayCard s={review} />

          {/* Bài thầy cô giao */}
          <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-headline text-lg font-semibold"><CalendarClock className="h-5 w-5 text-[#7A3409]" aria-hidden /> Thầy cô giao</h3>
              {d.classes.length > 0 && (
                <span className="flex items-center gap-1 text-sm font-semibold text-ink-muted">
                  <Users className="h-4 w-4" aria-hidden /> {d.classes.map((c) => `${c.name} · ${c.teacherName}`).join(" | ")}
                </span>
              )}
            </div>
            {given.length > 0 && <ul className="flex flex-col gap-2" data-testid="given-list">{given.map((r) => <GivenCard key={r.id} r={r} />)}</ul>}
            {d.assignments.length === 0 ? given.length > 0 ? null : (
              <p className="rounded-2xl bg-nen p-4 text-base text-ink-muted" data-testid="no-assignments">
                {d.classes.length === 0 ? "Em chưa tham gia lớp nào. Nhập mã lớp do thầy cô cung cấp để nhận bài tập." : "Chưa có bài tập nào sắp đến hạn."}
              </p>
            ) : (
              <ul className="flex flex-col gap-2" data-testid="assignment-list">
                {d.assignments.map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-4 rounded-2xl border-l-[6px] border-l-hoi bg-[#FDF5EE] p-4">
                    <div className="min-w-0">
                      <h4 className="font-headline text-base font-semibold">{a.title}</h4>
                      <p className="text-sm font-semibold text-[#7A3409]">Hạn {formatDue(a.dueAt)} · {MODULE_LABEL[a.module]} · {a.className}</p>
                    </div>
                    <Link href={MODULE_HREF[a.module](a.resourceRef)} className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-cham px-4 text-sm font-bold text-white">Làm ngay</Link>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap gap-2">
              <Link href="/student/exams" className="btn-ghost" data-testid="given-link"><CalendarClock className="h-4 w-4" aria-hidden /> Đề của thầy cô</Link>
              {d.classes.length > 0 && <Link href="/student/lessons" className="btn-ghost" data-testid="lessons-link">
                <GraduationCap className="h-4 w-4" aria-hidden /> Tất cả bài học của thầy cô
              </Link>}
            </div>
            <JoinClassForm compact={d.classes.length > 0} />
          </div>
        </section>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-5">
          {/* Kỹ năng */}
          <section className="flex flex-col gap-3 lg:col-span-3" aria-labelledby="skills-h" data-testid="placement-card">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="skills-h" className="font-headline text-2xl font-semibold">Kỹ năng</h2>
              <Link href="/student/placement" className="inline-flex min-h-11 items-center text-sm font-bold text-ngoc-dam underline underline-offset-4">{path.hasProfile ? "Xem chi tiết / làm lại" : "Làm bài kiểm tra đầu vào"}</Link>
            </div>
            <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm sm:p-5">
              {path.skills.length ? (
                <>
                  <SkillProgress skills={path.skills} />
                  <p className="text-xs text-ink-muted">Tính từ câu trả lời thật: bài kiểm tra đầu vào{path.profileAt ? ` (${new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeZone: "Asia/Ho_Chi_Minh" }).format(path.profileAt)})` : ""} cộng bài học và bài tập truyện 30 ngày gần đây.</p>
                </>
              ) : (
                <>
                  <p className="text-base text-ink-muted">Làm bài kiểm tra ngắn (~20 phút) để biết em đang ở mức lớp mấy và mạnh, yếu ở kỹ năng nào: từ vựng, ngữ pháp, đọc, nghe, phát âm, viết câu.</p>
                  <ul className="flex flex-wrap gap-2" aria-label="Các kỹ năng sẽ được đánh giá">
                    {["Từ vựng", "Ngữ pháp", "Đọc", "Nghe", "Phát âm", "Viết câu"].map((k, i) => (
                      <li key={k} className={`rounded-full px-3 py-1 text-sm font-semibold ${["bg-sky-100 text-sky-900", "bg-violet-100 text-violet-900", "bg-emerald-100 text-emerald-900", "bg-orange-100 text-orange-900", "bg-rose-100 text-rose-900", "bg-amber-100 text-amber-900"][i]}`}>{k}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
          {/* Dành cho em */}
          <section className="flex flex-col gap-3 lg:col-span-2" aria-labelledby="path-title">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="path-title" className="font-headline text-2xl font-semibold">Dành cho em</h2>
              <Link href="/student/notebook" className="inline-flex min-h-11 items-center text-sm font-bold text-ngoc-dam underline underline-offset-4">Sổ từ: {d.notebook.total} · {d.notebook.due} đến hạn</Link>
            </div>
            {moreRecs.length ? (
              <RecommendationList recs={moreRecs} />
            ) : quests.length ? (
              <>
                <p className="text-sm text-ink-muted">Lộ trình hiện chỉ có các việc ở mục Hôm nay. Đây là lý do hệ thống chọn chúng cho em:</p>
                <RecommendationList recs={quests} />
              </>
            ) : (
              <p className="rounded-3xl bg-white p-5 text-base text-ink-muted">Chưa có đề xuất.</p>
            )}
          </section>
        </div>

        {/* Khám phá Xứ Lạng */}
        <XuLangAppEntry />

        {/* Lối tắt vào 4 phân hệ */}
        <section className="flex flex-col gap-3" aria-labelledby="modules-title">
          <h2 id="modules-title" className="font-headline text-2xl font-semibold">Lối tắt</h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {modules.map((m) => (
              <Link key={m.href} href={m.href} className="hover-lift flex flex-col items-start gap-3 rounded-3xl bg-white p-4 shadow-sm" data-testid="module-card">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${m.tile}`}><m.Icon className="h-6 w-6" aria-hidden /></span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-headline text-base font-semibold">{m.title}</span>
                  <span className="text-sm text-ink-muted">{m.desc}</span>
                  <span className={`flex items-center gap-1 text-sm font-bold ${m.ctaCls}`}>{m.cta} <ArrowRight className="h-4 w-4" aria-hidden /></span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Gợi ý cài ứng dụng: đặt cuối trang. Gợi ý chỉ hiện sau khi trình duyệt chạy JS, nếu đặt ở đầu sẽ đẩy cả trang xuống (giật bố cục, chậm LCP). */}
        <InstallHint />
        <p className="flex items-center gap-2 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-3 text-sm text-on-warning-container">
          <Award className="h-4 w-4 shrink-0" aria-hidden />
          Chuỗi ngày học tính từ hoạt động học thật. Điểm XP, huy hiệu và thử thách đang ở mức thiết kế (chờ phê duyệt phạm vi) nên chưa được tính.
        </p>
      </div>
    </>
  );
}
