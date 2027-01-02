import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Backpack, BookOpen, CalendarClock, Check, GraduationCap, Languages, ListChecks, Mic, PlayCircle, Trophy } from "lucide-react";
import { Fox } from "@/components/brand/Fox";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { MODULE_HREF } from "@/lib/assignment-links";
import { activityDays } from "@/server/services/activity.service";
import { getBadges, studyDays } from "@/server/services/badge.service";
import { getJourneyData } from "@/server/services/journey.service";
import { getStudentPath } from "@/server/services/path.service";
import { RecommendationList, SkillProgress } from "@/components/student/PathViews";
import { JourneyStrip, WeekCard } from "@/components/student/TodayCards";
import { getStudentDashboard } from "@/server/services/student.service";
import { JoinClassForm } from "@/components/student/JoinClassForm";
import type { GradeLevel } from "@/lib/placement";
import type { Recommendation } from "@/lib/path";
import { daysToSteady } from "@/lib/badges";
import { buildJourney, initialGrade } from "@/lib/journey";
import { callName, formatDue, localDate, weekDays } from "@/lib/learning";
import { InstallHint } from "@/components/pwa/InstallGuide";
import { XuLangAppEntry } from "@/components/discover/DiscoverEntry";
import { reviewSummaryForRequest } from "@/server/services/review.service";
import { GivenCard } from "@/components/given-exam/GivenCard";
import { examsToDo } from "@/server/services/teacher-exam-assign.service";
import { ReviewTodayCard } from "@/components/review/ReviewTodayCard";

export const metadata: Metadata = { title: "Hôm nay" };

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

/** Chữ trên nút chính theo loại việc. */
const CTA_VI: Record<string, string> = { PLACEMENT: "Bắt đầu kiểm tra", MISTAKES: "Ôn ngay", ASSIGNMENT: "Làm bài", STORY: "Đọc truyện", REVIEW_WORDS: "Ôn từ" };

async function JourneyNow({ userId, grade }: { userId: string; grade: number | null }) {
  const data = await getJourneyData(getDb(), userId);
  const journey = buildJourney({ ...data, grade: initialGrade(undefined, userId, grade) });
  const badges = await getBadges(getDb(), userId, data, journey);
  return <JourneyStrip journey={journey} badges={badges.filter((b) => b.earned).length} />;
}

/** Trang Hôm nay: một việc chính, ba thẻ trong ngày, bài thầy cô giao, bốn chặng, lối tắt. Mọi số lấy từ kết quả học thật. */
export default async function StudentHome() {
  const user = await requireRole(["STUDENT"], "/student");
  const db = getDb();
  const [d, path, review, days, given, worked] = await Promise.all([getStudentDashboard(db, user.id), getStudentPath(db, user.id), reviewSummaryForRequest(db, user.id), activityDays(db, user.id), examsToDo(db, user.id), studyDays(db, user.id)]);
  const toSteady = daysToSteady(worked, localDate());

  // Việc hôm nay = 3 đề xuất đầu của lộ trình (đánh dấu theo hoạt động thật trong ngày); ôn câu sai chia lượt 10 câu cho vừa sức
  const batch = Math.min(10, review.toReview);
  const quests = path.missions.map((m): Recommendation => (m.kind === "MISTAKES" && batch > 0 ? { ...m, title: `Ôn ${batch} câu sai`, href: "/student/review/session?n=10", reason: "Làm lại câu mình từng sai là cách nhớ nhanh nhất." } : m.kind === "PLACEMENT" ? { ...m, title: "Làm bài kiểm tra đầu vào", reason: "Khoảng 20 phút. Làm xong, em biết mình nên luyện gì trước." } : m));
  const doneCount = quests.filter((q) => q.doneToday).length;
  const todo = quests.find((q) => !q.doneToday);
  const allDone = quests.length > 0 && !todo;
  const questIds = new Set(quests.map((q) => q.id));
  const moreRecs = path.recommendations.filter((r) => !questIds.has(r.id));

  const modules = [
    { href: "/student/hsg", Icon: Trophy, card: "bg-[#d9effc]", coin: "bg-[#0369a1]", ink: "text-[#035c8c]", title: "Ôn luyện HSG", desc: `${d.catalog.examSets} đề theo khối và dạng bài` },
    { href: "/student/speaking", Icon: Mic, card: "bg-[#fbe3fb]", coin: "bg-[#a21caf]", ink: "text-[#8d1899]", title: "Luyện nói AI", desc: `${d.catalog.speakingTopics.length} chủ đề · phát âm IPA` },
    { href: "/student/stories", Icon: BookOpen, card: "bg-[#d5f5e5]", coin: "bg-[#047857]", ink: "text-[#046a4d]", title: "Kho truyện", desc: `${d.catalog.storiesPublished} truyện kèm bài tập` },
    { href: "/student/dictionary", Icon: Languages, card: "bg-[#ffe8cf]", coin: "bg-[#b4500f]", ink: "text-[#96430c]", title: "Từ điển IPA", desc: `${d.catalog.dictionaryEntries} mục từ` },
  ];
  const today = new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
  const className = d.classes[0]?.name;

  const due = given.length + d.assignments.length > 0;
  const teacher = (
    <section className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm sm:p-5" aria-labelledby="teacher-h">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#1f63b5] text-white"><Backpack className="h-6 w-6" aria-hidden /></span>
        <div className="flex min-w-[200px] flex-1 flex-col">
          <h2 id="teacher-h" className="font-headline text-xl font-semibold">Thầy cô giao</h2>
          <p className="text-[15px] text-ink-muted" data-testid={due ? undefined : "no-assignments"}>
            {due ? "Em có bài cần làm." : d.classes.length ? "Chưa có bài tập nào sắp đến hạn." : "Em chưa tham gia lớp nào. Nhập mã lớp do thầy cô cung cấp để nhận bài tập."}
          </p>
        </div>
        <Link href="/student/exams" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-[#1a589f] underline underline-offset-4" data-testid="given-link">
          <CalendarClock className="h-5 w-5" aria-hidden /> Đề của thầy cô
        </Link>
        {d.classes.length > 0 && (
          <Link href="/student/lessons" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-bold text-[#1a589f] underline underline-offset-4" data-testid="lessons-link">
            <GraduationCap className="h-5 w-5" aria-hidden /> Tất cả bài học của thầy cô
          </Link>
        )}
      </div>
      {given.length > 0 && <ul className="flex flex-col gap-2" data-testid="given-list">{given.map((r) => <GivenCard key={r.id} r={r} />)}</ul>}
      {d.assignments.length > 0 && (
        <ul className="grid gap-2 lg:grid-cols-2" data-testid="assignment-list">
          {d.assignments.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-4 rounded-2xl bg-[#e0edfc] p-4">
              <div className="min-w-0">
                <h3 className="font-headline text-base font-semibold">{a.title}</h3>
                <p className="text-sm font-semibold text-[#1a589f]">Hạn {formatDue(a.dueAt)} · {MODULE_LABEL[a.module]} · {a.className}</p>
              </div>
              <Link href={MODULE_HREF[a.module](a.resourceRef)} className="inline-flex min-h-11 shrink-0 items-center rounded-2xl bg-[#1f63b5] px-4 text-[15px] font-bold text-white">Làm ngay</Link>
            </li>
          ))}
        </ul>
      )}
      {d.classes.length > 0 && <p className="text-[15px] text-ink-muted">Lớp của em: {d.classes.map((c) => `${c.name} (${c.teacherName})`).join(", ")}</p>}
      {/* Cùng một biểu mẫu trước và sau khi vào lớp, để lời báo "Đã tham gia lớp" không mất khi trang cập nhật */}
      <JoinClassForm compact={d.classes.length > 0} collapsible />
    </section>
  );

  return (
    <>
      {/* Đầu trang: lời chào và việc nên làm ngay trên tranh hai bạn học sinh (ảnh AI do chủ dự án cung cấp) */}
      <section className="relative overflow-hidden bg-[#c8f2fe] text-cham md:bg-gradient-to-b md:from-[#c8f2fe] md:from-[calc(100vw/3)] md:to-nen md:to-[calc(100vw/3)] xl:min-h-[clamp(450px,31vw,560px)] xl:bg-none xl:pb-8" aria-labelledby="hello">
        <div className="relative mx-auto flex max-w-7xl flex-col md:min-h-[calc(100vw/3+150px)] xl:static xl:min-h-0">
          <div className="relative z-10 flex items-center gap-3 px-4 py-4 sm:px-6 md:max-w-[36vw] md:flex-col md:items-start md:pt-8 xl:max-w-[560px] xl:pb-3 xl:pt-7">
            <Fox className="-my-1 h-20 shrink-0 md:hidden" />
            <div className="flex min-w-0 flex-col gap-1">
              <span className="text-[15px] font-bold text-ngoc-dam first-letter:uppercase">{today}{className ? ` · ${className}` : user.grade ? ` · Lớp ${user.grade}` : ""}</span>
              <h1 id="hello" className="text-balance font-headline text-3xl font-bold leading-tight xl:text-[40px]">Chào {callName(user.fullName)}!</h1>
              <span className="text-[15px] font-semibold"><span data-testid="level-chip">{bandFor(user.level, path.gradeLevel)}</span></span>
            </div>
          </div>
          <picture>
            <source media="(min-width: 768px)" srcSet="/images/student/hoc-sinh.webp" />
            <img src="/images/student/hoc-sinh-phone.webp" alt="" fetchPriority="high" className="h-48 w-full object-cover object-[50%_22%] sm:h-60 md:absolute md:right-1/2 md:top-0 md:h-auto md:w-screen md:max-w-none md:translate-x-1/2 xl:right-0 xl:h-full xl:w-[max(100%,1350px)] xl:translate-x-0 xl:object-[100%_40%]" />
          </picture>
          <div className="absolute inset-y-0 left-0 hidden w-[560px] bg-gradient-to-r from-[#c8f2fe] from-55% to-transparent xl:block" aria-hidden />
          <div className="relative z-10 px-4 pb-1 sm:px-6 md:mt-auto xl:mt-0 xl:max-w-[500px]">
            <div className="-mt-8 flex flex-col gap-2 rounded-3xl bg-white p-5 shadow-[0_6px_18px_rgb(20_60_90/0.18)] md:mt-0" data-testid="next-card">
              <span className="text-[15px] font-bold text-ngoc-dam">{allDone ? "Hôm nay em đã xong hết" : todo ? `Việc nên làm trước · ${KIND_VI[todo.kind] ?? "Học"}` : "Gợi ý cho em"}</span>
              <h2 className="font-headline text-2xl font-bold leading-snug">{allDone ? "Tuyệt vời! Giữ nhịp này nhé." : todo?.title ?? "Đọc thêm một truyện"}</h2>
              {todo && <p className="text-base">{todo.reason}</p>}
              <Link href={todo?.href ?? "/student/stories"} className="btn-quest mt-1 w-full text-lg sm:w-auto sm:self-start sm:px-7" data-testid="next-cta">
                <PlayCircle className="h-6 w-6" aria-hidden /> {todo ? CTA_VI[todo.kind] ?? "Học ngay" : "Đọc truyện"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 pb-10 pt-5 sm:px-6 xl:gap-6">
        {/* Có bài sắp đến hạn thì đưa lên trước */}
        {due && teacher}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:gap-5">
          <ReviewTodayCard s={review} />
          <WeekCard streak={d.streakDays} toSteady={toSteady} week={weekDays(days, localDate())} />
          <section className="flex flex-col gap-3 rounded-3xl bg-[#d3f3ea] p-5 md:col-span-2 lg:col-span-1" aria-labelledby="missions-h">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ngoc-dam text-white"><ListChecks className="h-6 w-6" aria-hidden /></span>
              <h2 id="missions-h" className="flex-1 font-headline text-xl font-semibold">Việc hôm nay</h2>
              <span className="text-lg font-bold tabular text-ngoc-dam">{doneCount}/{quests.length} việc</span>
            </div>
            <ol className="flex flex-col gap-2" data-testid="missions">
              {quests.map((m) => (
                <li key={m.id}>
                  <Link href={m.href} className="flex min-h-12 items-center gap-3 rounded-2xl bg-white px-3 py-2" data-testid="mission">
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 ${m.doneToday ? "border-ngoc-dam bg-ngoc-dam text-white" : "border-[#7fb5a8]"}`}>{m.doneToday && <Check className="h-4 w-4" strokeWidth={3} aria-hidden />}</span>
                    <span className="min-w-0 flex-1 text-base font-semibold">{m.title}<span className="sr-only">{m.doneToday ? ", đã xong" : ", chưa làm"}</span></span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-ngoc-dam" aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
            {quests.length === 0 && <p className="text-base">Chưa có việc nào. Em chọn một mục ở phần Khám phá thêm nhé.</p>}
          </section>
        </div>

        {!due && teacher}

        {/* Tải sau nội dung chính: số liệu bốn chặng cần nhiều truy vấn, không để chậm việc nên làm trước */}
        <Suspense fallback={<div className="h-56 rounded-3xl bg-[#a9d9ea]" aria-hidden />}>
          <JourneyNow userId={user.id} grade={user.grade} />
        </Suspense>

        {(path.skills.length > 0 || moreRecs.length > 0) && (
          <div className={`grid gap-5 ${path.skills.length && moreRecs.length ? "lg:grid-cols-5" : ""}`}>
            {path.skills.length > 0 && (
              <section className="flex flex-col gap-3 lg:col-span-3" aria-labelledby="skills-h" data-testid="placement-card">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h2 id="skills-h" className="font-headline text-2xl font-semibold">Kĩ năng của em</h2>
                  {path.hasProfile && <Link href="/student/placement" className="inline-flex min-h-11 items-center text-[15px] font-bold text-ngoc-dam underline underline-offset-4">Xem chi tiết / làm lại</Link>}
                </div>
                <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm sm:p-5">
                  <SkillProgress skills={path.skills} />
                  <p className="text-sm text-ink-muted">Tính từ câu trả lời thật: bài đầu vào{path.profileAt ? ` (${new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeZone: "Asia/Ho_Chi_Minh" }).format(path.profileAt)})` : ""}, bài học và bài tập truyện 30 ngày gần đây.</p>
                </div>
              </section>
            )}
            {moreRecs.length > 0 && (
              <section className="flex flex-col gap-3 lg:col-span-2" aria-labelledby="path-title">
                <h2 id="path-title" className="flex min-h-11 items-center font-headline text-2xl font-semibold">Dành cho em</h2>
                <RecommendationList recs={moreRecs} />
              </section>
            )}
          </div>
        )}

        {/* Lối tắt vào 4 phân hệ */}
        <section className="flex flex-col gap-3" aria-labelledby="modules-title">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <h2 id="modules-title" className="font-headline text-2xl font-semibold">Khám phá thêm</h2>
            <Link href="/student/notebook" className="inline-flex min-h-11 items-center text-[15px] font-bold text-ngoc-dam underline underline-offset-4">Sổ từ: {d.notebook.total} · {d.notebook.due} đến hạn</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {modules.map((m) => (
              <Link key={m.href} href={m.href} className={`hover-lift flex flex-col items-start gap-3 rounded-3xl p-4 sm:p-5 ${m.card}`} data-testid="module-card">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white ${m.coin}`}><m.Icon className="h-6 w-6" aria-hidden /></span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className={`flex items-center gap-1 font-headline text-lg font-semibold leading-tight ${m.ink}`}>{m.title}</span>
                  <span className="text-[15px]">{m.desc}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <XuLangAppEntry />

        {/* Gợi ý cài ứng dụng: đặt cuối trang. Gợi ý chỉ hiện sau khi trình duyệt chạy JS, nếu đặt ở đầu sẽ đẩy cả trang xuống (giật bố cục, chậm LCP). */}
        <InstallHint />
      </div>
    </>
  );
}
