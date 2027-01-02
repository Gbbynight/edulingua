/**
 * Bộ sưu tập huy hiệu – quy tắc thuần, tính từ kết quả học thật, có kiểm thử đơn vị.
 * Huy hiệu đã nhận được ghi lại (badge.service), nên số liệu về sau có đổi thì vẫn không mất.
 */
import { addDays, computeStreak } from "./learning";
import { JOURNEY_SKILLS, REVIEW_GOAL } from "./journey";

export const STEADY_DAYS = 7;
export const PERSIST_DAYS = 30;

/** Chuỗi ngày học liền nhau dài nhất từ trước tới nay. */
export function longestStreak(days: Iterable<string>): number {
  const set = new Set(days);
  let best = 0;
  for (const d of set) {
    if (set.has(addDays(d, -1))) continue; // chỉ đếm từ ngày đầu chuỗi
    let n = 1;
    while (set.has(addDays(d, n))) n += 1;
    best = Math.max(best, n);
  }
  return best;
}

/** Hôm nay đã làm bài mà chưa từng đủ 7 ngày liền: còn mấy ngày nữa thì nhận huy hiệu Đều đặn. */
export function daysToSteady(days: string[], today: string): number | null {
  return days.includes(today) && longestStreak(days) < STEADY_DAYS ? STEADY_DAYS - computeStreak(days, today) : null;
}

export type BadgeId = "TRY" | "STEADY" | "PERSIST" | "ACCURATE" | "EXPLORE" | "SUMMIT";
export type Badge = { id: BadgeId; name: string; rule: string; value: number; goal: number; unit: string; earned: boolean };
export type BadgeInput = {
  examsSubmitted: number;
  /** Chuỗi ngày đang có và chuỗi dài nhất từng đạt. */
  streakDays: number;
  longestStreak: number;
  /** Tổng số ngày có học. */
  studyDays: number;
  /** Số câu sai khác nhau đã ôn đúng. */
  reviewed: number;
  skillsPractised: number;
  stagesDone: number;
  /** Huy hiệu đã nhận từ trước. */
  kept: string[];
};

export function buildBadges(i: BadgeInput): Badge[] {
  const badge = (id: BadgeId, name: string, rule: string, unit: string, goal: number, value: number, reached = value >= goal): Badge => {
    const earned = reached || i.kept.includes(id);
    return { id, name, rule, unit, goal, value: earned ? goal : Math.min(value, goal - 1), earned };
  };
  return [
    badge("TRY", "Thử sức", "Nộp đề thi thử đầu tiên", "đề", 1, i.examsSubmitted),
    badge("STEADY", "Đều đặn", `Học ${STEADY_DAYS} ngày liên tiếp`, "ngày", STEADY_DAYS, i.streakDays, i.longestStreak >= STEADY_DAYS),
    badge("PERSIST", "Kiên trì", `Học đủ ${PERSIST_DAYS} ngày, không cần liền nhau`, "ngày", PERSIST_DAYS, i.studyDays),
    badge("ACCURATE", "Chính xác", `Ôn đúng ${REVIEW_GOAL} câu từng làm sai`, "câu", REVIEW_GOAL, i.reviewed),
    badge("EXPLORE", "Khám phá", `Luyện đủ ${JOURNEY_SKILLS.length} kĩ năng`, "kĩ năng", JOURNEY_SKILLS.length, i.skillsPractised),
    badge("SUMMIT", "Đỉnh Mẫu Sơn", "Xong cả bốn chặng", "chặng", 4, i.stagesDone),
  ];
}
