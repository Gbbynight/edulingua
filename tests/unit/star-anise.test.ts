import { describe, expect, it } from "vitest";
import { starPath } from "@/lib/star-anise";

describe("hoa văn hoa hồi", () => {
  it("hoa hồi 8 cánh = 16 đỉnh, đường khép kín", () => {
    const d = starPath(60, 62, 54, 30, 8);
    expect(d.match(/[ML]/g)).toHaveLength(16);
    expect(d.endsWith("Z")).toBe(true);
    expect(d.startsWith("M60.0 8.0")).toBe(true); // đỉnh trên cùng
  });
});
