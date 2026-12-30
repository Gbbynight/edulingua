import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { importExamSchema } from "@/lib/exam-import";
import { isCorrect } from "@/lib/grading";

const load = (code: string) => importExamSchema.parse(JSON.parse(readFileSync(`content/hsg9/${code}.json`, "utf8")));

/** Các bộ lớp 9 mở chế độ "Luyện từng câu": câu nào cũng phải có bản dịch và câu đọc mẫu, bài nào cũng có giải thích chung. */
describe.each([["HSG9-DH01", 24], ["HSG9-NP01", 40], ["HSG9-PA01", 30], ["HSG9-VT01", 18]] as const)("%s", (code, total) => {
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
      if (q.type === "ESSAY") continue; // giáo viên chấm, không có trong chế độ luyện từng câu
      expect(q.speakEn, q.prompt).toBeTruthy();
      expect(q.speakEn, q.prompt).not.toMatch(/_|\[|→/);
      // Câu đọc mẫu phải chứa đáp án đúng
      const right = q.type === "MCQ" ? [q.options![q.correctIndex!]] : q.accepted!;
      expect(right.some((a) => q.speakEn!.toLowerCase().includes(a.replace(/\*\*|\.$/g, "").toLowerCase())), q.prompt).toBe(true);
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
  it.each([[33, "for"], [33, "on"], [38, "has been learning to play"], [38, "Has learnt"], [31, "that we should read"], [40, "'d listened"], [32, "for"], [36, "about"], [31, "that I read"]] as const)("câu %i nhận: %s", (n, g) => expect(ok(n, g)).toBe(true));
  it.each([[33, "about"], [38, "learned"], [31, "to read"], [40, "listened"], [30, "are"]] as const)("câu %i không nhận: %s", (n, g) => expect(ok(n, g)).toBe(false));
});

describe("HSG9-VT01: câu viết nhận các cách trả lời đúng tương đương", () => {
  const q = load("HSG9-VT01").groups.flatMap((g) => g.questions);
  const ok = (n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: q[n - 1].accepted } }, given);
  it.each([[1, "visited my grandparents in Cao Loc"], [2, "for the match to go on"], [4, "the road being slippery"], [6, "had known that"], [7, "were you, I'd apologize"], [7, "were you I would say sorry"], [8, "came upon"], [11, "kept on practicing"], [13, "Since 2015, we have been living in Lang Son."], [13, "Since 2015,we have been living in Lang Son"], [10, "were allowed by the teacher to use"], [16, "Could you tell me where the station is?"]] as const)("câu %i nhận: %s", (n, g) => expect(ok(n, g)).toBe(true));
  it.each([[2, "to continue"], [4, "the road was slippery"], [5, "walking to school than taking"], [6, "knew"], [9, "remember turning off"], [12, "take after"], [16, "Could you tell me where is the station"]] as const)("câu %i không nhận: %s", (n, g) => expect(ok(n, g)).toBe(false));
});

describe("HSG9-PA01: phát âm, trọng âm", () => {
  const groups = load("HSG9-PA01").groups;
  it("từ nào cũng có phiên âm và nghĩa; đáp án rải đều A–D", () => {
    for (const x of groups.flatMap((g) => g.questions)) expect(x.vocabulary?.map((v) => v.term), x.speakEn).toEqual(x.options!.map((o) => o.replaceAll("**", "")));
    for (const g of groups) for (const k of [0, 1, 2, 3]) expect(g.questions.filter((x) => x.correctIndex === k).length).toBeGreaterThanOrEqual(3);
  });
});
