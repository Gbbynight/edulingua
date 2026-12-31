import { describe, expect, it } from "vitest";
import { ADJECTIVES, checkPuzzle, compare, PUZZLES } from "@/lib/comparison";

const plain = (s: string) => s.replaceAll("*", "");
const adj = (b: string) => ADJECTIVES.find((a) => a.base === b)!;

describe("ghép câu so sánh", () => {
  it("bốn kiểu so sánh cho từ ngắn, từ dài, từ đặc biệt", () => {
    expect(plain(compare("equal", adj("big")).en)).toBe("My dog is as big as your dog.");
    expect(plain(compare("lower", adj("good")).en)).toBe("My dog is not as good as your dog.");
    expect(plain(compare("higher", adj("intelligent")).en)).toBe("My dog is more intelligent than your dog.");
    expect(plain(compare("top", adj("funny")).en)).toBe("My dog is the funniest of the three.");
    expect(compare("lower", adj("big")).note).not.toContain("less");
    expect(compare("lower", adj("intelligent")).note).toContain("less intelligent than");
  });
  it.each(Object.values(PUZZLES).flat().map((p) => [p.vi, p] as const))("%s: mảnh ghép = đáp án + một từ bẫy", (_, p) => {
    expect([...p.tiles].sort()).toEqual([...p.answer, p.trap].sort());
    expect(p.tiles.filter((t) => /^[A-Z]/.test(t))).toEqual([p.answer[0]]);
    expect(checkPuzzle(p, p.answer).ok).toBe(true);
    expect(checkPuzzle(p, p.tiles)).toEqual({ ok: false, message: p.why });
    expect(checkPuzzle(p, p.answer.slice(1)).message).toContain("thiếu");
    expect(checkPuzzle(p, [...p.answer].reverse()).message).toContain("thứ tự");
  });
});
