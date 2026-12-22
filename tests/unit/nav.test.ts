import { describe, expect, it } from "vitest";
import { STUDENT_NAV, isActive } from "@/lib/nav";

const activeFor = (p: string) => STUDENT_NAV.filter((i) => isActive(p, i)).map((i) => i.short);

describe("điều hướng học sinh v0.12.0", () => {
  it("đúng 5 mục theo thiết kế chốt, địa chỉ không trùng", () => {
    expect(STUDENT_NAV.map((i) => i.short)).toEqual(["Hôm nay", "Hành trình", "Luyện", "Thư viện", "Xứ Lạng"]);
    expect(new Set(STUDENT_NAV.map((i) => i.href)).size).toBe(5);
  });

  it.each([
    ["/student", "Hôm nay"],
    ["/student/journey", "Hành trình"],
    ["/student/practice", "Luyện"],
    ["/student/hsg", "Luyện"],
    ["/student/hsg/abc", "Luyện"],
    ["/student/speaking/environment", "Luyện"],
    ["/student/placement", "Luyện"],
    ["/student/lessons/123", "Luyện"],
    ["/student/library", "Thư viện"],
    ["/student/stories/green-eco-market", "Thư viện"],
    ["/student/dictionary", "Thư viện"],
    ["/student/notebook/review", "Thư viện"],
    ["/student/downloads", "Thư viện"],
    ["/student/discover-lang-son/ls-welcome-to-hung-son", "Xứ Lạng"],
  ])("%s → chỉ mục %s được chọn", (p, label) => {
    expect(activeFor(p)).toEqual([label]);
  });

  it("không nhầm tiền tố gần giống", () => {
    expect(activeFor("/student/hsgx")).toEqual([]);
    expect(activeFor("/student/storiesx")).toEqual([]);
  });
});
