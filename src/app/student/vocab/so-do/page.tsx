import Link from "next/link";
import type { Metadata } from "next";
import { CalendarClock, Check, ChevronRight } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { dueMaps, mapProgress, mapsOf } from "@/server/services/vocab-maps.service";
import { localDate } from "@/lib/learning";
import { MAP_KINDS, MAP_LEVELS, mapKindOf, mapLevel, mapLevelOf, mapListHref, type MapKind, type MapLevel, type VocabMap } from "@/lib/vocab-maps";
import { VOCAB_REVIEW_DAYS } from "@/lib/vocab-topics";
import { BackLink } from "@/components/ui/BackLink";
import { dueText } from "@/components/vocab-topics/due";

export const metadata: Metadata = { title: "Từ vựng bằng mind map" };

/** Họ từ chia theo mức khó, chủ đề và cùng vần chia theo nhóm. */
function sections(maps: VocabMap[]) {
  const title = (m: VocabMap) => m.theme ?? MAP_LEVELS[mapLevel(m)].title;
  return [...new Set(maps.map(title))].map((t) => ({ title: t, maps: maps.filter((m) => title(m) === t) }));
}

export default async function VocabMapsPage({ searchParams }: { searchParams: Promise<{ kieu?: string; muc?: string }> }) {
  const query = await searchParams;
  const kind = mapKindOf(query.kieu);
  const level = mapLevelOf(query.muc);
  const all = mapsOf(kind);
  const user = await requireRole(["STUDENT"], "/student/vocab/so-do");
  const progress = await mapProgress(getDb(), user.id);
  const today = localDate();
  const due = dueMaps(progress, today);
  const learned = all.filter((m) => progress[m.slug]).length;
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-2">
        <BackLink href="/student/practice" label="Luyện" />
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">Từ vựng bằng mind map</h1>
        <p className="text-ink-muted">{MAP_KINDS[kind].intro} Xem sơ đồ, điền lại, đặt vào câu, rồi ôn khi web nhắc sau {VOCAB_REVIEW_DAYS.join(", ")} ngày. Mỗi ngày em chỉ nên học một sơ đồ mới.</p>
        <p className="font-semibold text-ngoc-dam">Đã học {learned}/{all.length} sơ đồ {MAP_KINDS[kind].title.toLowerCase()}</p>
      </header>
      {due.length > 0 && (
        <section aria-labelledby="can-on" className="flex flex-col gap-3" data-testid="map-due">
          <h2 id="can-on" className="flex items-center gap-2 font-headline text-xl font-bold"><CalendarClock className="h-5 w-5 text-accent-orange" aria-hidden /> Hôm nay cần ôn</h2>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {due.map((m) => (
              <li key={m.slug}>
                <Link href={`/student/vocab/so-do/${m.slug}?on=1`} prefetch={false} className="flex min-h-14 items-center gap-3 rounded-2xl bg-cham px-4 py-3 text-white hover:bg-cham-2">
                  <span className="min-w-0 flex-1"><span lang="en" className="font-headline font-semibold">{m.hub.word}</span><span className="block text-sm text-[#D3DCEC]">{m.hub.meaning}, {m.words.length} {MAP_KINDS[m.kind].around}</span></span>
                  <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <nav aria-label="Kiểu sơ đồ" className="grid grid-cols-3 gap-1.5 sm:max-w-xl">
        {(Object.keys(MAP_KINDS) as MapKind[]).map((k) => (
          <Link key={k} href={mapListHref(k, level)} aria-current={k === kind ? "page" : undefined} className={`flex min-h-12 items-center justify-center rounded-2xl border-2 px-1 text-center text-sm font-bold sm:text-base ${k === kind ? "border-cham bg-cham text-white" : "border-slate-300 bg-white hover:border-ngoc"}`}>{MAP_KINDS[k].title} ({mapsOf(k).length})</Link>
        ))}
      </nav>
      <nav aria-label="Lọc theo mức khó" className="-mt-3 grid grid-cols-4 gap-1.5 sm:max-w-xl" data-testid="map-levels">
        {[undefined, ...(Object.keys(MAP_LEVELS) as MapLevel[])].map((l) => (
          <Link key={l ?? "all"} href={mapListHref(kind, l)} aria-current={l === level ? "page" : undefined} className={`flex min-h-11 items-center justify-center rounded-full border-2 px-1 text-center text-sm font-semibold ${l === level ? "border-ngoc-dam bg-ngoc-dam text-white" : "border-slate-300 bg-white hover:border-ngoc"}`}>{l ? `${MAP_LEVELS[l].title} (${all.filter((m) => mapLevel(m) === l).length})` : "Tất cả"}</Link>
        ))}
      </nav>
      {sections(level ? all.filter((m) => mapLevel(m) === level) : all).map(({ title, maps }, n) => {
        return (
          <section key={title} aria-labelledby={`phan-${n}`} className="flex flex-col gap-3">
            <h2 id={`phan-${n}`} className="font-headline text-xl font-bold">{title} <span className="text-base font-semibold text-ink-muted">({maps.length} sơ đồ)</span></h2>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {maps.map((m) => {
                const s = progress[m.slug];
                return (
                  <li key={m.slug}>
                    <Link href={`/student/vocab/so-do/${m.slug}${level ? `?muc=${MAP_LEVELS[level].query}` : ""}`} prefetch={false} className="flex h-full min-h-20 flex-col rounded-2xl border border-ke bg-white p-3 hover:border-ngoc" data-testid="map-link">
                      <span className="flex items-center justify-between gap-1"><span lang="en" className="font-headline text-lg font-semibold">{m.hub.word}</span>{s && <Check className="h-5 w-5 shrink-0 text-success" aria-label="Đã học" />}</span>
                      <span className={`text-sm text-ink-muted ${m.sound ? "ipa" : ""}`}>{m.sound ?? m.hub.meaning}</span>
                      <span className="mt-auto pt-1 text-sm font-semibold text-ngoc-dam">{s ? dueText(s, today) : `${m.words.length} ${MAP_KINDS[kind].around}`}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
