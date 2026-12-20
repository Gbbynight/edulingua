import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Circle, Flame, PlayCircle, Trophy, CalendarClock, Users, Lock, Award, GraduationCap } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { latestProfile } from "@/server/services/placement.service";
import { SkillProfile } from "@/components/placement/SkillProfile";
import { getStudentDashboard } from "@/server/services/student.service";
import { Illustration } from "@/components/ui/Illustration";
import { JoinClassForm } from "@/components/student/JoinClassForm";
import { callName, formatDue } from "@/lib/learning";
import { InstallHint } from "@/components/pwa/InstallGuide";

export const metadata: Metadata = { title: "Hành trình học tập" };

const MODULE_LABEL: Record<string, string> = {
  LESSONS: "Bài học",
  HSG: "Ôn luyện HSG",
  SPEAKING: "Luyện nói AI",
  STORIES: "Kho truyện",
  DICTIONARY: "Từ điển IPA",
};

const MODULE_HREF: Record<string, (ref: string | null) => string> = {
  LESSONS: (ref) => (ref ? `/student/lessons/${ref}` : "/student/lessons"),
  HSG: () => "/student/hsg",
  SPEAKING: (ref) => (ref ? `/student/speaking/${ref}` : "/student/speaking"),
  STORIES: () => "/student/stories",
  DICTIONARY: () => "/student/dictionary",
};


function bandFor(level: string | null) {
  if (!level) return "CHƯA XẾP TRÌNH ĐỘ";
  return level === "B1" || level === "B2" ? `TRÌNH ĐỘ ${level} • HƯỚNG HSG` : `TRÌNH ĐỘ ${level} • CHUẨN GDPT`;
}

export default async function StudentHome() {
  const user = await requireRole(["STUDENT"], "/student");
  const db = getDb();
  const [d, profile] = await Promise.all([getStudentDashboard(db, user.id), latestProfile(db, user.id)]);
  const firstName = callName(user.fullName);

  const quests = [
    { key: "dictionary.lookup", label: "Tra cứu ít nhất 1 từ trong Từ điển IPA", href: "/student/dictionary" },
    { key: "notebook.save", label: "Lưu 1 từ mới vào Sổ tay từ vựng", href: "/student/dictionary" },
    { key: "speaking.topic_view", label: "Xem từ vựng 1 chủ đề Luyện nói", href: "/student/speaking" },
  ].map((q) => ({ ...q, done: d.todayKinds.includes(q.key) }));
  const doneCount = quests.filter((q) => q.done).length;
  const questPct = Math.round((doneCount / quests.length) * 100);

  const nextAssignment = d.assignments[0];
  const startTopic = d.catalog.speakingTopics[0];
  const cta = nextAssignment
    ? { href: MODULE_HREF[nextAssignment.module](nextAssignment.resourceRef), label: `Làm bài được giao: ${nextAssignment.title}` }
    : startTopic
      ? { href: `/student/speaking/${startTopic.slug}`, label: `Bắt đầu: ${startTopic.titleEn}` }
      : { href: "/student/dictionary", label: "Bắt đầu với Từ điển IPA" };

  const pathStages = [
    ...d.catalog.speakingTopics.map((t, i) => ({
      key: t.slug,
      title: `Chặng ${i + 1}: ${t.titleEn.replace(" & ", " & ")}`,
      href: `/student/speaking/${t.slug}`,
      state: t.activityCount > 0 ? ("started" as const) : ("ready" as const),
      note: t.activityCount > 0 ? `Đã mở ${t.activityCount} lần • bài luyện nói mở ở Giai đoạn 4` : "Sẵn sàng xem từ vựng",
    })),
    {
      key: "hsg",
      title: `Chặng ${d.catalog.speakingTopics.length + 1}: Đề HSG`,
      href: "/student/hsg",
      state: d.catalog.examsTaken > 0 ? ("started" as const) : d.catalog.examSetsOpen > 0 ? ("ready" as const) : ("locked" as const),
      note: d.catalog.examsTaken > 0 ? `Đã nộp ${d.catalog.examsTaken} bài • ${d.catalog.examSetsOpen} đề mở` : d.catalog.examSetsOpen > 0 ? `${d.catalog.examSetsOpen} đề thử nghiệm đã mở` : "Mở khi bộ đề được xuất bản",
    },
  ];

  const modules = [
    { href: "/student/hsg", img: "module-hsg", badge: `${d.catalog.examSets} bộ đề HSG`, badgeCls: "bg-blue-700", title: "Ôn luyện Tiếng Anh & HSG", desc: "Thi thử 4 kỹ năng & giải thích đáp án", cta: "Vào phòng thi", ctaCls: "text-aurora-blue" },
    { href: "/student/speaking", img: "module-speaking", badge: "Quy trình 5 bước", badgeCls: "bg-violet-700", title: "Luyện nói AI theo chủ đề", desc: `${d.catalog.speakingTopics.length} chủ đề • Phân tích phát âm IPA`, cta: "Chọn chủ đề", ctaCls: "text-aurora-violet" },
    { href: "/student/stories", img: "module-stories", badge: `${d.catalog.stories} truyện + bài tập`, badgeCls: "bg-teal-700", title: "Kho đọc truyện Phiêu lưu", desc: "Nghe đa tốc độ & Read Aloud", cta: "Khám phá truyện", ctaCls: "text-aurora-teal" },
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
              {doneCount === quests.length
                ? "Bạn đã hoàn thành mọi nhiệm vụ hôm nay. Tuyệt vời!"
                : <>Hôm nay bạn đã hoàn thành <strong className="text-accent-amber">{doneCount}/{quests.length} nhiệm vụ</strong>. Tiếp tục để giữ chuỗi ngày học nhé!</>}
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
        {/* Learning path */}
        <section className="card p-5 sm:p-6" aria-labelledby="path-title">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="path-title" className="font-headline text-lg font-extrabold">Lộ trình chinh phục — Lớp {user.grade ?? "?"}</h2>
              <p className="mt-0.5 text-xs text-ink-muted">Chọn một chặng để bắt đầu. Tiến độ được tính từ hoạt động học thật của bạn.</p>
            </div>
            <Link href="/student/notebook" className="chip bg-teal-50 font-mono text-xs text-aurora-teal">
              Sổ tay: {d.notebook.total} từ • {d.notebook.due} đến hạn
            </Link>
          </div>
          <ol className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {pathStages.map((s, i) => {
              const styles =
                s.state === "started"
                  ? "bg-blue-50 border-2 border-aurora-blue"
                  : s.state === "ready"
                    ? "bg-emerald-50/60 border border-emerald-200"
                    : "bg-slate-50 border border-slate-200";
              return (
                <li key={s.key}>
                  <Link href={s.href} className={`flex h-full flex-col gap-2 rounded-2xl p-4 transition hover:shadow-md ${styles}`}>
                    <div className="flex items-center justify-between">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold ${s.state === "locked" ? "bg-amber-100 text-amber-800" : s.state === "started" ? "bg-aurora-blue text-white" : "bg-accent-green text-white"}`}>
                        {s.state === "locked" ? <Trophy className="h-4 w-4" aria-hidden /> : i + 1}
                      </span>
                      {s.state === "started" && <span className="rounded-full bg-aurora-blue px-2 py-0.5 text-[10px] font-bold uppercase text-white">Đang học</span>}
                      {s.state === "locked" && <Lock className="h-4 w-4 text-slate-500" aria-label="Chưa mở" />}
                    </div>
                    <h3 className={`font-headline text-sm font-bold ${s.state === "started" ? "text-aurora-blue" : "text-ink"}`}>{s.title}</h3>
                    <span className="text-xs font-medium text-ink-muted">{s.note}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Kiểm tra đầu vào & hồ sơ năng lực (GĐ1) */}
        <section className="card flex flex-col gap-3 p-5" aria-labelledby="placement-h" data-testid="placement-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="placement-h" className="font-headline text-lg font-extrabold">Năng lực của em theo từng kỹ năng</h2>
            <Link href="/student/placement" className="btn-ghost">{profile ? "Xem chi tiết / làm lại" : "Làm bài kiểm tra đầu vào"}</Link>
          </div>
          {profile?.profile ? (
            <SkillProfile profile={profile.profile} compact />
          ) : (
            <p className="text-sm text-ink-muted">Làm bài kiểm tra ngắn (~20 phút) để biết em mạnh, yếu ở kỹ năng nào: từ vựng, ngữ pháp, đọc, nghe, phát âm, viết câu.</p>
          )}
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
          <div className="card flex flex-col gap-4 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-lg font-extrabold">Nhiệm vụ hôm nay</h2>
              <span className="rounded-full bg-orange-50 px-3 py-1 font-mono text-xs font-bold text-accent-orange tabular">
                {doneCount}/{quests.length} hoàn thành
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {quests.map((q) => (
                <li key={q.key}>
                  <Link href={q.href} className={`flex items-center gap-3 rounded-2xl border p-3.5 ${q.done ? "border-emerald-200 bg-emerald-50/70" : "border-slate-200 bg-slate-50 hover:bg-slate-100"}`}>
                    {q.done ? <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-green" aria-label="Đã xong" /> : <Circle className="h-5 w-5 shrink-0 text-aurora-violet" aria-label="Chưa xong" />}
                    <span className={`text-sm font-bold ${q.done ? "line-through opacity-75" : ""}`}>{q.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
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
