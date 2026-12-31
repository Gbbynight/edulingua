import { describe, expect, it } from "vitest";
import { STUDENT_NAV, isActive } from "@/lib/nav";
import { XU_LANG_APP_URL } from "@/lib/external-apps";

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
    ["/student/grammar/6/present-simple", "Luyện"],
    ["/student/speaking/environment", "Luyện"],
    ["/student/placement", "Luyện"],
    ["/student/lessons/123", "Luyện"],
    ["/student/library", "Thư viện"],
    ["/student/stories/green-eco-market", "Thư viện"],
    ["/student/dictionary", "Thư viện"],
    ["/student/notebook/review", "Thư viện"],
    ["/student/downloads", "Thư viện"],
  ])("%s → chỉ mục %s được chọn", (p, label) => {
    expect(activeFor(p)).toEqual([label]);
  });

  it("Xứ Lạng mở ứng dụng riêng (Discover Lang Son AI), không bao giờ là mục đang chọn", () => {
    const x = STUDENT_NAV.find((i) => i.short === "Xứ Lạng")!;
    expect(x.external).toBe(true);
    expect(x.href).toBe(XU_LANG_APP_URL);
    expect(XU_LANG_APP_URL).toMatch(/^https:\/\//);
    // Các chặng Xứ Lạng cũ trong EduLingua (bài nói đã nộp, kết quả chấm) nằm trong Thư viện
    expect(activeFor("/student/discover-lang-son/ls-welcome-to-hung-son")).toEqual(["Thư viện"]);
  });

  it("không nhầm tiền tố gần giống", () => {
    expect(activeFor("/student/hsgx")).toEqual([]);
    expect(activeFor("/student/storiesx")).toEqual([]);
  });
});
