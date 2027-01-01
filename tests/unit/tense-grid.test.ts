import { describe, expect, it } from "vitest";
import { ANCHOR_KEYS, EXAMPLES, isRare, tensePattern, tenseVerb, VIEW_KEYS, type Voice } from "@/lib/tense-grid";

describe("bảng tọa độ thì", () => {
  const table = (voice: Voice, f: typeof tenseVerb) => VIEW_KEYS.map((v) => ANCHOR_KEYS.map((a) => f(a, v, voice)));
  it("ghép đúng 12 dạng chủ động và 12 dạng bị động", () => {
    expect(table("active", tenseVerb)).toEqual([
      ["wrote", "writes", "will write"],
      ["was writing", "is writing", "will be writing"],
      ["had written", "has written", "will have written"],
      ["had been writing", "has been writing", "will have been writing"],
    ]);
    expect(table("passive", tenseVerb)).toEqual([
      ["was written", "is written", "will be written"],
      ["was being written", "is being written", "will be being written"],
      ["had been written", "has been written", "will have been written"],
      ["had been being written", "has been being written", "will have been being written"],
    ]);
  });
  it("công thức chung", () => {
    expect(table("active", tensePattern)).toEqual([
      ["V2/V-ed", "V(s/es)", "will + V"],
      ["was/were + V-ing", "am/is/are + V-ing", "will + be + V-ing"],
      ["had + V3", "have/has + V3", "will + have + V3"],
      ["had + been + V-ing", "have/has + been + V-ing", "will + have + been + V-ing"],
    ]);
    expect(tensePattern("present", "inside", "passive")).toBe("am/is/are + being + V3");
  });
  it("ô thường gặp có ví dụ chứa đúng dạng động từ, ô hiếm gặp không có ví dụ", () => {
    for (const voice of ["active", "passive"] as const) for (const a of ANCHOR_KEYS) for (const v of VIEW_KEYS) {
      const e = EXAMPLES[voice][a][v];
      expect(!e, `${voice} ${a} ${v}`).toBe(isRare(a, v, voice));
      if (e) expect(e.en).toContain(`*${tenseVerb(a, v, voice)}*`);
    }
  });
});
