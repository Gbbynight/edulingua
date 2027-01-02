import { describe, expect, it } from "vitest";
import { buildBadges, daysToSteady, longestStreak, type BadgeInput } from "@/lib/badges";

const zero: BadgeInput = { examsSubmitted: 0, streakDays: 0, longestStreak: 0, studyDays: 0, reviewed: 0, skillsPractised: 0, stagesDone: 0, kept: [] };
const ids = (o: Partial<BadgeInput>) => buildBadges({ ...zero, ...o }).filter((b) => b.earned).map((b) => b.id);

describe("Huy hiệu", () => {
  it("chưa học thì chưa có huy hiệu nào", () => expect(ids({})).toEqual([]));

  it("đúng mốc mới nhận", () => {
    expect(ids({ examsSubmitted: 1 })).toEqual(["TRY"]);
    expect(ids({ streakDays: 6, longestStreak: 6, studyDays: 29, reviewed: 29, skillsPractised: 5, stagesDone: 3 })).toEqual([]);
    expect(ids({ longestStreak: 7, studyDays: 30, reviewed: 30, skillsPractised: 6, stagesDone: 4 })).toEqual(["STEADY", "PERSIST", "ACCURATE", "EXPLORE", "SUMMIT"]);
  });

  it("đã nhận thì giữ: đứt chuỗi ngày, chặng mở lại đều không mất", () => {
    expect(ids({ streakDays: 1, longestStreak: 9 })).toEqual(["STEADY"]);
    expect(ids({ stagesDone: 3, skillsPractised: 5, kept: ["EXPLORE", "SUMMIT"] })).toEqual(["EXPLORE", "SUMMIT"]);
  });

  it("số đang làm không vượt mốc và không hiện đủ mốc khi chưa nhận", () => {
    for (const b of buildBadges({ ...zero, streakDays: 3, studyDays: 99, reviewed: 12 })) {
      expect(b.value).toBeLessThanOrEqual(b.goal);
      if (!b.earned) expect(b.value).toBeLessThan(b.goal);
    }
  });

  it("chuỗi dài nhất: qua tháng, qua năm, ngày lẻ và ngày trùng", () => {
    expect(longestStreak([])).toBe(0);
    expect(longestStreak(["2027-01-02", "2026-12-31", "2027-01-01", "2026-12-30", "2026-12-30", "2026-12-20"])).toBe(4);
  });

  it("còn mấy ngày tới Đều đặn: chỉ nhắc khi hôm nay đã làm bài và chưa từng nhận", () => {
    expect(daysToSteady([], "2027-01-02")).toBeNull();
    expect(daysToSteady(["2027-01-01"], "2027-01-02")).toBeNull();
    expect(daysToSteady(["2027-01-02", "2027-01-01"], "2027-01-02")).toBe(5);
    const old = ["2025-01-01", "2025-01-02", "2025-01-03", "2025-01-04", "2025-01-05", "2025-01-06", "2025-01-07"];
    expect(daysToSteady([...old, "2027-01-02"], "2027-01-02")).toBeNull();
  });
});
