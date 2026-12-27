import { sql } from "drizzle-orm";
import { mistakeEntries } from "../db/schema";

/**
 * v0.13 – cập nhật khi một câu bị làm SAI lại (bài thi, kiểm tra đầu vào, luyện thêm): dùng chung để mọi nơi ghi câu sai
 * theo cùng một quy tắc. Lịch Smart Review về mốc 0, ôn được ngay; câu đã ghi nhớ/đang có lịch thì tính một lần quên;
 * câu cũ đã khắc phục (chưa vào lịch) được kích hoạt Smart Review. synced_wrong_count theo kịp wrong_count.
 * Các biểu thức tham chiếu giá trị CŨ của dòng (ON CONFLICT DO UPDATE).
 */
export function mistakeReactivation(now: Date) {
  return {
    wrongCount: sql`${mistakeEntries.wrongCount} + 1`,
    syncedWrongCount: sql`${mistakeEntries.wrongCount} + 1`,
    lapseCount: sql`${mistakeEntries.lapseCount} + case when ${mistakeEntries.reviewStage} > 0 or ${mistakeEntries.masteredAt} is not null then 1 else 0 end`,
    resolved: false,
    updatedAt: now,
    reviewStage: 0,
    nextReviewAt: now,
    masteredAt: null,
    correctStreak: 0,
    reviewEnrolledAt: sql`coalesce(${mistakeEntries.reviewEnrolledAt}, ${now.toISOString()}::timestamptz)`,
  };
}

/** Giá trị cho câu sai MỚI (chưa có trong kho). */
export function newMistakeSchedule(now: Date) {
  return { wrongCount: 1, syncedWrongCount: 1, nextReviewAt: now, reviewEnrolledAt: now, updatedAt: now };
}
