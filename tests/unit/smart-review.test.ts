import { describe, expect, it } from "vitest";
import {
  applyReview,
  bucketOf,
  buildQueue,
  estimateMinutes,
  isDue,
  isOverdue,
  MASTERED_STAGE,
  nextReviewAfter,
  resetForMistake,
  vnDate,
  vnStartOfDayPlus,
  type QueueCandidate,
  type ReviewState,
} from "@/lib/smart-review";

const at = (iso: string) => new Date(iso);
const fresh = (now: Date): ReviewState => resetForMistake(null, now);

describe("giờ Việt Nam", () => {
  it("ngày VN đổi lúc 17:00 UTC", () => {
    expect(vnDate(at("2026-12-27T16:59:59Z"))).toBe("2026-12-27");
    expect(vnDate(at("2026-12-27T17:00:00Z"))).toBe("2026-12-28");
  });
  it("00:00 giờ VN của ngày kế tiếp – qua tháng, qua năm, năm nhuận", () => {
    expect(vnStartOfDayPlus(at("2026-12-31T10:00:00Z"), 1).toISOString()).toBe("2026-12-31T17:00:00.000Z"); // = 01/01/2027 00:00 VN
    expect(vnStartOfDayPlus(at("2027-01-31T03:00:00Z"), 1).toISOString()).toBe("2027-01-31T17:00:00.000Z"); // 01/02
    expect(vnStartOfDayPlus(at("2028-02-28T03:00:00Z"), 1).toISOString()).toBe("2028-02-28T17:00:00.000Z"); // 29/02/2028
    expect(vnStartOfDayPlus(at("2027-12-20T03:00:00Z"), 14).toISOString()).toBe("2028-01-02T17:00:00.000Z"); // 03/01/2028 VN
  });
});

describe("đi qua các mốc 1–3–7–14–30 ngày rồi ghi nhớ", () => {
  it("mỗi lần đúng ĐÚNG HẠN tăng 1 mốc; lần đúng thứ 6 khi đến hạn → đã ghi nhớ", () => {
    let now = at("2027-01-05T02:00:00Z"); // 09:00 VN
    let s = fresh(now);
    const expected = [1, 3, 7, 14, 30];
    for (let i = 0; i < 5; i++) {
      const r = applyReview(s, true, now);
      expect(r.advanced).toBe(true);
      expect(r.state.stage).toBe(i + 1);
      expect(r.state.nextReviewAt!.getTime()).toBe(nextReviewAfter(now, i + 1).getTime());
      if (i > 0) expect(r.state.nextReviewAt!.getTime()).toBe(vnStartOfDayPlus(now, expected[i]).getTime());
      s = r.state;
      now = new Date(s.nextReviewAt!.getTime() + 3 * 3_600_000); // 03:00 VN ngày đến hạn
    }
    const last = applyReview(s, true, now);
    expect(last.justMastered).toBe(true);
    expect(last.state.stage).toBe(MASTERED_STAGE);
    expect(last.state.nextReviewAt).toBeNull();
    expect(last.state.masteredAt).toEqual(now);
    expect(bucketOf(last.state, now)).toBe("MASTERED");
    expect(last.state.reviewCount).toBe(6);
  });

  it("làm đúng liên tiếp trong cùng một buổi không vượt mốc", () => {
    const now = at("2027-01-05T02:00:00Z");
    let s = applyReview(fresh(now), true, now).state;
    for (let i = 0; i < 10; i++) {
      const r = applyReview(s, true, new Date(now.getTime() + (i + 1) * 60_000));
      expect(r.early).toBe(true);
      expect(r.advanced).toBe(false);
      s = r.state;
    }
    expect(s.stage).toBe(1);
    expect(s.reviewCount).toBe(11);
    expect(s.correctStreak).toBe(11);
  });

  it("ôn quá hạn vẫn chỉ tăng 1 mốc, hạn mới tính từ ngày ôn", () => {
    const t0 = at("2027-01-05T02:00:00Z");
    const s1 = applyReview(fresh(t0), true, t0).state; // hạn 06/01
    const late = at("2027-01-20T02:00:00Z");
    expect(isOverdue(s1, late)).toBe(true);
    const r = applyReview(s1, true, late);
    expect(r.state.stage).toBe(2);
    expect(r.state.nextReviewAt!.getTime()).toBe(vnStartOfDayPlus(late, 3).getTime());
  });
});

describe("trả lời sai", () => {
  it("về mốc 0, ôn lại ngay, giữ bestStage và tổng số lượt", () => {
    const t0 = at("2027-01-05T02:00:00Z");
    let s = applyReview(fresh(t0), true, t0).state;
    const t1 = at("2027-01-06T02:00:00Z");
    s = applyReview(s, true, t1).state; // mốc 2
    const r = applyReview(s, false, at("2027-01-07T02:00:00Z")); // sai khi chưa đến hạn
    expect(r.state.stage).toBe(0);
    expect(r.state.nextReviewAt).toEqual(at("2027-01-07T02:00:00Z"));
    expect(r.state.bestStage).toBe(2);
    expect(r.state.lapseCount).toBe(1);
    expect(r.state.reviewCount).toBe(3);
    expect(bucketOf(r.state, at("2027-01-07T02:00:00Z"))).toBe("NEW");
  });

  it("sai một câu đã ghi nhớ → mở lại lịch ôn", () => {
    const now = at("2027-03-01T02:00:00Z");
    const mastered: ReviewState = { stage: 6, nextReviewAt: null, masteredAt: at("2027-02-01T02:00:00Z"), correctStreak: 6, reviewCount: 6, lapseCount: 0, bestStage: 6 };
    expect(isDue(mastered, now)).toBe(false);
    const ok = applyReview(mastered, true, now);
    expect(ok.state.stage).toBe(6);
    expect(ok.advanced).toBe(false);
    const r = applyReview(mastered, false, now);
    expect(r.reactivated).toBe(true);
    expect(r.state.masteredAt).toBeNull();
    expect(r.state.stage).toBe(0);
    expect(r.state.bestStage).toBe(6);
  });

  it("sai lại ở bài thi: về mốc 0 nhưng giữ số lượt ôn đã có", () => {
    const prev: ReviewState = { stage: 4, nextReviewAt: at("2027-03-10T17:00:00Z"), masteredAt: null, correctStreak: 4, reviewCount: 5, lapseCount: 1, bestStage: 4 };
    const s = resetForMistake(prev, at("2027-03-02T02:00:00Z"));
    expect(s).toMatchObject({ stage: 0, masteredAt: null, reviewCount: 5, lapseCount: 1, bestStage: 4, correctStreak: 0 });
  });
});

describe("nhóm trạng thái và thứ tự phiên ôn", () => {
  const now = at("2027-01-10T05:00:00Z"); // 12:00 10/01 VN
  const mk = (id: string, stage: number, next: string | null, extra: Partial<QueueCandidate> = {}): QueueCandidate => ({
    questionId: id,
    stage,
    nextReviewAt: next ? at(next) : null,
    masteredAt: stage >= 6 ? at("2027-01-01T00:00:00Z") : null,
    wrongCount: 1,
    lapseCount: 0,
    topicWeak: false,
    ...extra,
  });
  const items = [
    mk("a-new", 0, "2027-01-10T01:00:00Z"),
    mk("b-today", 2, "2027-01-09T17:00:00Z"), // đến hạn 00:00 hôm nay → DUE, không quá hạn
    mk("c-overdue-old", 3, "2027-01-03T17:00:00Z"),
    mk("d-overdue", 1, "2027-01-08T17:00:00Z"),
    mk("e-learning", 2, "2027-01-12T17:00:00Z"),
    mk("f-mastered", 6, null),
    mk("g-many-wrong", 1, "2027-01-09T17:00:00Z", { wrongCount: 3, lapseCount: 2 }),
    mk("h-weak", 0, "2027-01-10T01:00:00Z", { topicWeak: true }),
  ];
  it("4 nhóm không giao nhau, quá hạn là tập con của đến hạn", () => {
    const b = Object.fromEntries(items.map((i) => [i.questionId, bucketOf(i, now)]));
    expect(b).toEqual({ "a-new": "NEW", "b-today": "DUE", "c-overdue-old": "DUE", "d-overdue": "DUE", "e-learning": "LEARNING", "f-mastered": "MASTERED", "g-many-wrong": "DUE", "h-weak": "NEW" });
    expect(items.filter((i) => isOverdue(i, now)).map((i) => i.questionId).sort()).toEqual(["c-overdue-old", "d-overdue"]);
  });
  it("ưu tiên quá hạn → sai nhiều → nhóm yếu → mới làm sai → đến hạn hôm nay; giới hạn số câu", () => {
    expect(buildQueue(items, now, "all").map((i) => i.questionId)).toEqual(["c-overdue-old", "d-overdue", "g-many-wrong", "h-weak", "a-new", "b-today"]);
    expect(buildQueue(items, now, 5)).toHaveLength(5);
    expect(buildQueue([], now, 10)).toEqual([]);
  });
  it("thời gian ước tính: 1 phút mỗi câu", () => {
    expect(estimateMinutes(0)).toBe(0);
    expect(estimateMinutes(7)).toBe(7);
  });
});

describe("mốc 1 ngày: muộn hơn giữa 00:00 hôm sau (giờ VN) và 20 giờ sau lần đúng", () => {
  const vn = (iso: string) => new Date(`${iso}+07:00`);
  it("đúng 23:59 ngày 27/12 → sớm nhất 19:59 ngày 28/12", () => {
    const now = vn("2026-12-27T23:59:00");
    const r = applyReview(fresh(now), true, now);
    expect(r.state.stage).toBe(1);
    expect(r.state.nextReviewAt!.getTime()).toBe(vn("2026-12-28T19:59:00").getTime());
    // 00:01 ngày 28: chưa đến hạn → ôn sớm, không tăng mốc
    const early = applyReview(r.state, true, vn("2026-12-28T00:01:00"));
    expect(early).toMatchObject({ early: true, advanced: false });
    expect(early.state.stage).toBe(1);
    // 19:58 vẫn chưa đến hạn; 19:59 đến hạn → lên mốc 2
    expect(isDue(r.state, vn("2026-12-28T19:58:59"))).toBe(false);
    const due = applyReview(r.state, true, vn("2026-12-28T19:59:00"));
    expect(due).toMatchObject({ advanced: true, early: false });
    expect(due.state.stage).toBe(2);
    expect(due.state.nextReviewAt!.getTime()).toBe(vn("2026-12-31T00:00:00").getTime()); // mốc 3 ngày theo ngày lịch
  });
  it("đúng 07:00 ngày 27/12 → sớm nhất 03:00 ngày 28/12", () => {
    const now = vn("2026-12-27T07:00:00");
    expect(applyReview(fresh(now), true, now).state.nextReviewAt!.getTime()).toBe(vn("2026-12-28T03:00:00").getTime());
  });
  it("đúng 00:00 đầu ngày → 20:00 cùng ngày hôm đó KHÔNG được, phải sang 00:00 hôm sau (muộn hơn)", () => {
    const now = vn("2027-03-10T00:00:00");
    expect(nextReviewAfter(now, 1).getTime()).toBe(vn("2027-03-11T00:00:00").getTime());
  });
  it("đúng 03:00: 00:00 hôm sau (21 giờ) muộn hơn 20 giờ → lấy 00:00", () => {
    expect(nextReviewAfter(vn("2027-03-10T03:00:00"), 1).getTime()).toBe(vn("2027-03-11T00:00:00").getTime());
    expect(nextReviewAfter(vn("2027-03-10T04:00:00"), 1).getTime()).toBe(vn("2027-03-11T00:00:00").getTime()); // đúng 20 giờ
    expect(nextReviewAfter(vn("2027-03-10T04:01:00"), 1).getTime()).toBe(vn("2027-03-11T00:01:00").getTime());
  });
  it("cuối tháng, cuối năm, năm nhuận", () => {
    expect(nextReviewAfter(vn("2027-01-31T22:30:00"), 1).getTime()).toBe(vn("2027-02-01T18:30:00").getTime());
    expect(nextReviewAfter(vn("2026-12-31T23:00:00"), 1).getTime()).toBe(vn("2027-01-01T19:00:00").getTime());
    expect(nextReviewAfter(vn("2028-02-28T23:30:00"), 1).getTime()).toBe(vn("2028-02-29T19:30:00").getTime());
    // các mốc sau giữ ngày lịch giờ VN, kể cả qua năm
    expect(nextReviewAfter(vn("2026-12-31T23:59:00"), 2).getTime()).toBe(vn("2027-01-03T00:00:00").getTime());
    expect(nextReviewAfter(vn("2026-12-20T10:00:00"), 5).getTime()).toBe(vn("2027-01-19T00:00:00").getTime());
  });
  it("gửi trùng cùng thời điểm: áp dụng lại trên trạng thái mới chỉ là ôn sớm (mốc không nhảy 2 lần)", () => {
    const now = vn("2026-12-27T23:59:00");
    const once = applyReview(fresh(now), true, now);
    const twice = applyReview(once.state, true, now);
    expect(twice.early).toBe(true);
    expect(twice.state.stage).toBe(1);
  });
});

describe("lượt có hỗ trợ (vừa xem lời giải)", () => {
  it("đúng, đúng hạn nhưng có hỗ trợ → ghi nhận, không tăng mốc; sai vẫn về mốc 0", () => {
    const now = at("2027-01-05T02:00:00Z");
    const s = fresh(now);
    const r = applyReview(s, true, now, { assisted: true });
    expect(r).toMatchObject({ advanced: false, assisted: true, early: false });
    expect(r.state.stage).toBe(0);
    expect(r.state.reviewCount).toBe(1);
    const w = applyReview({ ...s, stage: 3 }, false, now, { assisted: true });
    expect(w.state.stage).toBe(0);
    expect(w.assisted).toBe(false);
  });
  it("chưa đến hạn thì báo ôn sớm (ưu tiên), không phải hỗ trợ", () => {
    const now = at("2027-01-05T02:00:00Z");
    const s1 = applyReview(fresh(now), true, now).state;
    expect(applyReview(s1, true, now, { assisted: true })).toMatchObject({ early: true, assisted: false });
  });
});
