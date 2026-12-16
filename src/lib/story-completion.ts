/**
 * TIÊU CHÍ HOÀN THÀNH TRUYỆN – nguồn duy nhất (v0.8.7), dùng chung cho:
 * trang học sinh (Kho truyện, trang đọc), API (/api/v1/stories, /progress), báo cáo giáo viên, Excel, nhật ký hoạt động.
 *
 * Hoàn thành = đã tiếp nhận nội dung VÀ (truyện có bài tập → đã nộp ít nhất 1 lần; chưa có bài tập → không yêu cầu).
 * Đã tiếp nhận nội dung = nghe hết đọc mẫu, HOẶC xem hết mọi câu VÀ thời gian đọc thực tế ≥ mức tối thiểu theo số từ.
 * “Xem” (câu hiển thị ≥ 2,5 giây) một mình KHÔNG phải bằng chứng đã đọc.
 */

/** Tốc độ đọc nhanh nhất được coi là hợp lý (từ/phút). */
export const MAX_READING_WPM = 250;
export const minReadingSeconds = (words: number) => Math.ceil((Math.max(0, words) / MAX_READING_WPM) * 60);

export type CompletionInput = {
  totalSentences: number;
  viewed: number;
  listened: number;
  secondsSpent: number;
  wordCount: number;
  hasExercises: boolean;
  attempts: number;
};

export type Completion = {
  completed: boolean;
  contentDone: boolean;
  viewedAll: boolean;
  listenedAll: boolean;
  exercisesDone: boolean;
  minReadingSeconds: number;
  /** Xem hết nhưng chưa đủ thời gian đọc tối thiểu (và chưa nghe hết). */
  viewedTooFast: boolean;
  /** Việc còn thiếu để hoàn thành – câu tiếng Việt cho học sinh/giáo viên. */
  missing: string[];
};

export function storyCompletion(i: CompletionInput): Completion {
  const total = i.totalSentences;
  const viewedAll = total > 0 && i.viewed >= total;
  const listenedAll = total > 0 && i.listened >= total;
  const minSeconds = minReadingSeconds(i.wordCount);
  const contentDone = listenedAll || (viewedAll && i.secondsSpent >= minSeconds);
  const exercisesDone = i.attempts > 0;
  const completed = contentDone && (!i.hasExercises || exercisesDone);
  const missing: string[] = [];
  if (!contentDone) {
    if (!viewedAll && !listenedAll) missing.push("Đọc hoặc nghe hết truyện");
    else if (viewedAll && i.secondsSpent < minSeconds) missing.push(`Đọc kỹ thêm (thời gian đọc tối thiểu khoảng ${Math.ceil(minSeconds / 60)} phút) hoặc nghe hết đọc mẫu`);
  }
  if (i.hasExercises && !exercisesDone) missing.push("Làm và nộp bài tập");
  return {
    completed,
    contentDone,
    viewedAll,
    listenedAll,
    exercisesDone,
    minReadingSeconds: minSeconds,
    viewedTooFast: viewedAll && !listenedAll && i.secondsSpent < minSeconds,
    missing,
  };
}
