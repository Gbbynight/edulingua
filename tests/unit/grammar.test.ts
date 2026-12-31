import { describe, expect, it } from "vitest";
import grade6 from "../../content/grammar/grade6.json";
import grade7 from "../../content/grammar/grade7.json";
import { bestScores, gradeQuestion, GRAMMAR_LEVEL_ORDER, isChoice, markedParts, normalizeAnswer, scoreRef, testVerdict, toPublic, type GrammarBook } from "@/lib/grammar";

describe.each([grade6, grade7] as unknown as GrammarBook[])("học liệu ngữ pháp lớp $grade", (book) => {
  it("các chặng chứa đủ mọi chuyên đề, đúng thứ tự, không trùng", () => {
    expect(book.stages.flatMap((s) => s.topics)).toEqual(book.topics.map((t) => t.slug));
    expect(new Set(book.topics.map((t) => t.slug)).size).toBe(book.topics.length);
    const ids = [...book.topics.flatMap((t) => t.questions), ...book.stages.flatMap((x) => x.review.questions)].map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("mỗi chặng có bài ôn tập 10 câu, phủ mọi chuyên đề của chặng", () => {
    for (const s of book.stages) {
      expect(s.review.questions).toHaveLength(10);
      expect(new Set(s.review.questions.map((q) => q.topic))).toEqual(new Set(s.topics));
      expect(book.topics.some((t) => t.slug === s.review.slug)).toBe(false);
      for (const q of s.review.questions) {
        expect(q.level).toBe("review");
        expect(gradeQuestion(q, isChoice(q) ? q.answer : q.accept[0]).correct, q.id).toBe(true);
      }
    }
  });
  it.each(book.topics.map((t) => [t.slug, t] as const))("%s: đủ 5 phần, ba mức, đáp án và giải thích", (slug, t) => {
    expect(t.map.branches.length).toBeGreaterThanOrEqual(3);
    expect(t.theory.length).toBeGreaterThanOrEqual(4);
    expect(t.formulas.length).toBeGreaterThanOrEqual(3);
    expect(t.examples.length).toBeGreaterThanOrEqual(8);
    expect(t.words.length).toBeGreaterThanOrEqual(4);
    expect(t.errors.length).toBeGreaterThanOrEqual(6);
    for (const e of t.examples) expect(e.en.split("*").length % 2, e.en).toBe(1);
    for (const l of GRAMMAR_LEVEL_ORDER) expect(t.questions.filter((q) => q.level === l).length).toBeGreaterThanOrEqual(4);
    for (const q of t.questions) {
      expect(q.explain, q.id).toBeTruthy();
      if (isChoice(q)) {
        expect(new Set(q.options.map((o) => o.text)).size, q.id).toBe(4);
        if (q.why) expect(Object.keys(q.why).sort(), q.id).toEqual(q.options.map((o) => o.id).filter((o) => o !== q.answer).sort());
        expect(q.options.filter((o) => gradeQuestion(q, o.id).correct).map((o) => o.id), q.id).toEqual([q.answer]);
      } else for (const a of q.accept) expect(gradeQuestion(q, a).correct, q.id).toBe(true);
      expect(gradeQuestion(q, undefined).correct).toBe(false);
      expect(Object.keys(toPublic(q)).filter((k) => !["id", "level", "prompt", "options"].includes(k))).toEqual([]);
    }
    for (const l of GRAMMAR_LEVEL_ORDER) expect(scoreRef(`g${book.grade}-${slug}`, l, 99, 99).length).toBeLessThanOrEqual(80);
  });
});

describe("bài kiểm tra chuyên đề lớp 7", () => {
  const book = grade7 as unknown as GrammarBook;
  it.each(book.topics.map((t) => [t.slug, t] as const))("%s: 11 câu mỗi mức, 15 câu kiểm tra không trùng câu luyện tập", (_, t) => {
    for (const l of GRAMMAR_LEVEL_ORDER) {
      expect(t.questions.filter((q) => q.level === l)).toHaveLength(11);
      expect(t.questions.filter((q) => q.level === "test" && q.of === l)).toHaveLength(5);
    }
    const text = (q: (typeof t.questions)[number]) => `${q.prompt} ${isChoice(q) ? q.options.map((o) => o.text).sort().join("|") : ""}`;
    expect(new Set(t.questions.map(text)).size).toBe(t.questions.length);
    for (const q of t.questions) expect(q.prompt, q.id).not.toMatch(/ {2}|\n|(?<!\.)\.\.(?!\.)|=>|::/);
  });
  it("xếp loại: từ 12 câu và mỗi mức từ 3 câu là đạt", () => {
    const run = (r: number, u: number, a: number) => testVerdict(GRAMMAR_LEVEL_ORDER.flatMap((of, i) => Array.from({ length: 5 }, (_, k) => ({ of, correct: k < [r, u, a][i] }))));
    expect([run(5, 4, 3), run(5, 5, 2), run(5, 3, 3), run(3, 3, 2), run(3, 3, 1)]).toEqual(["mastered", "improving", "improving", "improving", "review"]);
  });
});

describe("chấm và lưu kết quả ngữ pháp", () => {
  it("câu tự điền bỏ qua hoa thường, khoảng trắng, dấu nháy cong, dấu kết câu", () => {
    expect(normalizeAnswer("  Doesn’t   have . ")).toBe("doesn't have");
    expect(normalizeAnswer("Did Minh take this photo ?")).toBe("did minh take this photo");
    expect(normalizeAnswer("...")).toBe("");
  });
  it("tách phần đánh dấu và lấy kết quả tốt nhất", () => {
    expect(markedParts("*Does* he?")).toEqual([["Does", true], [" he?", false]]);
    expect(bestScores([null, "abc", scoreRef("g6-a", "recognition", 2, 4), scoreRef("g6-a", "recognition", 3, 4), scoreRef("g6-a", "application", 0, 4)])).toEqual({ "g6-a": { recognition: { correct: 3, total: 4 }, application: { correct: 0, total: 4 } } });
  });
});
