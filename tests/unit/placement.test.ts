import { describe, expect, it } from "vitest";
import {
  bandOf,
  buildVocabItems,
  examCodeForGrade,
  gradePlacement,
  mapExamSkill,
  publicPlacement,
  shortMeaning,
  type DictCandidate,
  type PlacementTest,
} from "@/lib/placement";

const dict: DictCandidate[] = [];
const levels = ["A1", "A2", "B1", "B2"];
for (const [li, l] of levels.entries())
  for (let i = 0; i < 8; i++) dict.push({ id: `${l}-${i}`, headword: `word${"abcd"[li]}${"abcdefgh"[i]}`, partOfSpeech: "n.", meaningVi: `nghĩa ${l} số ${i}; nghĩa phụ`, cefr: l });

describe("placement – sinh câu từ vựng từ từ điển", () => {
  const items = buildVocabItems(dict, "seed-1");
  it("3 câu mỗi trình độ A1–B2, 4 phương án khác nhau, có đúng 1 đáp án", () => {
    expect(items).toHaveLength(12);
    for (const l of levels) expect(items.filter((i) => i.cefr === l)).toHaveLength(3);
    for (const i of items) {
      expect(new Set(i.options).size).toBe(4);
      expect(i.options![i.answer.correctIndex!]).toBe(shortMeaning(dict.find((d) => `v-${d.id}` === i.id)!.meaningVi));
      // phương án nhiễu cùng trình độ
      expect(i.options!.every((o) => o.includes(i.cefr!))).toBe(true);
    }
  });
  it("cố định theo hạt giống; khác hạt giống → khác đề", () => {
    expect(buildVocabItems(dict, "seed-1")).toEqual(items);
    expect(buildVocabItems(dict, "seed-2").map((i) => i.id)).not.toEqual(items.map((i) => i.id));
  });
  it("không đủ từ để làm phương án nhiễu → bỏ câu, không bịa", () => {
    expect(buildVocabItems(dict.filter((d) => d.cefr === "A1").slice(0, 3), "s")).toEqual([]);
  });
});

describe("placement – ánh xạ kỹ năng và chọn bộ đề", () => {
  it("map kỹ năng ngân hàng đề HSG; bỏ câu tự luận", () => {
    expect(mapExamSkill("Word form", "TEXT")).toBe("GRAMMAR");
    expect(mapExamSkill("Stress", "MCQ")).toBe("PRONUNCIATION");
    expect(mapExamSkill("Writing", "TEXT")).toBe("WRITING");
    expect(mapExamSkill("Writing", "ESSAY")).toBeNull();
    expect(mapExamSkill("Speaking", "MCQ")).toBeNull();
  });
  it("khối 6–7 dùng đề lớp 6, khối 8–9 dùng đề lớp 8", () => {
    expect(examCodeForGrade(6)).toBe("HSG6-01");
    expect(examCodeForGrade(7)).toBe("HSG6-01");
    expect(examCodeForGrade(9)).toBe("HSG8-01");
    expect(examCodeForGrade(null)).toBe("HSG6-01");
  });
});

const test: PlacementTest = {
  groups: [{ id: "g-listen", skill: "LISTENING", title: "Part 1", instructions: "Nghe", transcript: "A: Hello\nB: Hi", maxPlays: 2 }],
  items: [
    ...buildVocabItems(dict, "seed-1"),
    { id: "l1", skill: "LISTENING", kind: "MCQ", prompt: "Who?", options: ["A", "B"], groupId: "g-listen", answer: { correctIndex: 0 } },
    { id: "g1", skill: "GRAMMAR", kind: "MCQ", prompt: "She ___ .", options: ["go", "goes"], answer: { correctIndex: 1 } },
    { id: "g2", skill: "GRAMMAR", kind: "TEXT", prompt: "happy → ___ness", answer: { accepted: ["happiness"] } },
    { id: "w1", skill: "WRITING", kind: "TEXT", prompt: "Rewrite", answer: { accepted: ["I have lived here for two years."] } },
  ],
};

describe("placement – bản công khai", () => {
  it("không chứa đáp án, phương án đúng hay lời thoại bài nghe", () => {
    const json = JSON.stringify(publicPlacement(test));
    expect(json).not.toContain("correctIndex");
    expect(json).not.toContain("accepted");
    expect(json).not.toContain("happiness");
    expect(json).not.toContain("Hello");
    expect(json).not.toContain("explanationVi");
    expect(publicPlacement(test).groups[0]).toMatchObject({ isListening: true, maxPlays: 2, hasAudioFile: false });
  });
});

describe("placement – chấm và hồ sơ năng lực", () => {
  const vocab = test.items.filter((i) => i.skill === "VOCABULARY");
  const answerVocab = (levelsRight: string[]) =>
    Object.fromEntries(vocab.map((i) => [i.id, levelsRight.includes(i.cefr!) ? i.answer.correctIndex! : (i.answer.correctIndex! + 1) % 4]));

  it("tính đúng từng kỹ năng, dải đánh giá và đánh dấu sơ bộ khi ít câu", () => {
    const { profile } = gradePlacement(test, { ...answerVocab(["A1", "A2"]), l1: 0, g1: 1, g2: " Happiness ", w1: "i have lived here for two years" });
    const by = Object.fromEntries(profile.skills.map((s) => [s.skill, s]));
    expect(by.VOCABULARY).toMatchObject({ correct: 6, total: 12, percent: 50, band: "OK", preliminary: false });
    expect(by.GRAMMAR).toMatchObject({ correct: 2, total: 2, percent: 100, band: "STRONG", preliminary: true });
    expect(by.WRITING.correct).toBe(1);
    expect(profile.vocabLevel).toBe("A2");
    expect(profile.correct).toBe(6 + 1 + 2 + 1);
  });

  it("trình độ từ vựng dừng ở bậc đầu tiên chưa đạt (không nhảy cóc)", () => {
    expect(gradePlacement(test, answerVocab(["A1", "B1", "B2"])).profile.vocabLevel).toBe("A1");
    expect(gradePlacement(test, answerVocab([])).profile.vocabLevel).toBeNull();
  });

  it("bỏ qua phần Nghe: không chấm, không tính vào tổng, ghi rõ bị bỏ qua", () => {
    const { profile, results } = gradePlacement(test, { l1: 1 }, ["LISTENING"]);
    expect(results.some((r) => r.skill === "LISTENING")).toBe(false);
    expect(profile.skills.find((s) => s.skill === "LISTENING")).toBeUndefined();
    expect(profile.skipped).toEqual(["LISTENING"]);
  });

  it("kỹ năng cần ưu tiên: chỉ kỹ năng dưới 50%, thấp nhất trước; bài trống không tạo điểm", () => {
    const { profile } = gradePlacement(test, {});
    expect(profile.correct).toBe(0);
    expect(profile.focus[0]).toBeDefined();
    expect(profile.skills.every((s) => s.percent === 0 && s.band === "WEAK")).toBe(true);
    expect(bandOf(49)).toBe("WEAK");
    expect(bandOf(50)).toBe("OK");
    expect(bandOf(80)).toBe("STRONG");
  });
});
