import Link from "next/link";
import type { ReviewSummary } from "@/server/services/review.service";

/** Câu tạm ẩn khỏi Smart Review vì em đang làm dở bộ đề chứa câu đó (tránh lộ đáp án của đề đang mở). */
export function PausedNotice({ paused }: { paused: ReviewSummary["paused"] }) {
  if (paused.count === 0) return null;
  return (
    <p className="rounded-2xl border border-dashed border-amber-300 bg-amber-50/70 p-3 text-sm text-on-warning-container" data-testid="review-paused">
      {paused.count} câu tạm ẩn vì em đang làm dở bộ đề{" "}
      {paused.sets.map((c, i) => (
        <span key={c}>
          {i > 0 ? ", " : ""}
          <Link href={`/student/hsg/${c}`} className="font-bold underline">{c}</Link>
        </span>
      ))}
      . Nộp bài xong, các câu này sẽ quay lại để ôn.
    </p>
  );
}
