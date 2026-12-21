import { describe, expect, it } from "vitest";
import { buildPassport, GUIDE_STAMP_MIN_TOTAL, localLessonMetaSchema, rubricSchema, rubricTotal } from "@/lib/discover";
import { DISCOVER_LESSONS } from "@/server/db/seed-data/discover-lang-son";
import { parseStory } from "@/lib/story-text";

describe("Discover Lang Son – 5 bài mẫu", () => {
  it("đủ 5 bài theo yêu cầu, slug riêng tiền tố ls-", () => {
    expect(DISCOVER_LESSONS.map((l) => l.title)).toEqual(["Welcome to Hung Son", "A Bowl of Grass Jelly", "A Postcard from Bac Son", "Following the Festival", "More Than a Song"]);
    for (const l of DISCOVER_LESSONS) expect(l.slug).toMatch(/^ls-[a-z0-9-]+$/);
  });
  for (const l of DISCOVER_LESSONS) {
    describe(l.slug, () => {
      const sentences = parseStory(l.body).sentences.map((s) => s.text);
      it("thông tin địa phương hợp lệ; bài có thông tin thực tế phải có nguồn", () => {
        expect(() => localLessonMetaSchema.parse(l.meta)).not.toThrow();
        if (l.meta.kind !== "school-life") expect(l.meta.sources.length).toBeGreaterThan(0);
        expect(Object.keys(l.meta.tourGuide.models).length).toBeGreaterThanOrEqual(2);
      });
      it("bản dịch đúng số câu", () => {
        expect(l.translations).toHaveLength(sentences.length);
      });
      it("đáp án hợp lệ; mọi dẫn chứng là câu có thật trong bài", () => {
        const body = l.body.replace(/\s+/g, " ");
        for (const q of [...l.exercises.comprehension, ...l.exercises.vocabulary]) {
          if (q.kind === "MCQ") expect(q.answer).toBeLessThan(q.options.length);
          expect(q.evidence, q.id).toBeTruthy();
          expect(body.includes(q.evidence!), `${q.id}: ${q.evidence}`).toBe(true);
        }
      });
    });
  }
  it("không khẳng định điều nguồn không nói: bài lễ hội không ghi ngày rước về", () => {
    const f = DISCOVER_LESSONS.find((l) => l.slug === "ls-following-the-festival")!;
    expect(f.body).not.toMatch(/returns? on the twenty-seventh/i);
    expect(f.body).toMatch(/festival ends on the twenty-seventh/);
  });
});

describe("Hộ chiếu khám phá – quy tắc đóng dấu", () => {
  const lessons = [
    { slug: "a", placeKey: "pa", placeName: "A", keywords: ["valley", "View"] },
    { slug: "b", placeKey: "pb", placeName: "B", keywords: ["temple"] },
  ];
  it("chỉ mở trang / chưa hoàn thành → không có dấu nào, 0%", () => {
    const p = buildPassport({ lessons, completedSlugs: new Set(), talks: new Map(), notebookWords: new Set() });
    expect(p.stamps).toBe(0);
    expect(p.percent).toBe(0);
    expect(p.stops.every((s) => !s.explored && s.guide === "none")).toBe(true);
  });
  it("hoàn thành bài → dấu Khám phá; nộp bài nói chưa chấm → chờ, chưa có dấu", () => {
    const p = buildPassport({ lessons, completedSlugs: new Set(["a"]), talks: new Map([["a", [{ reviewed: false, total: null }]]]), notebookWords: new Set() });
    expect(p.stops[0]).toMatchObject({ explored: true, guide: "pending" });
    expect(p.stamps).toBe(1);
    expect(p.percent).toBe(25);
  });
  it(`dấu Hướng dẫn viên khi giáo viên chấm tổng ≥ ${GUIDE_STAMP_MIN_TOTAL}/25; thấp hơn → nói lại`, () => {
    const low = buildPassport({ lessons, completedSlugs: new Set(), talks: new Map([["b", [{ reviewed: true, total: GUIDE_STAMP_MIN_TOTAL - 1 }]]]), notebookWords: new Set() });
    expect(low.stops[1].guide).toBe("retry");
    const ok = buildPassport({ lessons, completedSlugs: new Set(), talks: new Map([["b", [{ reviewed: true, total: 10 }, { reviewed: true, total: GUIDE_STAMP_MIN_TOTAL }]]]), notebookWords: new Set() });
    expect(ok.stops[1].guide).toBe("stamped");
    expect(ok.guides).toBe(1);
  });
  it("đếm từ của bài đã lưu vào sổ từ (không phân biệt hoa thường)", () => {
    const p = buildPassport({ lessons, completedSlugs: new Set(), talks: new Map(), notebookWords: new Set(["view", "temple", "apple"]) });
    expect(p.wordsSaved).toBe(2);
    expect(p.wordsTotal).toBe(3);
  });
});

describe("Rubric bài nói", () => {
  it("5 tiêu chí 1–5, tổng tối đa 25", () => {
    const r = rubricSchema.parse({ content: 5, vocabulary: 4, grammar: 3, pronunciation: 4, fluency: 5 });
    expect(rubricTotal(r)).toBe(21);
    expect(() => rubricSchema.parse({ content: 6, vocabulary: 4, grammar: 3, pronunciation: 4, fluency: 5 })).toThrow();
    expect(() => rubricSchema.parse({ content: 5 })).toThrow();
  });
});
