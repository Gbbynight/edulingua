import { describe, expect, it } from "vitest";
import { countWords, gradeStoryExercises, keywordsUsed, publicExercises } from "@/lib/story-exercises";
import { STORY_EXERCISES } from "@/server/db/seed-data/story-exercises";
import { STORY_BODIES } from "@/server/db/seed-data/story-bodies";

const ex = STORY_EXERCISES["the-clever-crow"];

describe("bài tập truyện", () => {
  it("đủ 5 truyện: 5 câu đọc hiểu, 4 câu từ vựng, phần kể lại; id không trùng, đáp án hợp lệ, vị trí đáp án đa dạng", () => {
    expect(Object.keys(STORY_EXERCISES).sort()).toEqual(Object.keys(STORY_BODIES).sort());
    for (const [slug, e] of Object.entries(STORY_EXERCISES)) {
      expect(e.comprehension, slug).toHaveLength(5);
      expect(e.vocabulary, slug).toHaveLength(4);
      const ids = [...e.comprehension, ...e.vocabulary].map((i) => i.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const i of [...e.comprehension, ...e.vocabulary]) {
        if (i.kind === "MCQ") expect(i.answer).toBeLessThan(i.options.length);
        else expect(i.accepted.length).toBeGreaterThan(0);
        expect(i.explanationVi.length).toBeGreaterThan(5);
      }
      expect(new Set(e.comprehension.map((c) => c.answer)).size, slug).toBeGreaterThan(1);
      expect(e.retell.keywords.length).toBeGreaterThan(3);
    }
  });
  it("không gửi đáp án xuống trình duyệt", () => {
    const p = JSON.stringify(publicExercises(ex));
    expect(p).not.toMatch(/"answer"|"accepted"|explanationVi/);
    expect(publicExercises(ex).vocabulary[1]).toMatchObject({ kind: "GAP", hintVi: "với tới" });
  });
  it("chấm: trắc nghiệm theo chỉ số, điền từ không phân biệt hoa thường/khoảng trắng; bỏ trống = sai", () => {
    const r = gradeStoryExercises(ex, { c1: 1, c2: "2", c3: 3, v2: "  Reach ", v4: "UP." });
    expect(r.maxScore).toBe(9);
    expect(r.score).toBe(4);
    expect(r.results.find((x) => x.id === "c3")).toMatchObject({ correct: false, given: 3, expected: "The water was too low." });
    expect(r.results.find((x) => x.id === "c4")).toMatchObject({ correct: false, given: null });
    expect(gradeStoryExercises(ex, { c1: 99 }).results[0].given).toBeNull();
  });
  it("đếm từ & từ khóa gợi ý đã dùng", () => {
    expect(countWords("The crow wasn't thirsty any more.")).toBe(6);
    expect(keywordsUsed("He found a pitcher and dropped stones.", ex.retell.keywords)).toEqual(["pitcher", "stones"]);
  });
});
