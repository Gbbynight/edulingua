import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Flame, PlayCircle, CalendarClock, Users, Award, GraduationCap } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { MODULE_HREF } from "@/lib/assignment-links";
import { getStudentPath } from "@/server/services/path.service";
import { MissionCards, RecommendationList, SkillProgress } from "@/components/student/PathViews";
import { getStudentDashboard } from "@/server/services/student.service";
import { Illustration } from "@/components/ui/Illustration";
import { JoinClassForm } from "@/components/student/JoinClassForm";
import { callName, formatDue } from "@/lib/learning";
import { InstallHint } from "@/components/pwa/InstallGuide";
import { DiscoverEntry } from "@/components/discover/DiscoverEntry";
import { discoverSummary } from "@/server/services/discover.service";

export const metadata: Metadata = { title: "Hành trình học tập" };

const MODULE_LABEL: Record<string, string> = {
  LESSONS: "Bài học",
  HSG: "Ôn luyện HSG",
  SPEAKING: "Luyện nói AI",
  STORIES: "Kho truyện",
  DICTIONARY: "Từ điển IPA",
};




function bandFor(level: string | null) {
  if (!level) return "CHƯA XẾP TRÌNH ĐỘ";
  return level === "B1" || level === "B2" ? `TRÌNH ĐỘ ${level} • HƯỚNG HSG` : `TRÌNH ĐỘ ${level} • CHUẨN GDPT`;
}

export default async function StudentHome() {
  const user = await requireRole(["STUDENT"], "/student");
  const db = getDb();
  const [d, path, discover] = await Promise.all([getStudentDashboard(db, user.id), getStudentPath(db, user.id), discoverSummary(db, user)]);
  const firstName = callName(user.fullName);

  // Nhiệm vụ hôm nay = 3 đề xuất đầu của lộ trình cá nhân (đánh dấu theo hoạt động thật trong ngày)
  const quests = path.missions;
  const doneCount = quests.filter((q) => q.doneToday).length;
  const questPct = quests.length ? Math.round((doneCount / quests.length) * 100) : 0;
  const firstTodo = quests.find((q) => !q.doneToday);
  const cta = firstTodo ? { href: firstTodo.href, label: firstTodo.title } : { href: "/student/stories", label: "Đọc thêm một truyện" };

  const modules = [
    { href: "/student/hsg", img: "module-hsg", badge: `${d.catalog.examSets} bộ đề HSG`, badgeCls: "bg-blue-700", title: "Ôn luyện Tiếng Anh & HSG", desc: "Thi thử 4 kỹ năng & giải thích đáp án", cta: "Vào phòng thi", ctaCls: "text-aurora-blue" },
    { href: "/student/speaking", img: "module-speaking", badge: "Quy trình 5 bước", badgeCls: "bg-violet-700", title: "Luyện nói AI theo chủ đề", desc: `${d.catalog.speakingTopics.length} chủ đề • Phân tích phát âm IPA`, cta: "Chọn chủ đề", ctaCls: "text-aurora-violet" },
    { href: "/student/stories", img: "module-stories", badge: `${d.catalog.storiesPublished} truyện + bài tập`, badgeCls: "bg-teal-700", title: "Kho đọc truyện Phiêu lưu", desc: "Nghe đa tốc độ & Read Aloud", cta: "Khám phá truyện", ctaCls: "text-aurora-teal" },
    { href: "/student/dictionary", img: "module-dictionary", badge: `${d.catalog.dictionaryEntries} từ vựng`, badgeCls: "bg-orange-700", title: "Từ điển & Gia sư IPA", desc: "Tra từ, nghe phát âm, lưu sổ tay", cta: d.notebook.due > 0 ? `Ôn ${d.notebook.due} thẻ đến hạn` : `Sổ tay: ${d.notebook.total} từ`, ctaCls: "text-accent-orange" },
  ];

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6"><InstallHint /></div>
      {/* Aurora hero */}
      <section className="aurora text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-8">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-teal-300/30 bg-teal-400/20 px-3 py-1 font-mono text-xs font-bold text-teal-200">
                LỚP {user.grade ?? "?"} • {bandFor(user.level)}
              </span>
              <span className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 font-mono text-xs font-bold text-amber-300 sm:hidden">
                <Flame className="h-3.5 w-3.5" aria-hidden fill="currentColor" /> {d.streakDays} ngày
              </span>
            </div>
            <h1 className="text-balance font-headline text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
              Chào {firstName}! Hành trình chinh phục Tiếng Anh &amp; Đấu trường HSG
            </h1>
            <p className="max-w-xl text-sm text-slate-200 lg:text-base">
              {quests.length > 0 && doneCount === quests.length
                ? "Em đã hoàn thành cả 3 nhiệm vụ hôm nay. Tuyệt vời – giữ nhịp này nhé!"
                : <>Hôm nay em đã xong <strong className="text-accent-amber">{doneCount}/{quests.length} nhiệm vụ</strong> trong lộ trình riêng của em. Mỗi ngày một chút là tiến bộ!</>}
            </p>
            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href={cta.href} className="btn-quest">
                <PlayCircle className="h-5 w-5" aria-hidden />
                <span className="line-clamp-1">{cta.label}</span>
              </Link>
              <div className="flex min-w-[200px] flex-col gap-1">
                <div className="flex justify-between font-mono text-xs font-bold text-teal-200 tabular">
                  <span>Mục tiêu hôm nay</span>
                  <span>{questPct}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15" role="progressbar" aria-valuenow={questPct} aria-valuemin={0} aria-valuemax={100} aria-label="Tiến độ mục tiêu hôm nay">
                  <div className="h-full rounded-full bg-gradient-to-r from-teal-300 to-accent-amber" style={{ width: `${Math.max(questPct, 2)}%` }} />
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Illustration assetKey="hero-explorers" priority className="h-40 w-full rounded-3xl object-cover shadow-2xl ring-2 ring-white/20 sm:h-56 lg:h-64" />
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:py-7">
        {/* Khám phá Xứ Lạng (v0.11.0) – lối vào nổi bật */}
        <DiscoverEntry published={discover.published} explored={discover.explored} />

        {/* Nhiệm vụ hôm nay (lộ trình cá nhân v0.10.1) */}
        <section className="card flex flex-col gap-4 p-5 sm:p-6" aria-labelledby="missions-h">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 id="missions-h" className="font-headline text-lg font-extrabold">Nhiệm vụ hôm nay</h2>
              <p className="text-xs text-ink-muted">Chọn theo điểm mạnh, điểm yếu thật của em. Bấm vào để học; làm xong sẽ được đánh dấu.</p>
            </div>
            <span className="rounded-full bg-orange-50 px-3 py-1 font-mono text-xs font-bold text-accent-orange tabular">{doneCount}/{quests.length} hoàn thành</span>
          </div>
          {quests.length ? <MissionCards missions={quests} /> : <p className="text-sm text-ink-muted">Chưa có nhiệm vụ – em hãy làm bài kiểm tra đầu vào để hệ thống chọn bài phù hợp.</p>}
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Tiến độ từng kỹ năng */}
          <div className="card flex flex-col gap-3 p-5 lg:col-span-3" aria-labelledby="skills-h" data-testid="placement-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="skills-h" className="font-headline text-lg font-extrabold">Tiến độ từng kỹ năng</h2>
              <Link href="/student/placement" className="btn-ghost">{path.hasProfile ? "Xem chi tiết / làm lại" : "Làm bài kiểm tra đầu vào"}</Link>
            </div>
            {path.skills.length ? (
              <>
                <SkillProgress skills={path.skills} />
                <p className="text-[11px] text-ink-muted">Tính từ câu trả lời thật: bài kiểm tra đầu vào{path.profileAt ? ` (${new Intl.DateTimeFormat("vi-VN", { dateStyle: "short", timeZone: "Asia/Ho_Chi_Minh" }).format(path.profileAt)})` : ""} cộng bài học và bài tập truyện 30 ngày gần đây.</p>
              </>
            ) : (
              <p className="text-sm text-ink-muted">Làm bài kiểm tra ngắn (~20 phút) để biết em mạnh, yếu ở kỹ năng nào: từ vựng, ngữ pháp, đọc, nghe, phát âm, viết câu.</p>
            )}
          </div>
          {/* Lộ trình của em */}
          <div className="card flex flex-col gap-3 p-5 lg:col-span-2" aria-labelledby="path-title">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="path-title" className="font-headline text-lg font-extrabold">Lộ trình của em</h2>
              <Link href="/student/notebook" className="chip bg-teal-50 font-mono text-xs text-aurora-teal">Sổ từ: {d.notebook.total} • {d.notebook.due} đến hạn</Link>
            </div>
            {path.recommendations.length ? <RecommendationList recs={path.recommendations} /> : <p className="text-sm text-ink-muted">Chưa có đề xuất.</p>}
          </div>
        </section>

        {/* 4 modules */}
        <section className="flex flex-col gap-4" aria-labelledby="modules-title">
          <div className="flex items-center justify-between">
            <h2 id="modules-title" className="font-headline text-xl font-extrabold">4 Phân hệ Học tập Tương tác</h2>
            <span className="hidden text-xs font-semibold text-ink-muted sm:inline">Mỗi phân hệ một trải nghiệm riêng</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {modules.map((m) => (
              <Link key={m.href} href={m.href} className="hover-lift card flex overflow-hidden sm:flex-col" data-testid="module-card">
                <div className="relative shrink-0 p-2.5 sm:p-0">
                  <Illustration assetKey={m.img} className="h-20 w-20 rounded-xl object-cover sm:h-44 sm:w-full sm:rounded-none" />
                  <span className={`absolute left-3 top-3 hidden rounded-full px-2.5 py-1 text-[11px] font-bold text-white shadow sm:inline ${m.badgeCls}`}>{m.badge}</span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 py-3 pr-3 sm:gap-3 sm:p-4">
                  <div>
                    <h3 className="font-headline text-base font-extrabold">{m.title}</h3>
                    <p className="mt-1 text-xs text-ink-muted">{m.desc}</p>
                    <span className={`mt-1 inline-block font-mono text-[11px] font-bold sm:hidden ${m.ctaCls}`}>{m.badge}</span>
                  </div>
                  <span className={`flex items-center gap-1 text-xs font-bold ${m.ctaCls}`}>
                    {m.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Quests + teacher assignments */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="card flex flex-col gap-3 p-5 sm:p-6">
            <h2 className="font-headline text-lg font-extrabold">Chuỗi ngày học</h2>
            <p className="flex items-center gap-2 text-sm"><Flame className="h-5 w-5 text-accent-orange" aria-hidden fill="currentColor" /> Em đã học <b className="tabular">{d.streakDays}</b> ngày liên tiếp (tính từ hoạt động học thật).</p>
            <p className="flex items-center gap-2 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-3 text-xs text-on-warning-container">
              <Award className="h-4 w-4 shrink-0" aria-hidden />
              Điểm XP, huy hiệu và thử thách đang ở mức thiết kế (chờ phê duyệt phạm vi) nên chưa được tính.
            </p>
          </div>

          <div className="card flex flex-col gap-4 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-headline text-lg font-extrabold">Bài tập Giáo viên giao</h2>
              {d.classes.length > 0 && (
                <span className="flex items-center gap-1 text-xs font-bold text-aurora-blue">
                  <Users className="h-4 w-4" aria-hidden />
                  {d.classes.map((c) => `${c.name} • ${c.teacherName}`).join(" | ")}
                </span>
              )}
            </div>
            {d.assignments.length === 0 ? (
              <p className="rounded-2xl bg-slate-50 p-4 text-sm text-ink-muted" data-testid="no-assignments">
                {d.classes.length === 0 ? "Bạn chưa tham gia lớp nào. Nhập mã lớp do giáo viên cung cấp để nhận bài tập." : "Chưa có bài tập nào sắp đến hạn."}
              </p>
            ) : (
              <ul className="flex flex-col gap-3" data-testid="assignment-list">
                {d.assignments.map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
                    <div className="min-w-0">
                      <span className="flex items-center gap-1 text-[11px] font-bold uppercase text-rose-700">
                        <CalendarClock className="h-3.5 w-3.5" aria-hidden /> Hạn nộp: {formatDue(a.dueAt)}
                      </span>
                      <h3 className="mt-0.5 font-headline text-sm font-bold">{a.title}</h3>
                      <p className="text-xs text-ink-muted">{MODULE_LABEL[a.module]} • {a.className}</p>
                    </div>
                    <Link href={MODULE_HREF[a.module](a.resourceRef)} className="shrink-0 rounded-xl bg-aurora-blue px-4 py-2 text-xs font-bold text-white">
                      Làm ngay
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {d.classes.length > 0 && (
              <Link href="/student/lessons" className="btn-ghost self-start" data-testid="lessons-link">
                <GraduationCap className="h-4 w-4" aria-hidden /> Tất cả bài học của thầy cô
              </Link>
            )}
            <JoinClassForm compact={d.classes.length > 0} />
          </div>
        </section>
      </div>
    </>
  );
}
