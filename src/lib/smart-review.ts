/**
 * v0.13 – Smart Review: thuật toán ôn tập cách quãng (thuần, xác định, có unit test). Không dùng AI.
 *
 * Mốc (stage) = số lần trả lời ĐÚNG ĐÚNG HẠN kể từ lần sai gần nhất:
 *   0  mới làm sai / vừa sai lại → được ôn ngay
 *   1  đúng lần 1 → ôn lại sau 1 ngày
 *   2  đúng lần 2 → sau 3 ngày
 *   3  đúng lần 3 → sau 7 ngày
 *   4  đúng lần 4 → sau 14 ngày
 *   5  đúng lần 5 → sau 30 ngày
 *   6  đúng lần 6 khi đến hạn → ĐÃ GHI NHỚ (không còn lịch ôn)
 *
 * Quy tắc:
 *  - Chỉ tăng mốc khi câu ĐÃ ĐẾN HẠN (thời gian máy chủ ≥ nextReviewAt). Ôn sớm được phép nhưng không tăng mốc.
 *  - Trả lời sai (đến hạn hay chưa, kể cả câu đã ghi nhớ) → về mốc 0, ôn lại ngay, bỏ trạng thái ghi nhớ.
 *    Lịch sử từng lượt vẫn giữ nguyên (bảng review_events), bestStage không giảm.
 *  - Hạn ôn tính theo NGÀY LỊCH giờ Việt Nam (Asia/Ho_Chi_Minh, UTC+7, không đổi giờ mùa hè):
 *    "sau N ngày" = 00:00 (giờ VN) của ngày (hôm nay theo giờ VN + N) – áp dụng cho mốc 3, 7, 14, 30 ngày.
 *    Riêng mốc 1 ngày: muộn hơn giữa 00:00 hôm sau và 20 giờ sau lần đúng (đúng 23:50 → 19:50 hôm sau mới đến hạn).
 */
export const REVIEW_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30] as const; // theo mốc 0..5
export const MASTERED_STAGE = 6;
export const VN_OFFSET_MS = 7 * 3_600_000;

export type ReviewState = {
  stage: number; // 0..6
  nextReviewAt: Date | null; // null khi đã ghi nhớ
  masteredAt: Date | null;
  correctStreak: number; // số lần đúng liên tiếp (tính cả ôn sớm) – chỉ để hiển thị
  reviewCount: number; // tổng số lượt ôn hợp lệ (không tính gửi lặp)
  lapseCount: number; // số lần sai trong Smart Review
  bestStage: number;
};

export type ReviewOutcome = {
  state: ReviewState;
  /** true: lượt này làm tăng mốc (đúng, đúng hạn). false: ôn sớm / đã ghi nhớ / sai. */
  advanced: boolean;
  /** true: lượt đúng nhưng chưa đến hạn – không tăng mốc. */
  early: boolean;
  /** true: lượt đúng, đúng hạn nhưng có hỗ trợ (vừa xem lời giải) – không tăng mốc. */
  assisted: boolean;
  justMastered: boolean;
  reactivated: boolean; // sai một câu đã ghi nhớ → mở lại lịch ôn
};

/** Ngày lịch giờ Việt Nam dạng YYYY-MM-DD. */
export function vnDate(d: Date): string {
  return new Date(d.getTime() + VN_OFFSET_MS).toISOString().slice(0, 10);
}

/** 00:00 giờ Việt Nam của (ngày VN của `from`) + `days` ngày. */
export function vnStartOfDayPlus(from: Date, days: number): Date {
  const [y, m, d] = vnDate(from).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days) - VN_OFFSET_MS);
}

export function isDue(state: Pick<ReviewState, "stage" | "nextReviewAt" | "masteredAt">, now: Date): boolean {
  if (state.masteredAt || state.stage >= MASTERED_STAGE) return false;
  return state.nextReviewAt === null || state.nextReviewAt.getTime() <= now.getTime();
}

/** Lịch ban đầu khi một câu vào Smart Review (làm sai) hoặc bị sai lại ở bài thi: mốc 0, ôn được ngay. */
export function resetForMistake(prev: ReviewState | null, now: Date): ReviewState {
  return {
    stage: 0,
    nextReviewAt: now,
    masteredAt: null,
    correctStreak: 0,
    reviewCount: prev?.reviewCount ?? 0,
    lapseCount: prev?.lapseCount ?? 0,
    bestStage: prev?.bestStage ?? 0,
  };
}

/** Khoảng tối thiểu cho mốc "1 ngày": không sớm hơn 20 giờ sau lần đúng (tránh 23:59 → 00:00 đã lên mốc). */
export const MIN_FIRST_INTERVAL_MS = 20 * 3600_000;

/**
 * Hạn ôn tiếp theo khi lên mốc `stage` (1..5).
 *  - Mốc 1 (1 ngày): muộn hơn giữa 00:00 hôm sau (giờ VN) và 20 giờ sau lần đúng.
 *  - Mốc 2–5 (3, 7, 14, 30 ngày): 00:00 giờ VN của ngày (hôm nay + N).
 */
export function nextReviewAfter(now: Date, stage: number): Date {
  const days = REVIEW_INTERVAL_DAYS[stage];
  const byCalendar = vnStartOfDayPlus(now, days);
  if (days !== 1) return byCalendar;
  return new Date(Math.max(byCalendar.getTime(), now.getTime() + MIN_FIRST_INTERVAL_MS));
}

/** Lượt có hỗ trợ: học sinh vừa xem đáp án/lời giải của câu này (ghi nhận ở máy chủ, trong thời hạn hữu hạn). */
export const ASSIST_WINDOW_MS = 12 * 3600_000;

/**
 * Áp dụng một lượt ôn (đã chấm ở máy chủ). `now` = thời gian máy chủ.
 * `assisted`: đúng nhưng có hỗ trợ → ghi nhận, KHÔNG tăng mốc. Sai thì vẫn tính là sai.
 */
export function applyReview(prev: ReviewState, correct: boolean, now: Date, opts: { assisted?: boolean } = {}): ReviewOutcome {
  const wasMastered = prev.masteredAt !== null || prev.stage >= MASTERED_STAGE;
  if (!correct) {
    return {
      state: {
        stage: 0,
        nextReviewAt: now,
        masteredAt: null,
        correctStreak: 0,
        reviewCount: prev.reviewCount + 1,
        lapseCount: prev.lapseCount + 1,
        bestStage: prev.bestStage,
      },
      advanced: false,
      early: false,
      assisted: false,
      justMastered: false,
      reactivated: wasMastered,
    };
  }
  const base = { ...prev, correctStreak: prev.correctStreak + 1, reviewCount: prev.reviewCount + 1 };
  if (wasMastered) return { state: base, advanced: false, early: false, assisted: false, justMastered: false, reactivated: false };
  if (!isDue(prev, now)) return { state: base, advanced: false, early: true, assisted: false, justMastered: false, reactivated: false };
  if (opts.assisted) return { state: base, advanced: false, early: false, assisted: true, justMastered: false, reactivated: false };
  const stage = prev.stage + 1;
  if (stage >= MASTERED_STAGE) {
    return {
      state: { ...base, stage: MASTERED_STAGE, nextReviewAt: null, masteredAt: now, bestStage: MASTERED_STAGE },
      advanced: true,
      early: false,
      assisted: false,
      justMastered: true,
      reactivated: false,
    };
  }
  return {
    state: { ...base, stage, nextReviewAt: nextReviewAfter(now, stage), bestStage: Math.max(prev.bestStage, stage) },
    advanced: true,
    early: false,
    assisted: false,
    justMastered: false,
    reactivated: false,
  };
}

/** Nhóm trạng thái (không giao nhau) dùng cho tab và số liệu trang Hôm nay. */
export type ReviewBucket = "NEW" | "DUE" | "LEARNING" | "MASTERED";

export function bucketOf(state: Pick<ReviewState, "stage" | "nextReviewAt" | "masteredAt">, now: Date): ReviewBucket {
  if (state.masteredAt || state.stage >= MASTERED_STAGE) return "MASTERED";
  if (state.stage === 0) return "NEW";
  return isDue(state, now) ? "DUE" : "LEARNING";
}

/** Quá hạn: đến hạn từ trước 00:00 hôm nay (giờ VN) mà chưa ôn. Là tập con của DUE. */
export function isOverdue(state: Pick<ReviewState, "stage" | "nextReviewAt" | "masteredAt">, now: Date): boolean {
  return bucketOf(state, now) === "DUE" && state.nextReviewAt !== null && state.nextReviewAt.getTime() < vnStartOfDayPlus(now, 0).getTime();
}

export const SECONDS_PER_REVIEW = 60;
/** Thời gian ôn ước tính (phút, làm tròn lên): 1 phút mỗi câu. */
export function estimateMinutes(count: number): number {
  return Math.ceil((count * SECONDS_PER_REVIEW) / 60);
}

export const SESSION_SIZES = [5, 10, 20] as const;

export type QueueCandidate = { questionId: string; stage: number; nextReviewAt: Date | null; masteredAt: Date | null; wrongCount: number; lapseCount: number; topicWeak: boolean };

/**
 * Thứ tự câu trong phiên ôn (chỉ các câu cần ôn: NEW + DUE):
 *  1) quá hạn (đến hạn sớm nhất trước), 2) sai nhiều lần (bài thi + Smart Review), 3) thuộc nhóm kiến thức còn yếu,
 *  4) mới làm sai, 5) đến hạn hôm nay. Hòa thì theo mã câu để kết quả xác định.
 */
export function buildQueue(items: QueueCandidate[], now: Date, limit: number | "all"): QueueCandidate[] {
  const todayStart = vnStartOfDayPlus(now, 0).getTime();
  const due = items.filter((i) => {
    const b = bucketOf(i, now);
    return b === "NEW" || b === "DUE";
  });
  const key = (i: QueueCandidate) => {
    const overdue = i.stage > 0 && i.nextReviewAt !== null && i.nextReviewAt.getTime() < todayStart;
    return [overdue ? 0 : 1, overdue ? i.nextReviewAt!.getTime() : 0, -(i.wrongCount + i.lapseCount), i.topicWeak ? 0 : 1, i.stage === 0 ? 0 : 1] as number[];
  };
  due.sort((a, b) => {
    const ka = key(a);
    const kb = key(b);
    for (let n = 0; n < ka.length; n++) if (ka[n] !== kb[n]) return ka[n] - kb[n];
    return a.questionId < b.questionId ? -1 : a.questionId > b.questionId ? 1 : 0;
  });
  return limit === "all" ? due : due.slice(0, limit);
}

export const STAGE_LABEL_VI = ["Mới làm sai", "Đúng 1 lần", "Đúng 2 lần", "Đúng 3 lần", "Đúng 4 lần", "Đúng 5 lần", "Đã ghi nhớ"] as const;
