import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { vocabTests, vocabTopic } from "@/server/services/vocab-topics.service";
import { BackLink } from "@/components/ui/BackLink";
import { VocabTest } from "@/components/vocab-topics/VocabTest";

export const metadata: Metadata = { title: "Kiểm tra từ vựng" };

export default async function VocabTestPage({ params }: { params: Promise<{ grade: string; slug: string }> }) {
  const { grade: g, slug } = await params;
  const user = await requireRole(["STUDENT"], `/student/vocab/${encodeURIComponent(g)}/${encodeURIComponent(slug)}/kiem-tra`);
  const topic = vocabTopic(Number(g), slug);
  if (!topic) notFound();
  const best = (await vocabTests(getDb(), user.id, Number(g)))[slug] ?? null;
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-1">
        <BackLink href={`/student/vocab/${g}/${slug}`} label={topic.titleVi} />
        <h1 className="font-headline text-2xl font-extrabold">Kiểm tra: {topic.titleVi}</h1>
      </header>
      <VocabTest grade={Number(g)} topic={topic} best={best} />
    </div>
  );
}
