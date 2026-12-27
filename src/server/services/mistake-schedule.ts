import { sql } from "drizzle-orm";
import { mistakeEntries } from "../db/schema";
import { ASSIST_WINDOW_MS } from "@/lib/smart-review";

/**
 * v0.13 – cập nhật khi một câu bị làm SAI lại (bài thi, kiểm tra đầu vào, luyện thêm): dùng chung để mọi nơi ghi câu sai
 * theo cùng một quy tắc. Lịch Smart Review về mốc 0, ôn được ngay (lần sai này đã tính trong wrong_count – không cộng thêm lapse_count,
 * vì lapse_count chỉ đếm lần sai TRONG Smart Review; giao diện hiển thị wrong_count + lapse_count);
 * câu cũ đã khắc phục (chưa vào lịch) được kích hoạt Smart Review. synced_wrong_count theo kịp wrong_count.
 * Các biểu thức tham chiếu giá trị CŨ của dòng (ON CONFLICT DO UPDATE).
 */
export function mistakeReactivation(now: Date, opts: { assisted?: boolean } = {}) {
  return {
    ...(opts.assisted ? { assistedUntil: sql`greatest(coalesce(${mistakeEntries.assistedUntil}, ${assistUntil(now)}::timestamptz), ${assistUntil(now)}::timestamptz)` } : {}),
    wrongCount: sql`${mistakeEntries.wrongCount} + 1`,
    syncedWrongCount: sql`${mistakeEntries.wrongCount} + 1`,
    resolved: false,
    updatedAt: now,
    reviewStage: 0,
    nextReviewAt: now,
    masteredAt: null,
    correctStreak: 0,
    reviewEnrolledAt: sql`coalesce(${mistakeEntries.reviewEnrolledAt}, ${now.toISOString()}::timestamptz)`,
  };
}

/** Giá trị cho câu sai MỚI (chưa có trong kho). assisted: học sinh vừa thấy lời giải (luyện thêm) → 12 giờ là lượt có hỗ trợ. */
export function newMistakeSchedule(now: Date, opts: { assisted?: boolean } = {}) {
  return { wrongCount: 1, syncedWrongCount: 1, nextReviewAt: now, reviewEnrolledAt: now, updatedAt: now, ...(opts.assisted ? { assistedUntil: new Date(now.getTime() + ASSIST_WINDOW_MS) } : {}) };
}

const assistUntil = (now: Date) => new Date(now.getTime() + ASSIST_WINDOW_MS).toISOString();
