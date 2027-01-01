import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireRole } from "@/server/auth/current";
import { vocabTopic } from "@/server/services/vocab-topics.service";
import { BackLink } from "@/components/ui/BackLink";
import { VocabSession } from "@/components/vocab-topics/VocabSession";

type Props = { params: Promise<{ grade: string; slug: string; group: string }>; searchParams: Promise<{ on?: string }> };

const find = (p: { grade: string; slug: string; group: string }) => {
  const topic = vocabTopic(Number(p.grade), p.slug);
  const group = /^\d+$/.test(p.group) ? topic?.groups[Number(p.group) - 1] : undefined;
  return topic && group ? { topic, group } : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find(await params)?.group.title ?? "Từ vựng theo chủ đề" };
}

export default async function VocabGroupPage({ params, searchParams }: Props) {
  const p = await params;
  await requireRole(["STUDENT"], `/student/vocab/${encodeURIComponent(p.grade)}/${encodeURIComponent(p.slug)}/${encodeURIComponent(p.group)}`);
  const found = find(p);
  if (!found) notFound();
  const { topic, group } = found;
  const n = Number(p.group);
  const next = topic.groups[n] ? { href: `/student/vocab/${p.grade}/${p.slug}/${n + 1}`, title: topic.groups[n].title } : null;
  const review = (await searchParams).on === "1";
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-1">
        <BackLink href={`/student/vocab/${p.grade}/${p.slug}`} label={topic.titleVi} />
        <h1 className="font-headline text-2xl font-extrabold">{group.title}</h1>
      </header>
      <VocabSession key={`${p.slug}/${n}/${review}`} grade={Number(p.grade)} slug={p.slug} group={n} words={group.words} review={review} next={next} />
    </div>
  );
}
