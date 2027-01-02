import type { Metadata } from "next";
import { requireRole } from "@/server/auth/current";
import { getDb } from "@/server/db/client";
import { startSession } from "@/server/services/review.service";
import { ReviewSession } from "@/components/review/ReviewSession";
import { BackLink } from "@/components/ui/BackLink";
import { filtersFromParams } from "@/lib/review-validation";

export const metadata: Metadata = { title: "Phiên ôn tập – Smart Review" };

/** Phiên ôn: máy chủ chọn câu theo thứ tự ưu tiên, gửi câu hỏi KHÔNG kèm đáp án. */
export default async function ReviewSessionPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireRole(["STUDENT"], "/student/review/session");
  const sp = await searchParams;
  const nRaw = Array.isArray(sp.n) ? sp.n[0] : sp.n;
  const size = nRaw === "all" ? "all" : [5, 10, 20].includes(Number(nRaw)) ? Number(nRaw) : 10;
  // q: "Tự làm lại" một câu từ Kho câu sai (chỉ khi câu đang cần ôn)
  const qRaw = Array.isArray(sp.q) ? sp.q[0] : sp.q;
  const only = qRaw && /^[0-9a-f-]{36}$/i.test(qRaw) ? qRaw : undefined;
  // tu=hanh-trinh: mở từ chặng 2 – chỉ gồm câu chưa được tính
  const fromJourney = sp.tu === "hanh-trinh";
  const { questions } = await startSession(getDb(), user.id, only ? "all" : size, filtersFromParams(sp), new Date(), only, fromJourney);
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6 sm:px-6">
      {only ? <BackLink href="/student/hsg/mistakes" label="Kho câu làm sai" /> : fromJourney ? <BackLink href="/student/journey" label="Hành trình" /> : <BackLink href="/student/review" label="Smart Review" />}
      <h1 className="font-headline text-2xl font-bold">Phiên ôn tập</h1>
      <ReviewSession initial={questions} backHref="/student/review" fromJourney={fromJourney} />
    </div>
  );
}
