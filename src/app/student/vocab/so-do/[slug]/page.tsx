import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireRole } from "@/server/auth/current";
import { mapsOf, vocabMap } from "@/server/services/vocab-maps.service";
import { MAP_KINDS, mapLevelOf, mapListHref } from "@/lib/vocab-maps";
import { BackLink } from "@/components/ui/BackLink";
import { MapSession } from "@/components/vocab-maps/MapSession";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ on?: string; muc?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const map = vocabMap((await params).slug);
  return { title: map ? `Mind map: ${map.hub.word}` : "Từ vựng bằng mind map" };
}

export default async function VocabMapPage({ params, searchParams }: Props) {
  const { slug } = await params;
  await requireRole(["STUDENT"], `/student/vocab/so-do/${encodeURIComponent(slug)}`);
  const map = vocabMap(slug);
  if (!map) notFound();
  const same = mapsOf(map.kind);
  const after = same[same.indexOf(map) + 1];
  const query = await searchParams;
  const review = query.on === "1";
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-1">
        <BackLink href={mapListHref(map.kind, mapLevelOf(query.muc))} label="Từ vựng bằng mind map" />
        <h1 className="font-headline text-2xl font-extrabold">{MAP_KINDS[map.kind].title}: <span lang="en">{map.hub.word}</span>{map.sound && <> <span className="ipa text-xl font-normal">{map.sound}</span></>}</h1>
      </header>
      <MapSession key={`${slug}/${review}`} map={map} review={review} next={after ? { href: `/student/vocab/so-do/${after.slug}`, title: after.hub.word } : null} />
    </div>
  );
}
