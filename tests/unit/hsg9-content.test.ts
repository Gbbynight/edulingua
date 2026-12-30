import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { importExamSchema } from "@/lib/exam-import";
import { isCorrect } from "@/lib/grading";

const load = (code: string) => importExamSchema.parse(JSON.parse(readFileSync(`content/hsg9/${code}.json`, "utf8")));

/** Bộ đề 3–22 (mã BD07–BD26): cùng một khuôn 9 bài, 62 câu. */
const NINE_PART_SETS = Array.from({ length: 20 }, (_, i) => `HSG9-BD${String(i + 7).padStart(2, "0")}`);

/** Các bộ lớp 9 mở chế độ "Luyện từng câu": câu nào cũng phải có bản dịch và câu đọc mẫu, bài nào cũng có giải thích chung. */
describe.each([["HSG9-DH01", 24], ["HSG9-NP01", 40], ["HSG9-PA01", 30], ["HSG9-VT01", 18], ["HSG9-BD05", 69], ["HSG9-BD06", 69], ...NINE_PART_SETS.map((c) => [c, 62] as const)] as const)("%s", (code, total) => {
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

describe.each(["HSG9-BD05", "HSG9-BD06", ...NINE_PART_SETS])("%s: đề tổng hợp", (code) => {
  const groups = load(code).groups;
  it("đáp án trắc nghiệm rải đều A–D, không lặp phương án", () => {
    const mcq = groups.flatMap((g) => g.questions).filter((x) => x.type === "MCQ");
    for (const k of [0, 1, 2, 3]) expect(mcq.filter((x) => x.correctIndex === k).length).toBeGreaterThanOrEqual(Math.floor(mcq.length / 4)); // BD05: 39 câu, BD06: 31 câu
    for (const x of mcq) expect(new Set(x.options).size, x.prompt).toBe(4);
  });
  it("mỗi câu trắc nghiệm giải thích đủ ba phương án sai", () => {
    for (const x of groups.flatMap((g) => g.questions)) if (x.type === "MCQ") expect(x.wrongOptions?.map((w) => w.index), x.prompt).toEqual([0, 1, 2, 3].filter((i) => i !== x.correctIndex));
  });
});

describe("HSG9-BD05, BD06: câu tự luận nhận cách trả lời đúng tương đương", () => {
  const ok = (code: string, group: number, n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: load(code).groups[group - 1].questions[n - 1].accepted } }, given);
  it.each([["HSG9-BD05", 9, 1, "tried durian"], ["HSG9-BD05", 9, 2, "not to touch"], ["HSG9-BD05", 9, 3, "have to bring"], ["HSG9-BD05", 9, 5, "you leave now you'll miss"], ["HSG9-BD05", 5, 1, "to apologize"], ["HSG9-BD05", 10, 4, "must've been"], ["HSG9-BD06", 9, 1, "whether I'd locked"], ["HSG9-BD06", 9, 5, "nobody"], ["HSG9-BD06", 10, 3, "'d rather you stayed"], ["HSG9-BD06", 7, 7, "far"], ["HSG9-BD06", 5, 3, "was"]] as const)("%s bài %i câu %i nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(true));
  it.each([["HSG9-BD05", 9, 5, "you don't leave now, you will miss"], ["HSG9-BD05", 10, 3, "had stolen her bicycle"], ["HSG9-BD05", 6, 2, "in"], ["HSG9-BD06", 9, 1, "did I lock"], ["HSG9-BD06", 10, 1, "old enough to ride"], ["HSG9-BD06", 7, 1, "since"], ["HSG9-BD06", 7, 8, "had"]] as const)("%s bài %i câu %i không nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(false));
});

describe("HSG9-BD07–BD16: câu tự luận nhận cách trả lời đúng tương đương", () => {
  const ok = (code: string, group: number, n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: load(code).groups[group - 1].questions[n - 1].accepted } }, given);
  it.each([["HSG9-BD07", 8, 5, "were made to work"], ["HSG9-BD08", 8, 4, "you need any help"], ["HSG9-BD09", 9, 1, "had the dentist take out one of my teeth"], ["HSG9-BD10", 3, 2, "written"], ["HSG9-BD11", 8, 6, "Nam to help her carry"], ["HSG9-BD12", 7, 8, "way"], ["HSG9-BD13", 7, 2, "might"], ["HSG9-BD14", 9, 1, "can't have missed"], ["HSG9-BD15", 7, 4, "their"], ["HSG9-BD16", 8, 1, "of them did"]] as const)("%s bài %i câu %i nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(true));
  it.each([["HSG9-BD07", 2, 7, "farther"], ["HSG9-BD08", 2, 2, "undecided"], ["HSG9-BD09", 8, 3, "should learn"], ["HSG9-BD10", 4, 4, "during"], ["HSG9-BD12", 8, 1, "although the shoes are"], ["HSG9-BD15", 8, 2, "although he is"], ["HSG9-BD16", 8, 3, "don't park"]] as const)("%s bài %i câu %i không nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(false));
  it("câu có hai chỗ trống không để lộ đáp án của chỗ trống kia", () => {
    expect(load("HSG9-BD11").groups[6].questions[0].prompt).toContain("(2) …");
  });
});

describe("HSG9-BD17–BD26: câu tự luận nhận cách trả lời đúng tương đương", () => {
  const ok = (code: string, group: number, n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: load(code).groups[group - 1].questions[n - 1].accepted } }, given);
  it.each([["HSG9-BD17", 8, 5, "him on playing"], ["HSG9-BD18", 4, 4, "out"], ["HSG9-BD19", 9, 1, "on the verge of giving"], ["HSG9-BD20", 8, 4, "but cry"], ["HSG9-BD21", 9, 5, "jump to conclusions"], ["HSG9-BD22", 7, 6, "to"], ["HSG9-BD23", 8, 5, "the fact that he strongly dislikes"], ["HSG9-BD24", 9, 5, "only I'd followed"], ["HSG9-BD25", 9, 4, "makes up stories"], ["HSG9-BD26", 8, 1, "though it looks"]] as const)("%s bài %i câu %i nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(true));
  it.each([["HSG9-BD17", 8, 6, "had repaired"], ["HSG9-BD19", 8, 4, "Hoa thought"], ["HSG9-BD20", 2, 2, "industrial"], ["HSG9-BD21", 8, 5, "a surprising news"], ["HSG9-BD22", 8, 3, "you didn't tell"], ["HSG9-BD23", 2, 6, "beneficiary"], ["HSG9-BD24", 2, 7, "social"], ["HSG9-BD25", 3, 5, "get"], ["HSG9-BD26", 8, 5, "there was"]] as const)("%s bài %i câu %i không nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(false));
});
