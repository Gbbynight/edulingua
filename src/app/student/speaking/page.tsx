import Link from "next/link";
import type { Metadata } from "next";
import { Mic, ArrowRight, Search } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listSpeakingTopics } from "@/server/services/content.service";
import { resourceActivityCounts } from "@/server/services/activity.service";
import { ModuleHero } from "@/components/student/ModuleHero";
import { Illustration } from "@/components/ui/Illustration";
import { ContentStatus } from "@/components/ui/Status";
import { BAND_LABEL, SPEAKING_STEPS } from "@/lib/speaking";

export const metadata: Metadata = { title: "Luyện nói AI theo chủ đề" };

export default async function SpeakingHub({ searchParams }: { searchParams: Promise<{ band?: string; q?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/speaking");
  const sp = await searchParams;
  const db = getDb();
  const [topics, counts] = await Promise.all([listSpeakingTopics(db), resourceActivityCounts(db, user.id, "SPEAKING")]);
  const band = sp.band && BAND_LABEL[sp.band] ? sp.band : null;
  const q = (sp.q ?? "").trim().toLowerCase();
  const shown = topics.filter(
    (t) => (!band || t.levels.some((l) => l.band === band)) && (!q || `${t.titleEn} ${t.titleVi} ${t.descriptionVi}`.toLowerCase().includes(q)),
  );

  return (
    <>
      <ModuleHero
        theme="speaking"
        eyebrow="AI Speaking Studio • Phân hệ 2"
        title="Luyện nói AI theo chủ đề – Quy trình 5 bước"
        subtitle="Chuẩn bị từ vựng, dàn ý, luyện nói theo mẫu rồi nói độc lập; AI phân tích phát âm, ngữ pháp và gợi ý nâng cấp."
        Icon={Mic}
        assetKey="module-speaking"
        stats={[
          { label: "Chủ đề", value: topics.length },
          { label: "Đã mở", value: Object.keys(counts).length },
        ]}
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6">
        <ol className="grid grid-cols-1 gap-2 sm:grid-cols-5" aria-label="Quy trình 5 bước">
          {SPEAKING_STEPS.map((s) => (
            <li key={s.n} className={`flex items-center gap-3 rounded-2xl border p-3 sm:flex-col sm:items-start ${s.ready ? "border-violet-200 bg-violet-50" : "border-slate-200 bg-white"}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${s.ready ? "bg-aurora-violet text-white" : "bg-slate-100 text-ink-muted"}`}>{s.n}</span>
              <div>
                <p className="text-sm font-bold leading-snug">{s.title}</p>
                <p className="text-[11px] text-ink-muted">{s.ready ? s.en : `${s.en} • Giai đoạn 4`}</p>
              </div>
            </li>
          ))}
        </ol>

        <form className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" role="search">
          <div className="flex flex-wrap gap-2" aria-label="Lọc theo cấp độ">
            <Link href="/student/speaking" className={`chip border px-3 py-1 text-xs ${!band ? "border-aurora-violet bg-aurora-violet text-white" : "border-slate-200 bg-white text-ink-muted"}`}>Tất cả</Link>
            {Object.entries(BAND_LABEL).map(([k, v]) => (
              <Link key={k} href={`/student/speaking?band=${k}`} className={`chip border px-3 py-1 text-xs ${band === k ? "border-aurora-violet bg-aurora-violet text-white" : "border-slate-200 bg-white text-ink-muted"}`}>
                {v.label}
              </Link>
            ))}
          </div>
          <label className="relative sm:w-72">
            <span className="sr-only">Tìm chủ đề</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
            <input name="q" defaultValue={sp.q} placeholder="Tìm chủ đề…" className="field pl-9" />
            {band && <input type="hidden" name="band" value={band} />}
          </label>
        </form>

        {shown.length === 0 ? (
          <p className="card p-6 text-sm text-ink-muted">Không có chủ đề phù hợp bộ lọc.</p>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((t) => {
              const opened = counts[t.slug] ?? 0;
              return (
                <Link key={t.id} href={`/student/speaking/${t.slug}`} className="hover-lift card flex flex-col overflow-hidden" data-testid="topic-card">
                  <Illustration assetKey={t.imageKey ?? "module-speaking"} className="h-40 w-full object-cover" />
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex flex-wrap gap-1.5">
                      {t.levels.map((l) => (
                        <span key={l.band} className={`chip border ${BAND_LABEL[l.band]?.cls}`}>
                          {BAND_LABEL[l.band]?.label}
                          {!l.inMvp && " • mở rộng"}
                        </span>
                      ))}
                    </div>
                    <div>
                      <h2 className="font-headline text-lg font-extrabold">{t.titleEn}</h2>
                      <p className="text-sm font-semibold text-aurora-violet">{t.titleVi}</p>
                      <p className="mt-1.5 text-xs text-ink-muted">{t.descriptionVi}</p>
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-2">
                      <ContentStatus status={t.status} />
                      <span className="text-[11px] font-bold text-ink-muted">{opened > 0 ? "Đã mở" : "Chưa luyện"}</span>
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-aurora-violet">
                      Vào chủ đề <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
