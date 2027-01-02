import { describe, expect, it } from "vitest";
import { weekDays } from "@/lib/learning";

describe("weekDays – lịch học trong tuần", () => {
  it("tuần bắt đầu từ Thứ Hai, kể cả khi vắt qua năm mới; chỉ đánh dấu ngày có học", () => {
    const w = weekDays(["2026-12-29", "2027-01-02", "2026-12-20"], "2027-01-02");
    expect(w.map((d) => d.date)).toEqual(["2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03"]);
    expect(w.filter((d) => d.studied).map((d) => d.label)).toEqual(["T3", "T7"]);
    expect(w.find((d) => d.today)?.label).toBe("T7");
  });
  it("Chủ nhật là ngày cuối tuần, Thứ Hai là ngày đầu", () => {
    expect(weekDays([], "2027-01-03").findIndex((d) => d.today)).toBe(6);
    expect(weekDays([], "2027-01-04").findIndex((d) => d.today)).toBe(0);
  });
});
