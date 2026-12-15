import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mic, BookMarked } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getSpeakingTopic } from "@/server/services/content.service";
import { recordActivity } from "@/server/services/activity.service";
import { ModuleHero } from "@/components/student/ModuleHero";
import { SpeakButton } from "@/components/student/SpeakButton";
import { ContentStatus, PhaseNotice } from "@/components/ui/Status";
import { BAND_LABEL, SPEAKING_STEPS, defaultBand } from "@/lib/speaking";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = await getSpeakingTopic(getDb(), (await params).slug);
  return { title: t ? `${t.titleEn} – Luyện nói` : "Không tìm thấy chủ đề" };
}

export default async function TopicPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ band?: string }> }) {
  const { slug } = await params;
  const user = await requireRole(["STUDENT"], `/student/speaking/${slug}`);
  const db = getDb();
  const topic = await getSpeakingTopic(db, slug);
  if (!topic) notFound();
  await recordActivity(db, user.id, "SPEAKING", "speaking.topic_view", { resourceRef: topic.slug });

  const sp = await searchParams;
  const band = topic.levels.find((l) => l.band === sp.band)?.band ?? defaultBand(user.level);
  const level = topic.levels.find((l) => l.band === band) ?? topic.levels[0];

  return (
    <>
      <ModuleHero theme="speaking" eyebrow={`Chủ đề luyện nói • ${topic.titleVi}`} title={topic.titleEn} subtitle={topic.descriptionVi} Icon={Mic} assetKey={topic.imageKey ?? "module-speaking"}>
        <div className="flex flex-wrap items-center gap-2">
          <ContentStatus status={topic.status} />
        </div>
      </ModuleHero>
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6">
        <Link href="/student/speaking" className="flex items-center gap-1 self-start text-sm font-bold text-aurora-violet hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Tất cả chủ đề
        </Link>

        <nav aria-label="Chọn cấp độ" className="flex flex-wrap gap-2">
          {topic.levels.map((l) => (
            <Link key={l.band} href={`?band=${l.band}`} aria-current={l.band === band ? "true" : undefined}
              className={`rounded-full border px-4 py-1.5 text-xs font-bold ${l.band === band ? "border-aurora-violet bg-aurora-violet text-white" : "border-slate-200 bg-white text-ink-muted hover:bg-slate-50"}`}>
              {BAND_LABEL[l.band]?.label}{!l.inMvp && " (mở rộng)"}
            </Link>
          ))}
        </nav>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section className="card flex flex-col gap-4 p-5 sm:p-6 lg:col-span-2" aria-labelledby="step1">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-aurora-violet font-mono text-sm font-bold text-white">1</span>
              <div>
                <h2 id="step1" className="font-headline text-lg font-extrabold">Bước 1 – Từ vựng &amp; cụm từ trọng tâm</h2>
                <p className="text-xs text-ink-muted">{level.focusVi}</p>
              </div>
            </div>
            {!level.inMvp && (
              <p className="rounded-xl bg-purple-50 p-3 text-xs text-purple-900">Cấp độ C1–C2 thuộc giai đoạn mở rộng, không bắt buộc trong MVP – nội dung để tham khảo.</p>
            )}
            <ul className="divide-y divide-slate-100" data-testid="vocab-list">
              {level.vocabulary.map((v) => (
                <li key={v.term} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-headline text-base font-bold">{v.term}</p>
                    <p className="text-sm">
                      <span className="ipa text-aurora-violet">{v.ipa}</span>
                      <span className="mx-2 text-slate-300">•</span>
                      <span className="text-ink-muted">{v.meaningVi}</span>
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    <SpeakButton text={v.term} />
                    <SpeakButton text={v.term} rate={0.7} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="flex items-start gap-2 text-[11px] text-ink-muted">
              <BookMarked className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              Phiên âm &amp; nghĩa đang chờ giáo viên rà soát chuyên môn. Nút nghe dùng giọng đọc máy của trình duyệt; bài nói mẫu do người bản xứ thể hiện sẽ bổ sung ở Giai đoạn 4.
            </p>
          </section>

          <aside className="flex flex-col gap-4">
            <div className="card p-5">
              <h2 className="font-headline text-base font-extrabold">Các bước tiếp theo</h2>
              <ol className="mt-3 flex flex-col gap-2">
                {SPEAKING_STEPS.slice(1).map((s) => (
                  <li key={s.n} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white font-mono text-xs font-bold text-ink-muted">{s.n}</span>
                    <span className="text-xs font-semibold">{s.title}</span>
                  </li>
                ))}
              </ol>
            </div>
            <PhaseNotice>
              Bước 2–5 (câu hỏi &amp; dàn ý, ghi âm, Speech-to-Text, chấm phát âm IPA và nhận xét AI) sẽ được mở sau khi hoàn tất thử nghiệm công nghệ chấm phát âm (PoC). Hệ thống sẽ không hiển thị điểm khi AI chưa được cấu hình.
            </PhaseNotice>
          </aside>
        </div>
      </div>
    </>
  );
}
