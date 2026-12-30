import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { importExamSchema } from "@/lib/exam-import";
import { isCorrect } from "@/lib/grading";

const load = (code: string) => importExamSchema.parse(JSON.parse(readFileSync(`content/hsg9/${code}.json`, "utf8")));

/** Hai bộ lớp 9 mở chế độ "Luyện từng câu": câu nào cũng phải có bản dịch và câu đọc mẫu, bài nào cũng có giải thích chung. */
describe.each([["HSG9-NP01", 40], ["HSG9-DH01", 24]] as const)("%s", (code, total) => {
  const exam = load(code);
  const questions = exam.groups.flatMap((g) => g.questions);
  it("đủ dữ liệu để luyện từng câu", () => {
    expect(questions).toHaveLength(total);
    for (const g of exam.groups) {
      expect(g.summaryVi, g.title).toBeTruthy();
      if (g.passage) expect(g.passageVi?.split("\n\n").length, g.title).toBe(g.passage.split("\n\n").length);
    }
    for (const q of questions) {
      expect(q.translationVi, q.prompt).toBeTruthy();
      expect(q.speakEn, q.prompt).toBeTruthy();
      expect(q.speakEn, q.prompt).not.toMatch(/_|\[|→/);
      // Câu đọc mẫu phải chứa đáp án đúng
      const right = q.type === "MCQ" ? [q.options![q.correctIndex!]] : q.accepted!;
      expect(right.some((a) => q.speakEn!.toLowerCase().includes(a.replace(/\.$/, "").toLowerCase())), q.prompt).toBe(true);
    }
  });
});

describe("HSG9-NP01: câu tự luận nhận các cách viết đúng tương đương", () => {
  const q = load("HSG9-NP01").groups.flatMap((g) => g.questions);
  const ok = (n: number, given: string) => {
    const x = q[n - 1];
    if (x.type !== "TEXT") throw new Error(`Câu ${n} không phải câu tự luận`);
    return isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: x.accepted } }, given);
  };
  it.each([[33, "for"], [33, "on"], [38, "has been learning to play"], [38, "Has learnt"], [31, "that we should read"], [40, "'d listened"], [32, "since"], [36, "about"], [31, "that I read"]] as const)("câu %i nhận: %s", (n, g) => expect(ok(n, g)).toBe(true));
  it.each([[33, "about"], [38, "learned"], [31, "to read"], [40, "listened"], [30, "are"]] as const)("câu %i không nhận: %s", (n, g) => expect(ok(n, g)).toBe(false));
});
