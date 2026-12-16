import { describe, expect, it } from "vitest";
import { DEFAULT_PREFS, parsePrefs, prefsKey } from "@/components/learning/prefs";

describe("tùy chọn nghe cá nhân", () => {
  it("mặc định: 0.85x, nghe toàn bài, lặp 1 lần, nghỉ 1 giây, bật đổi màu, dịch từng câu", () => {
    expect(parsePrefs(null)).toEqual({ rate: 0.85, listenMode: "story", repeat: 1, gapSec: 1, highlight: true, trMode: "on-demand" });
    expect(parsePrefs("không phải json")).toEqual(DEFAULT_PREFS);
  });
  it("giữ giá trị hợp lệ, loại giá trị lạ (không tin dữ liệu trên máy)", () => {
    expect(parsePrefs(JSON.stringify({ rate: 0.5, listenMode: "sentence", repeat: 5, gapSec: 3, highlight: false, trMode: "bilingual" })))
      .toEqual({ rate: 0.5, listenMode: "sentence", repeat: 5, gapSec: 3, highlight: false, trMode: "bilingual" });
    expect(parsePrefs(JSON.stringify({ rate: 9, repeat: 4, gapSec: -1, highlight: "yes", listenMode: "x" }))).toEqual(DEFAULT_PREFS);
  });
  it("tách theo tài khoản (máy dùng chung)", () => {
    expect(prefsKey("a")).not.toBe(prefsKey("b"));
  });
});
