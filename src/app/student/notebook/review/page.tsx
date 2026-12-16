import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Layers } from "lucide-react";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { listReviewCards } from "@/server/services/dictionary.service";
import { FlashcardReview } from "@/components/student/FlashcardReview";

export const metadata: Metadata = { title: "Ôn tập Flashcard" };

export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ all?: string }> }) {
  const user = await requireRole(["STUDENT"], "/student/notebook/review");
  const early = (await searchParams).all === "1";
  const cards = await listReviewCards(getDb(), user.id, early);
  return (
    <div className="mx-auto flex max-w-xl flex-col gap-5 px-4 py-6 sm:px-6">
      <Link href="/student/notebook" className="flex items-center gap-1 self-start text-sm font-bold text-accent-orange hover:underline">
        <ArrowLeft className="h-4 w-4" aria-hidden /> Sổ tay từ vựng
      </Link>
      <h1 className="flex items-center gap-2 font-headline text-2xl font-extrabold">
        <Layers className="h-7 w-7 text-accent-orange" aria-hidden /> {early ? "Ôn sớm toàn bộ sổ tay" : "Ôn thẻ đến hạn"}
      </h1>
      {cards.length === 0 ? (
        <div className="card flex flex-col gap-3 p-6 text-sm text-ink-muted">
          <p>Không có thẻ nào {early ? "trong sổ tay" : "đến hạn ôn hôm nay"}.</p>
          {!early && <Link href="/student/notebook/review?all=1" className="btn-ghost self-start">Ôn sớm tất cả từ đã lưu</Link>}
        </div>
      ) : (
        <FlashcardReview userId={user.id} cards={cards.map((c) => ({ entryId: c.entryId, headword: c.headword, partOfSpeech: c.partOfSpeech, ipaUk: c.ipaUk, ipaUs: c.ipaUs, meaningVi: c.meaningVi }))} />
      )}
    </div>
  );
}
