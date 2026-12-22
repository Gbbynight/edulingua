import { describe, expect, it } from "vitest";
import { MASCOT_FACE, MASCOT_LABEL, MASCOT_STATES, starPath } from "@/lib/mascot";

describe("linh vật Hồi", () => {
  it("hoa hồi 8 cánh = 16 đỉnh, đường khép kín", () => {
    const d = starPath(60, 62, 54, 30, 8);
    expect(d.match(/[ML]/g)).toHaveLength(16);
    expect(d.endsWith("Z")).toBe(true);
    expect(d.startsWith("M60.0 8.0")).toBe(true); // đỉnh trên cùng
  });

  it("đủ 7 trạng thái theo yêu cầu, mỗi trạng thái có mắt, miệng và nhãn tiếng Việt", () => {
    expect(MASCOT_STATES).toEqual(["welcome", "learning", "thinking", "correct", "encourage", "complete", "celebrate"]);
    for (const s of MASCOT_STATES) {
      const f = MASCOT_FACE[s];
      expect(f.eyesFill || f.eyesLine).toBeTruthy();
      expect(f.mouth).toMatch(/^M/);
      expect(MASCOT_LABEL[s].length).toBeGreaterThan(3);
    }
  });

  it("trạng thái đúng và động viên khác nhau rõ ràng", () => {
    expect(MASCOT_FACE.correct.mouth).not.toBe(MASCOT_FACE.encourage.mouth);
  });
});
