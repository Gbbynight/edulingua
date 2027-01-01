import { describe, expect, it } from "vitest";
import { BUILDERS, checkPuzzle, PUZZLES, RELATIONS, SETS, type Relation } from "@/lib/comparison";
import { normalizeAnswer } from "@/lib/grammar";
import { SENTENCE_FRAMES, SENTENCE_PUZZLES } from "@/lib/sentence-building";
import grade6 from "../../content/grammar/grade6.json";
import grade7 from "../../content/grammar/grade7.json";
import grade8 from "../../content/grammar/grade8.json";

const en = (set: keyof typeof SETS, rel: Relation, word: string) => SETS[set].compare(rel, word).en.replaceAll("*", "");

describe("ghép câu so sánh", () => {
  it("bốn kiểu so sánh cho từ ngắn, từ dài, từ đặc biệt", () => {
    expect(en("dog", "equal", "big")).toBe("My dog is as big as your dog.");
    expect(en("dog", "lower", "good")).toBe("My dog is not as good as your dog.");
    expect(en("dog", "higher", "intelligent")).toBe("My dog is more intelligent than your dog.");
    expect(en("dog", "top", "funny")).toBe("My dog is the funniest of the three.");
    expect(en("song", "higher", "sad")).toBe("This song is sadder than that one.");
    expect(SETS.dog.compare("lower", "big").note).not.toContain("less");
    expect(SETS.song.compare("lower", "popular").note).toContain("less popular than");
  });
  it("so sánh số lượng: many, fewer với danh từ đếm được; much, less với danh từ không đếm được", () => {
    expect(en("quantity", "equal", "books")).toBe("I have as many books as Lan.");
    expect(en("quantity", "equal", "money")).toBe("I have as much money as Lan.");
    expect(en("quantity", "lower", "homework")).toBe("I don't have as much homework as Lan.");
    expect(en("quantity", "higher", "money")).toBe("I have more money than Lan.");
    expect(en("quantity", "top", "friends")).toBe("I have the most friends in the class.");
    expect(SETS.quantity.compare("lower", "books").note).toContain("fewer books than");
    expect(SETS.quantity.compare("lower", "money").note).toContain("less money than");
  });
  it("so sánh của trạng từ: động từ chia đúng, câu phủ định dùng nguyên thể", () => {
    expect(en("shortAdverbs", "higher", "early")).toBe("Nam gets up earlier than Long.");
    expect(en("shortAdverbs", "lower", "late")).toBe("Nam doesn't go to bed as late as Long.");
    expect(en("shortAdverbs", "top", "hard")).toBe("Nam works the hardest in the class.");
    expect(en("longAdverbs", "equal", "quickly")).toBe("Nam eats as quickly as Long.");
    expect(en("longAdverbs", "higher", "well")).toBe("Nam sings better than Long.");
    expect(en("longAdverbs", "top", "carefully")).toBe("Nam writes the most carefully in the class.");
    expect(SETS.longAdverbs.compare("lower", "clearly").note).toContain("Nam speaks less clearly than Long.");
    expect(SETS.longAdverbs.compare("lower", "well").note).not.toContain("less");
  });
  it("mỗi chuyên đề có bảng và trò ghép câu đều có thật; mọi câu đánh dấu đủ cặp", () => {
    const slugs = [...grade6.topics, ...grade7.topics, ...grade8.topics].map((t) => t.slug);
    expect(Object.keys(BUILDERS)).toEqual(Object.keys(PUZZLES));
    for (const s of Object.keys(BUILDERS)) expect(slugs).toContain(s);
    for (const s of Object.values(SETS)) {
      expect(s.words).toContain(s.first);
      for (const r of RELATIONS) for (const w of s.words) for (const x of [s.compare(r, w).en, s.compare(r, w).vi]) expect(x.split("*").length % 2, x).toBe(1);
    }
  });
  it.each([...Object.values(PUZZLES).flat(), ...SENTENCE_PUZZLES].map((p) => [p.vi, p] as const))("%s: mảnh ghép = đáp án + một từ bẫy", (_, p) => {
    expect([...p.tiles].sort()).toEqual([...p.answer, p.trap].sort());
    expect(p.tiles.filter((t) => /^[A-Z]/.test(t))).toEqual([p.answer[0]]);
    expect(checkPuzzle(p, p.answer).ok).toBe(true);
    expect(checkPuzzle(p, p.tiles)).toEqual({ ok: false, message: p.why });
    expect(checkPuzzle(p, p.answer.slice(1)).message).toContain("thiếu");
    expect(checkPuzzle(p, [...p.answer].reverse()).message).toContain("thứ tự");
  });
  it("cách đặt câu: lời nhắc thứ tự riêng, bảng so câu không trùng đáp án bài tập", () => {
    for (const p of SENTENCE_PUZZLES) expect(checkPuzzle(p, [...p.answer].reverse()).message).not.toContain("so sánh");
    const t = grade6.topics[0];
    expect(t.slug).toBe("building-sentences");
    const answers = [...t.questions, ...grade6.stages[0].review.questions].map((q) => ("options" in q && q.options ? q.options.find((o) => o.id === q.answer)!.text : q.accept![0])).map(normalizeAnswer);
    for (const s of [...SENTENCE_FRAMES.map((f) => f.tiles.map((x) => x[1]).join(" ")), ...SENTENCE_PUZZLES.map((p) => p.answer.join(" "))]) expect(answers).not.toContain(normalizeAnswer(s));
  });
});
