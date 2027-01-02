import Link from "next/link";
import { Brain, Play } from "lucide-react";
import type { ReviewSummary } from "@/server/services/review.service";
import { estimateMinutes } from "@/lib/smart-review";

const SIZES = [5, 10, 20];

/**
 * Thẻ Smart Review trên trang Hôm nay: chọn số câu là vào ôn ngay. Chỉ nói về lượt ôn hôm nay;
 * số liệu đầy đủ của kho (mới sai, đến hạn, đã ghi nhớ) nằm ở trang Smart Review để em không bị ngợp.
 */
export function ReviewTodayCard({ s }: { s: ReviewSummary }) {
  const main = Math.min(10, s.toReview);
  const others = SIZES.filter((n) => n !== 10 && n < s.toReview);
  return (
    <section className="flex flex-col gap-3 rounded-3xl bg-[#ede4fd] p-5" aria-labelledby="review-today-h" data-testid="review-today">
      <h2 id="review-today-h" className="flex items-center gap-3 font-headline text-xl font-semibold">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#6d28d9] text-white"><Brain className="h-6 w-6" aria-hidden /></span> Smart Review – ôn câu đã sai
      </h2>
      {s.toReview > 0 ? (
        <>
          <p className="text-base" data-testid="review-minutes">Hôm nay ôn <strong>{main} câu</strong>, khoảng {estimateMinutes(main)} phút.</p>
          <div className="mt-auto flex flex-wrap gap-2">
            <Link href="/student/review/session?n=10" className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#5f22c0] px-4 text-base font-bold text-white" data-testid="review-start">
              <Play className="h-4 w-4" fill="currentColor" aria-hidden /> Ôn {main} câu
            </Link>
            {others.map((n) => (
              <Link key={n} href={`/student/review/session?n=${n}`} prefetch={false} className="inline-flex min-h-12 items-center rounded-2xl bg-white px-3.5 text-base font-bold text-[#5f22c0]" aria-label={`Ôn ${n} câu`}>{n} câu</Link>
            ))}
          </div>
        </>
      ) : s.total === 0 && s.paused.count === 0 ? (
        <p className="text-base" data-testid="review-today-empty">
          Em chưa có câu sai nào, tuyệt vời! Làm thử <Link href="/student/hsg" className="font-bold text-[#5f22c0] underline">một đề</Link>; câu chưa đúng sẽ tự vào đây để ôn.
        </p>
      ) : (
        <p className="text-base">{s.paused.count > 0 && s.total === 0 ? "Câu sai đang tạm ẩn vì em làm dở đề. Nộp bài xong sẽ ôn được." : "Hôm nay không có câu đến hạn. Em nghỉ ôn một hôm nhé."}</p>
      )}
      {(s.total > 0 || s.paused.count > 0) && <Link href="/student/review" className="inline-flex min-h-11 items-center self-start text-[15px] font-bold text-[#5f22c0] underline underline-offset-4">Xem kho câu sai</Link>}
    </section>
  );
}
