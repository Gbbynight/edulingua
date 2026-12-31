import { describe, expect, it } from "vitest";
import grade6 from "../../content/grammar/grade6.json";
import { bestScores, gradeQuestion, GRAMMAR_LEVEL_ORDER, isChoice, markedParts, normalizeAnswer, scoreRef, toPublic, type GrammarBook } from "@/lib/grammar";

const book = grade6 as unknown as GrammarBook;

describe("học liệu ngữ pháp lớp 6", () => {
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
        expect(Object.keys(q.why).sort(), q.id).toEqual(q.options.map((o) => o.id).filter((o) => o !== q.answer).sort());
        expect(q.options.filter((o) => gradeQuestion(q, o.id).correct).map((o) => o.id), q.id).toEqual([q.answer]);
      } else for (const a of q.accept) expect(gradeQuestion(q, a).correct, q.id).toBe(true);
      expect(gradeQuestion(q, undefined).correct).toBe(false);
      expect(Object.keys(toPublic(q)).filter((k) => !["id", "level", "prompt", "options"].includes(k))).toEqual([]);
    }
    for (const l of GRAMMAR_LEVEL_ORDER) expect(scoreRef(`g${book.grade}-${slug}`, l, 99, 99).length).toBeLessThanOrEqual(80);
  });
});

describe("công thức và biểu đồ của chặng Các thì", () => {
  const topics = book.stages[2].topics.map((slug) => book.topics.find((t) => t.slug === slug)!);
  it.each(topics.map((t) => [t.slug, t] as const))("%s: có biểu đồ, công thức, bài giải mẫu không trùng bài tập", (_, t) => {
    const v = t.visual!;
    expect(v.groups.flatMap((g) => g.rows).length).toBeGreaterThanOrEqual(4);
    expect(v.solved.steps).toHaveLength(3);
    // Câu mẫu không trùng đáp án của bài tập trong chuyên đề và bài ôn tập của chặng
    const shown = [v.solved.answer, ...v.groups.flatMap((g) => g.rows.map((r) => r.example)), ...(v.chart.type === "timeline" ? v.chart.lanes.map((l) => l.example) : [])].map(normalizeAnswer);
    for (const q of [...t.questions, ...book.stages[2].review.questions]) {
      expect(normalizeAnswer(q.prompt)).not.toBe(normalizeAnswer(v.solved.problem));
      for (const a of isChoice(q) ? [q.options.find((o) => o.id === q.answer)!.text] : q.accept) expect(shown, q.id).not.toContain(normalizeAnswer(a));
    }
    for (const s of [v.key.note, v.cases?.note ?? "", ...v.solved.steps.map((x) => x.do), ...v.groups.flatMap((g) => g.rows.map((r) => r.note))]) expect(s.split("*").length % 2, s).toBe(1);
    // Mục đã chuyển thành bảng hoặc biểu đồ không còn lặp lại ở phần lý thuyết
    if (v.cases) expect(t.theory.map((x) => x.title)).not.toContain(v.cases.title);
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
