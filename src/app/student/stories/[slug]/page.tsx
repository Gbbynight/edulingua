import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { getStoryBySlug } from "@/server/services/story.service";
import { assessorStatus } from "@/server/ai/pronunciation";
import { ApiError } from "@/server/http";
import { StoryReader } from "@/components/stories/StoryReader";
import { StoryExercises } from "@/components/stories/StoryExercises";

export const metadata: Metadata = { title: "Đọc truyện" };

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await requireRole(["STUDENT"], `/student/stories/${slug}`);
  const story = await getStoryBySlug(getDb(), user, slug).catch((e) => {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  });
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-6 sm:px-6">
      <Link href="/student/stories" className="flex items-center gap-1 self-start text-sm font-bold text-aurora-teal hover:underline"><ArrowLeft className="h-4 w-4" aria-hidden /> Kho truyện</Link>
      <header className="flex flex-col gap-1">
        <p className="text-xs font-bold uppercase tracking-wide text-aurora-teal">Level {story.readingLevel} • {story.cefrRange}</p>
        <h1 className="font-headline text-3xl font-extrabold" lang="en" data-testid="story-title">{story.title}</h1>
        <p className="font-semibold text-ink-muted">{story.titleVi}</p>
      </header>
      <StoryReader slug={story.slug} body={story.body!} hasAudio={story.hasAudio} initialRead={story.sentencesRead} ai={assessorStatus()} />
      {story.source && <p className="text-xs text-ink-muted">Nguồn: {story.source}</p>}
      <StoryExercises slug={story.slug} />
    </div>
  );
}
