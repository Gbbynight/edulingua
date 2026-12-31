import { describe, expect, it } from "vitest";
import grade6 from "../../content/grammar/grade6.json";
import grade7 from "../../content/grammar/grade7.json";
import grade8 from "../../content/grammar/grade8.json";
import grade9 from "../../content/grammar/grade9.json";
import { bestScores, gradeQuestion, GRAMMAR_LEVEL_ORDER, isChoice, markedParts, normalizeAnswer, scoreRef, testVerdict, toPublic, type GrammarBook } from "@/lib/grammar";

const TENSE_TOPICS: Record<number, string[]> = {
  6: (grade6 as unknown as GrammarBook).stages[2].topics,
  7: ["present-simple", "present-continuous", "present-simple-vs-continuous", "past-simple", "regular-irregular-verbs", "future-simple"],
  8: ["adverbs-frequency", "present-simple-future-schedules", "future-simple", "past-continuous", "past-simple-vs-continuous"],
  9: ["past-simple-review", "past-continuous", "past-simple-vs-continuous", "present-perfect", "present-perfect-vs-past-simple", "perfect-time-markers", "tense-coordinates"],
};

describe.each([grade6, grade7, grade8, grade9] as unknown as GrammarBook[])("học liệu ngữ pháp lớp $grade", (book) => {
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
    // Chuyên đề về thì chuyển một phần lý thuyết sang bảng công thức
    expect(t.theory.length + (t.visual?.groups.length ?? 0) + (t.visual?.cases ? 1 : 0)).toBeGreaterThanOrEqual(4);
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

describe.each([grade7, grade8, grade9] as unknown as GrammarBook[])("bài kiểm tra chuyên đề lớp $grade", (book) => {
  it.each(book.topics.map((t) => [t.slug, t] as const))("%s: 11 câu mỗi mức, 15 câu kiểm tra không trùng câu luyện tập", (_, t) => {
    for (const l of GRAMMAR_LEVEL_ORDER) {
      expect(t.questions.filter((q) => q.level === l)).toHaveLength(11);
      expect(t.questions.filter((q) => q.level === "test" && q.of === l)).toHaveLength(5);
    }
    const text = (q: (typeof t.questions)[number]) => `${q.prompt} ${isChoice(q) ? q.options.map((o) => o.text).sort().join("|") : ""}`;
    expect(new Set(t.questions.map(text)).size).toBe(t.questions.length);
    for (const q of t.questions) expect(q.prompt, q.id).not.toMatch(/ {2}|\n|(?<!\.)\.\.(?!\.)|=>|::/);
  });
  it.each(book.topics.map((t) => [t.slug, t] as const))("%s: vị trí đáp án không đoán được theo quy luật", (_, t) => {
    const keys = [...GRAMMAR_LEVEL_ORDER, "test" as const].map((l) => t.questions.flatMap((q) => (q.level === l && isChoice(q) ? [q.answer] : [])).join(""));
    const all = keys.join("");
    for (const id of "ABCD") {
      const n = all.split(id).length - 1;
      expect(n, `${id} ${keys}`).toBeGreaterThanOrEqual(all.length * 0.1);
      expect(n, `${id} ${keys}`).toBeLessThanOrEqual(all.length * 0.4);
    }
    expect(new Set(keys.slice(0, 3)).size).toBe(3);
    for (const k of keys.slice(0, 3)) expect(keys[3].startsWith(k)).toBe(false);
  });
  it("xếp loại: từ 12 câu và mỗi mức từ 3 câu là đạt", () => {
    const run = (r: number, u: number, a: number) => testVerdict(GRAMMAR_LEVEL_ORDER.flatMap((of, i) => Array.from({ length: 5 }, (_, k) => ({ of, correct: k < [r, u, a][i] }))));
    expect([run(5, 4, 3), run(5, 5, 2), run(5, 3, 3), run(3, 3, 2), run(3, 3, 1)]).toEqual(["mastered", "improving", "improving", "improving", "review"]);
  });
});

describe.each([grade6, grade7, grade8, grade9] as unknown as GrammarBook[])("công thức và biểu đồ của các chuyên đề về thì lớp $grade", (book) => {
  const topics = book.topics.filter((t) => t.visual);
  it("có ở mọi chuyên đề về thì", () => {
    expect(topics.map((t) => t.slug)).toEqual(TENSE_TOPICS[book.grade]);
  });
  it.each(topics.map((t) => [t.slug, t] as const))("%s: có biểu đồ, công thức, bài giải mẫu không trùng bài tập", (_, t) => {
    const v = t.visual!;
    expect(v.groups.flatMap((g) => g.rows).length).toBeGreaterThanOrEqual(4);
    expect(v.solved.steps).toHaveLength(3);
    // Câu mẫu không trùng đáp án của bài tập trong chuyên đề và bài ôn tập của chặng
    const shown = [v.solved.answer, ...v.groups.flatMap((g) => g.rows.map((r) => r.example)), ...(v.chart.type === "timeline" ? v.chart.lanes.map((l) => l.example) : [])].map(normalizeAnswer);
    for (const q of [...t.questions, ...book.stages.flatMap((s) => s.review.questions)]) {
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
    expect(normalizeAnswer("Yes , she does,")).toBe("yes, she does");
    expect(normalizeAnswer("...")).toBe("");
  });
  it("tách phần đánh dấu và lấy kết quả tốt nhất", () => {
    expect(markedParts("*Does* he?")).toEqual([["Does", true], [" he?", false]]);
    expect(bestScores([null, "abc", scoreRef("g6-a", "recognition", 2, 4), scoreRef("g6-a", "recognition", 3, 4), scoreRef("g6-a", "application", 0, 4)])).toEqual({ "g6-a": { recognition: { correct: 3, total: 4 }, application: { correct: 0, total: 4 } } });
  });
});
