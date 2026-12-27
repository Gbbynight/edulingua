import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getStoryForReader } from "@/server/services/story.service";
import { assessorStatus } from "@/server/ai/pronunciation";
import { ApiError } from "@/server/http";
import { StoryReader } from "@/components/stories/StoryReader";
import { StoryExercises } from "@/components/stories/StoryExercises";
import { Illustration } from "@/components/ui/Illustration";
import { isDiscoverStory } from "@/server/services/discover.service";

export const metadata: Metadata = { title: "Đọc truyện" };

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await requireRole(["STUDENT"], `/student/stories/${slug}`);
  const story = await getStoryForReader(getDb(), user, slug).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  });
  const discover = await isDiscoverStory(getDb(), story.id);
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-6 sm:px-6">
      {discover ? (
        <Link href={`/student/discover-lang-son/${story.slug}`} className="flex items-center gap-1 self-start text-sm font-bold text-emerald-800 hover:underline" data-testid="back-discover"><ArrowLeft className="h-4 w-4" aria-hidden /> Chặng khám phá Xứ Lạng (hướng dẫn viên, nguồn tham khảo)</Link>
      ) : (
        <Link href="/student/stories" className="flex min-h-11 items-center gap-1 self-start text-sm font-bold text-aurora-teal hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Kho truyện</Link>
      )}
      <header className="relative overflow-hidden rounded-3xl bg-slate-900 text-white shadow-sm" id="story-top">
        {/* v0.12.1: ảnh bìa (~10–50 KB) tải ngay cùng trang thay vì sau sự kiện "load" – ảnh là phần lớn nhất của đầu trang,
            hiện muộn làm LCP 2,8–3,2 giây (đo). Ưu tiên thấp để không tranh băng thông với CSS và chữ truyện trên mạng 3G. */}
        {story.imageKey && <Illustration assetKey={story.imageKey} className="absolute inset-0 h-full w-full object-cover opacity-60" eager />}
        <div className="relative flex min-h-44 flex-col justify-end gap-1 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-transparent p-5 sm:min-h-56 sm:p-7">
          <p className="self-start rounded-full bg-white/90 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-teal-800">Level {story.readingLevel} • {story.cefrRange}</p>
          <h1 className="font-headline text-3xl font-extrabold drop-shadow sm:text-4xl" lang="en" data-testid="story-title">{story.title}</h1>
          <p className="font-semibold text-white/90">{story.titleVi}</p>
          {story.summaryVi && <p className="max-w-2xl text-sm text-white/80">{story.summaryVi}</p>}
        </div>
      </header>
      <StoryReader slug={story.slug} userId={user.id} body={story.body!} hasAudio={story.hasAudio} initialRead={story.sentencesRead} initialListened={story.sentencesListened} ai={assessorStatus()}
        sync={story.sync} translations={story.translations} audioVersion={story.audioVersion} contentVersion={story.contentVersion} />
      {story.source && <p className="text-xs text-ink-muted">Nguồn: {story.source}</p>}
      <div id="exercises" className="scroll-mt-20"><StoryExercises slug={story.slug} imageKey={story.imageKey} /></div>
    </div>
  );
}
