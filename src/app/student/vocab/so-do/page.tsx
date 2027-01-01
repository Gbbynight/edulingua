import Link from "next/link";
import type { Metadata } from "next";
import { CalendarClock, Check, ChevronRight } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { dueMaps, mapProgress, VOCAB_MAPS } from "@/server/services/vocab-maps.service";
import { localDate } from "@/lib/learning";
import { VOCAB_REVIEW_DAYS } from "@/lib/vocab-topics";
import { BackLink } from "@/components/ui/BackLink";
import { dueText } from "@/components/vocab-topics/due";

export const metadata: Metadata = { title: "Mind map từ vựng" };

const PARTS = [
  { key: "de", title: "Dễ", has: (c?: string) => c === "A1" },
  { key: "vua", title: "Vừa", has: (c?: string) => c === "A2" },
  { key: "kho", title: "Khó hơn", has: (c?: string) => c !== "A1" && c !== "A2" },
] as const;

export default async function VocabMapsPage() {
  const user = await requireRole(["STUDENT"], "/student/vocab/so-do");
  const progress = await mapProgress(getDb(), user.id);
  const today = localDate();
  const due = dueMaps(progress, today);
  const learned = VOCAB_MAPS.filter((m) => progress[m.slug]).length;
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
      <header className="flex flex-col gap-2">
        <BackLink href="/student/vocab" label="Từ vựng" />
        <h1 className="font-headline text-2xl font-extrabold sm:text-3xl">Mind map từ vựng</h1>
        <p className="text-ink-muted">Mỗi sơ đồ là một họ từ: biết từ ở giữa, em đoán được các từ quanh nó. Xem sơ đồ, điền lại, đặt vào câu, rồi ôn khi web nhắc sau {VOCAB_REVIEW_DAYS.join(", ")} ngày. Mỗi ngày em chỉ nên học một sơ đồ mới.</p>
        <p className="font-semibold text-ngoc-dam">Đã học {learned}/{VOCAB_MAPS.length} sơ đồ</p>
      </header>
      {due.length > 0 && (
        <section aria-labelledby="can-on" className="flex flex-col gap-3" data-testid="map-due">
          <h2 id="can-on" className="flex items-center gap-2 font-headline text-xl font-bold"><CalendarClock className="h-5 w-5 text-accent-orange" aria-hidden /> Hôm nay cần ôn</h2>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {due.map((m) => (
              <li key={m.slug}>
                <Link href={`/student/vocab/so-do/${m.slug}?on=1`} prefetch={false} className="flex min-h-14 items-center gap-3 rounded-2xl bg-cham px-4 py-3 text-white hover:bg-cham-2">
                  <span className="min-w-0 flex-1"><span lang="en" className="font-headline font-semibold">{m.hub.word}</span><span className="block text-sm text-[#D3DCEC]">{m.hub.meaning}, {m.words.length} từ cùng họ</span></span>
                  <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      {PARTS.map((p) => {
        const maps = VOCAB_MAPS.filter((m) => p.has(m.hub.cefr));
        return (
          <section key={p.key} aria-labelledby={`phan-${p.key}`} className="flex flex-col gap-3">
            <h2 id={`phan-${p.key}`} className="font-headline text-xl font-bold">{p.title} <span className="text-base font-semibold text-ink-muted">({maps.length} sơ đồ)</span></h2>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {maps.map((m) => {
                const s = progress[m.slug];
                return (
                  <li key={m.slug}>
                    <Link href={`/student/vocab/so-do/${m.slug}`} prefetch={false} className="flex h-full min-h-20 flex-col rounded-2xl border border-ke bg-white p-3 hover:border-ngoc" data-testid="map-link">
                      <span className="flex items-center justify-between gap-1"><span lang="en" className="font-headline text-lg font-semibold">{m.hub.word}</span>{s && <Check className="h-5 w-5 shrink-0 text-success" aria-label="Đã học" />}</span>
                      <span className="text-sm text-ink-muted">{m.hub.meaning}</span>
                      <span className="mt-auto pt-1 text-sm font-semibold text-ngoc-dam">{s ? dueText(s, today) : `${m.words.length} từ cùng họ`}</span>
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
