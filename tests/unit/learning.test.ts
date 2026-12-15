import { describe, expect, it } from "vitest";
import { callName, computeStreak, currentSchoolYear, formatDue, generateJoinCode, localDate, nextReview, safeNextPath, SRS_INTERVALS_DAYS } from "@/lib/learning";

describe("computeStreak", () => {
  it("đếm chuỗi ngày liên tục đến hôm nay", () => {
    expect(computeStreak(["2026-12-15", "2026-12-14", "2026-12-13", "2026-12-10"], "2026-12-15")).toBe(3);
  });
  it("vẫn giữ chuỗi nếu hôm nay chưa học nhưng hôm qua có học", () => {
    expect(computeStreak(["2026-12-14", "2026-12-13"], "2026-12-15")).toBe(2);
  });
  it("bằng 0 khi không có hoạt động gần đây", () => {
    expect(computeStreak(["2026-12-10"], "2026-12-15")).toBe(0);
    expect(computeStreak([], "2026-12-15")).toBe(0);
  });
  it("qua ranh giới tháng/năm", () => {
    expect(computeStreak(["2027-01-01", "2026-12-31", "2026-12-30"], "2027-01-01")).toBe(3);
  });
});

describe("Lặp lại ngắt quãng 1-3-7-30 ngày", () => {
  const t0 = new Date("2026-12-15T00:00:00Z");
  it("nhớ → lên bậc", () => {
    const r = nextReview(0, true, t0);
    expect(r.stage).toBe(1);
    expect((r.nextReviewAt.getTime() - t0.getTime()) / 86_400_000).toBe(SRS_INTERVALS_DAYS[1]);
  });
  it("không vượt quá 30 ngày", () => {
    expect(nextReview(3, true, t0).stage).toBe(3);
    expect((nextReview(3, true, t0).nextReviewAt.getTime() - t0.getTime()) / 86_400_000).toBe(30);
  });
  it("quên → về bậc 0 (1 ngày)", () => {
    expect(nextReview(3, false, t0)).toEqual({ stage: 0, nextReviewAt: new Date(t0.getTime() + 86_400_000) });
  });
});

describe("safeNextPath chống open-redirect", () => {
  it.each([
    ["/student", "/student"],
    ["/teacher/classes/1", "/teacher/classes/1"],
    ["https://evil.com", null],
    ["//evil.com", null],
    ["/\\evil.com", null],
    [123, null],
    [undefined, null],
  ])("%s → %s", (input, expected) => expect(safeNextPath(input)).toBe(expected));
});

describe("tiện ích khác", () => {
  it("mã lớp 8 ký tự, không có ký tự dễ nhầm", () => {
    const code = generateJoinCode(new Uint8Array([0, 1, 2, 3, 250, 251, 252, 253]));
    expect(code).toMatch(/^[A-HJ-NP-Z2-9]{8}$/);
  });
  it("ngày theo giờ Việt Nam", () => {
    expect(localDate(new Date("2026-12-15T18:30:00Z"))).toBe("2026-12-16");
  });
  it("năm học", () => {
    expect(currentSchoolYear(new Date("2026-12-15T05:00:00Z"))).toBe("2026-2027");
    expect(currentSchoolYear(new Date("2027-03-01T05:00:00Z"))).toBe("2026-2027");
    expect(currentSchoolYear(new Date("2027-08-20T05:00:00Z"))).toBe("2027-2028");
  });
  it("tên gọi và định dạng hạn nộp", () => {
    expect(callName("Lê Minh Anh")).toBe("Minh Anh");
    expect(callName("Lan")).toBe("Lan");
    expect(formatDue(new Date("2026-12-18T13:00:00Z"))).toBe("T6 18/12 • 20:00");
  });
});
