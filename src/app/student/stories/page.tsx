import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, Headphones, Gauge, MousePointerClick, Mic2, ListChecks, WifiOff } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listStoriesFor } from "@/server/services/story.service";
import { ModuleHero } from "@/components/student/ModuleHero";
import { Illustration } from "@/components/ui/Illustration";
import { ContentStatus, PhaseNotice } from "@/components/ui/Status";
import { DiscoverEntry } from "@/components/discover/DiscoverEntry";
import { discoverSummary } from "@/server/services/discover.service";

export const metadata: Metadata = { title: "Kho đọc truyện Phiêu lưu" };

const LEVELS: Record<number, { label: string; desc: string; cls: string }> = {
  1: { label: "Level 1", desc: "GDPT Standard • Lớp 6–7", cls: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  2: { label: "Level 2", desc: "GDPT Nâng cao • Lớp 8–9", cls: "bg-sky-50 text-sky-800 border-sky-200" },
  3: { label: "Level 3", desc: "Bồi dưỡng HSG & Chuyên Anh", cls: "bg-purple-50 text-purple-800 border-purple-200" },
};

export default async function StoriesHub({ searchParams }: { searchParams: Promise<{ level?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/stories");
  const lv = Number((await searchParams).level);
  const [all, discover] = await Promise.all([listStoriesFor(getDb(), user), discoverSummary(getDb(), user)]);
  const stories = LEVELS[lv] ? all.filter((s) => s.readingLevel === lv) : all;
  const published = all.filter((s) => s.status === "PUBLISHED").length;

  return (
    <>
      <ModuleHero
        theme="stories"
        eyebrow="Story Adventure • Phân hệ 3"
        title="Kho đọc truyện Phiêu lưu – Thư viện song ngữ"
        subtitle="Đọc hiểu, tích lũy từ vựng tự nhiên, luyện nghe đa tốc độ và đọc thành tiếng có AI nhận xét."
        Icon={BookOpen}
        assetKey="module-stories"
        stats={[
          { label: "Truyện", value: all.length },
          { label: "Đã xuất bản", value: published },
        ]}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6">
        <DiscoverEntry published={discover.published} explored={discover.explored} />
        <ul className="grid grid-cols-2 gap-2 text-xs font-semibold sm:grid-cols-5">
          {[
            { Icon: Headphones, t: "Nghe đọc, chữ chạy theo" },
            { Icon: Gauge, t: "Tốc độ 0.5x – 1.2x, nghe từng câu" },
            { Icon: MousePointerClick, t: "Chạm tra từ & lưu sổ tay" },
            { Icon: Mic2, t: "Đọc thành tiếng (Read Aloud)" },
            { Icon: ListChecks, t: "Đọc hiểu • Từ vựng • Kể lại" },
          ].map(({ Icon, t }) => (
            <li key={t} className="flex items-center gap-2 rounded-2xl border border-teal-100 bg-teal-50/60 p-3 text-teal-900">
              <Icon className="h-4 w-4 shrink-0" aria-hidden /> {t}
            </li>
          ))}
        </ul>

        <Link href="/student/downloads" className="flex min-h-11 items-center gap-2 self-start rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-aurora-teal" data-testid="go-downloads">
          <WifiOff className="h-4 w-4" aria-hidden /> Học ngoại tuyến: tải truyện về máy
        </Link>

        <nav aria-label="Lọc theo cấp độ đọc" className="flex flex-wrap gap-2">
          <Link href="/student/stories" className={`chip border px-3 py-1 text-xs ${!LEVELS[lv] ? "border-aurora-teal bg-aurora-teal text-white" : "border-slate-200 bg-white text-ink-muted"}`}>Tất cả</Link>
          {Object.entries(LEVELS).map(([k, v]) => (
            <Link key={k} href={`/student/stories?level=${k}`} className={`chip border px-3 py-1 text-xs ${lv === Number(k) ? "border-aurora-teal bg-aurora-teal text-white" : "border-slate-200 bg-white text-ink-muted"}`}>
              {v.label} • {v.desc}
            </Link>
          ))}
        </nav>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {stories.map((s) => (
            <article key={s.id} className="card flex flex-col overflow-hidden" data-testid="story-card">
              <div className="relative">
                <Illustration assetKey={s.imageKey ?? "module-stories"} className="h-44 w-full object-cover" />
                <span className={`chip absolute left-3 top-3 border ${LEVELS[s.readingLevel]?.cls}`}>{LEVELS[s.readingLevel]?.label} • {s.cefrRange}</span>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-4">
                <h2 className="font-headline text-base font-extrabold">{s.title}</h2>
                <p className="text-xs font-semibold text-aurora-teal">{s.titleVi}</p>
                <p className="text-xs text-ink-muted">{s.summaryVi}</p>
                <p className="font-mono text-[11px] text-ink-muted">{s.targetWords} từ{s.hasAudio ? " • có audio mẫu" : ""}</p>
                {s.progress && (
                  <div className="flex flex-col gap-1" data-testid="story-progress" data-completed={s.progress.completed ? "true" : "false"}>
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-ink-muted">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-aurora-teal" style={{ width: `${s.progress.total ? Math.round((Math.max(s.progress.read, s.progress.listened) / s.progress.total) * 100) : 0}%` }} /></div>
                      {s.progress.completed ? <span className="text-success">Hoàn thành ✓</span> : `Đã xem ${s.progress.read}/${s.progress.total} câu`}
                    </div>
                    {/* Cùng tiêu chí với giáo viên: nói rõ còn thiếu gì */}
                    {!s.progress.completed && s.progress.missing.length > 0 && (
                      <p className="text-[11px] text-ink-muted" data-testid="story-missing">Còn: {s.progress.missing.join(" • ")}</p>
                    )}
                  </div>
                )}
                <div className="mt-auto pt-1">
                  {s.canRead ? (
                    <Link href={`/student/stories/${s.slug}`} className="btn-primary w-full justify-center py-2 text-xs" data-testid="read-story">
                      <BookOpen className="h-4 w-4" aria-hidden /> {s.progress ? "Đọc tiếp" : "Đọc truyện"}
                    </Link>
                  ) : (
                    <ContentStatus status={s.status} />
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <PhaseNotice>
          Có: đọc truyện với chữ chạy theo lời đọc, chỉnh tốc độ, chạm tra từ & lưu sổ tay, ghi âm từng câu/từng từ và theo dõi tiến độ.
          Mỗi truyện có câu hỏi đọc hiểu, bài tập từ vựng và phần kể lại (giáo viên nhận xét). Chấm phát âm từng âm cần dịch vụ chấm phát âm thật (đang chờ nhà trường cấu hình).
        </PhaseNotice>
      </div>
    </>
  );
}
