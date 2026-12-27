import Link from "next/link";
import { Brain, Clock } from "lucide-react";
import type { ReviewSummary } from "@/server/services/review.service";
import { PausedNotice } from "./PausedNotice";

/**
 * v0.13 – Thẻ Smart Review trên trang Hôm nay. Chỉ số liệu thật từ máy chủ; các nhóm không cộng trùng:
 * cần ôn = mới làm sai + đến hạn (quá hạn là một phần của đến hạn).
 */
export function ReviewTodayCard({ s }: { s: ReviewSummary }) {
  const sessionSize = s.toReview <= 5 ? 5 : 10;
  return (
    <section className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm sm:p-5" aria-labelledby="review-today-h" data-testid="review-today">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 id="review-today-h" className="flex items-center gap-2 font-headline text-lg font-semibold"><Brain className="h-5 w-5 text-violet-800" aria-hidden /> Smart Review – ôn câu đã sai</h3>
        <Link href="/student/review" className="inline-flex min-h-11 items-center text-sm font-bold text-ngoc-dam underline underline-offset-4">Xem tất cả</Link>
      </div>
      <PausedNotice paused={s.paused} />
      {s.total === 0 ? (
        s.paused.count > 0 ? null : <p className="rounded-2xl bg-nen p-4 text-base text-ink-muted" data-testid="review-today-empty">
          Em chưa có câu sai nào cần ôn – tuyệt vời! Làm thử một đề trong <Link href="/student/hsg" className="font-bold text-ngoc-dam underline">Ôn luyện HSG</Link>; câu nào chưa đúng sẽ tự vào đây để ôn đúng lúc.
        </p>
      ) : (
        <>
          <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Stat label="Cần ôn hôm nay" value={s.toReview} note={s.overdueCount > 0 ? `trong đó ${s.overdueCount} câu quá hạn` : "mới sai + đến hạn"} testId="review-to-review" tone="bg-orange-50 text-[#7A3409]" />
            <Stat label="Mới làm sai" value={s.newCount} note="đã tính trong “Cần ôn”" testId="review-new" tone="bg-sky-50 text-sky-900" />
            <Stat label="Đang củng cố" value={s.learningCount} note="chưa đến hạn" testId="review-learning" tone="bg-violet-50 text-violet-900" />
            <Stat label="Đã ghi nhớ" value={s.masteredCount} testId="review-mastered" tone="bg-emerald-50 text-emerald-800" />
          </dl>
          {s.toReview > 0 ? (
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/student/review/session?n=${sessionSize}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-cham px-5 text-base font-bold text-white" data-testid="review-start">
                Bắt đầu ôn tập
              </Link>
              <span className="flex items-center gap-1 text-sm font-semibold text-ink-muted" data-testid="review-minutes">
                <Clock className="h-4 w-4" aria-hidden /> {s.toReview} câu cần ôn · khoảng {s.minutes} phút
              </span>
            </div>
          ) : (
            <p className="text-sm text-ink-muted">Hôm nay chưa có câu đến hạn. {s.learningCount > 0 ? `${s.learningCount} câu đang củng cố sẽ quay lại theo lịch.` : ""}</p>
          )}
        </>
      )}
    </section>
  );
}

function Stat({ label, value, note, testId, tone }: { label: string; value: number; note?: string; testId: string; tone: string }) {
  return (
    <div className={`flex flex-col rounded-2xl px-3 py-2 ${tone}`} data-testid={testId}>
      <dt className="text-xs font-bold uppercase tracking-wide">{label}</dt>
      <dd className="font-headline text-2xl font-bold tabular">{value}</dd>
      {note && <dd className="text-xs font-semibold">{note}</dd>}
    </div>
  );
}
