import { existsSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { importExamSchema, questionHash } from "@/lib/exam-import";
import { isCorrect } from "@/lib/grading";

const load = (code: string) => importExamSchema.parse(JSON.parse(readFileSync(`content/hsg9/${code}.json`, "utf8")));

/** Bộ đề 3–100 (mã BD07–BD104): cùng một khuôn. Mọi Bộ đề lớp 9 có 2 bài nghe, 11 câu ở đầu đề. */
const NINE_PART_SETS = Array.from({ length: 98 }, (_, i) => `HSG9-BD${String(i + 7).padStart(2, "0")}`);
/** 20 chuyên đề Ngữ âm (200 bài × 5 câu), dựng từ content/hsg9/src/phonetics.json. */
const PHONETIC_SETS = Array.from({ length: 20 }, (_, i) => `HSG9-PA${String(i + 2).padStart(2, "0")}`);
const LISTENING_SETS = ["HSG9-BD05", "HSG9-BD06", ...NINE_PART_SETS];

/** Các bộ lớp 9 mở chế độ "Luyện từng câu": câu nào cũng phải có bản dịch và câu đọc mẫu, bài nào cũng có giải thích chung. */
describe.each([["HSG9-DH01", 24], ["HSG9-NP01", 40], ["HSG9-PA01", 30], ["HSG9-VT01", 18], ["HSG9-BD05", 80], ["HSG9-BD06", 80], ...PHONETIC_SETS.map((c) => [c, 50] as const), ...NINE_PART_SETS.map((c) => [c, 73] as const)] as const)("%s", (code, total) => {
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

describe("HSG9-PA02–PA21: 200 bài Ngữ âm", () => {
  type Source = { lessons: { t: "P" | "S"; k: number; w: string[] }[][] }[];
  const source = JSON.parse(readFileSync("content/hsg9/src/phonetics.json", "utf8")) as Source;
  const tips = readFileSync("content/hsg9/src/phonetics_tips.py", "utf8");
  /** Âm tiết mang dấu ˈ, đếm theo phiên âm. */
  const stressOf = (ipa: string) => (ipa.slice(0, ipa.indexOf("ˈ")).match(/[iuɑɔɜ]ː|[aeɔ]ɪ|[aə]ʊ|[ɪeʊ]ə|[ɪeæɒʌʊəiu]/g)?.length ?? 0) + 1;
  it.each(PHONETIC_SETS.map((c, i) => [c, i] as const))("%s: 10 bài, mỗi bài 5 câu, mỗi câu đúng một từ khác", (code, i) => {
    const groups = load(code).groups;
    expect(groups.map((g) => g.questions.length)).toEqual(Array(10).fill(5));
    groups.forEach((g, n) => {
      const used = g.questions.flatMap((x) => x.options!.map((o) => o.replaceAll("**", "").toLowerCase()));
      expect(new Set(used).size, `${code} bài ${n + 1}: không lặp từ`).toBe(20);
      for (const a of [0, 1, 2, 3]) expect(g.questions.some((x) => x.correctIndex === a), `${code} bài ${n + 1}: đáp án rải A–D`).toBe(true);
      g.questions.forEach((x, m) => {
        const s = source[i].lessons[n][m];
        const rows = s.w.map((w) => w.split("|"));
        expect(x.options, "chạy lại build_phonetics.py").toEqual(rows.map((r) => r[0]));
        expect(x.correctIndex).toBe(s.k);
        expect(x.vocabulary?.map((v) => v.note)).toEqual(rows.map((r) => `/${r[1]}/`));
        expect(x.vocabulary?.map((v) => v.meaningVi)).toEqual(rows.map((r) => r[3]));
        for (const rule of x.grammar ?? []) expect(tips, "chạy lại build_phonetics.py").toContain(rule);
        if (s.t === "S") {
          expect(x.whyCorrect).toContain(rows[s.k][5]);
          for (const r of rows) expect(r[1], r[0]).toContain("ˈ");
        }
        const rest = rows.filter((_, j) => j !== s.k).map((r) => r[2]);
        expect(new Set(rest).size, x.speakEn).toBe(1);
        expect(rows[s.k][2], x.speakEn).not.toBe(rest[0]);
        for (const r of rows) {
          if (s.t === "S") expect(stressOf(r[1]), r[0]).toBe(Number(r[2]));
          else if (r[2] !== "-") expect(r[1].replace("ˈ", ""), r[0]).toContain(r[2]);
        }
      });
    });
  });
  it("bốn chuyên đề Vào đề đúng cấu trúc đề tỉnh: 2 câu phát âm, 3 câu trọng âm", () => {
    for (const code of PHONETIC_SETS.slice(16)) for (const g of load(code).groups) expect(g.questions.map((x) => x.section)).toEqual(["Phát âm", "Phát âm", "Trọng âm", "Trọng âm", "Trọng âm"]);
  });
});

describe.each(["HSG9-BD05", "HSG9-BD06", ...NINE_PART_SETS])("%s: đề tổng hợp", (code) => {
  const groups = load(code).groups;
  it("đáp án trắc nghiệm rải đều A–D, không lặp phương án", () => {
    const mcq = groups.flatMap((g) => g.questions).filter((x) => x.type === "MCQ");
    for (const k of [0, 1, 2, 3]) expect(mcq.filter((x) => x.correctIndex === k).length).toBeGreaterThanOrEqual(Math.floor(mcq.length / 4));
    for (const x of mcq) expect(new Set(x.options).size, x.prompt).toBe(4);
  });
  it("mỗi câu trắc nghiệm giải thích đủ ba phương án sai", () => {
    for (const x of groups.flatMap((g) => g.questions)) if (x.type === "MCQ") expect(x.wrongOptions?.map((w) => w.index), x.prompt).toEqual([0, 1, 2, 3].filter((i) => i !== x.correctIndex));
  });
});

describe("HSG9-BD05, BD06: câu tự luận nhận cách trả lời đúng tương đương", () => {
  const ok = (code: string, group: number, n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: load(code).groups[group - 1].questions[n - 1].accepted } }, given);
  it.each([["HSG9-BD05", 11, 1, "tried durian"], ["HSG9-BD05", 11, 2, "not to touch"], ["HSG9-BD05", 11, 3, "have to bring"], ["HSG9-BD05", 11, 5, "you leave now you'll miss"], ["HSG9-BD05", 7, 1, "to apologize"], ["HSG9-BD05", 12, 4, "must've been"], ["HSG9-BD06", 11, 1, "whether I'd locked"], ["HSG9-BD06", 11, 5, "nobody"], ["HSG9-BD06", 12, 3, "'d rather you stayed"], ["HSG9-BD06", 9, 7, "far"], ["HSG9-BD06", 7, 3, "was"]] as const)("%s bài %i câu %i nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(true));
  it.each([["HSG9-BD05", 11, 5, "you don't leave now, you will miss"], ["HSG9-BD05", 12, 3, "had stolen her bicycle"], ["HSG9-BD05", 8, 2, "in"], ["HSG9-BD06", 11, 1, "did I lock"], ["HSG9-BD06", 12, 1, "old enough to ride"], ["HSG9-BD06", 9, 1, "since"], ["HSG9-BD06", 9, 8, "had"]] as const)("%s bài %i câu %i không nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(false));
});

describe("HSG9-BD07–BD16: câu tự luận nhận cách trả lời đúng tương đương", () => {
  const ok = (code: string, group: number, n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: load(code).groups[group - 1].questions[n - 1].accepted } }, given);
  it.each([["HSG9-BD07", 10, 5, "were made to work"], ["HSG9-BD08", 10, 4, "you need any help"], ["HSG9-BD09", 11, 1, "had the dentist take out one of my teeth"], ["HSG9-BD10", 5, 2, "written"], ["HSG9-BD11", 10, 6, "Nam to help her carry"], ["HSG9-BD12", 9, 8, "way"], ["HSG9-BD13", 9, 2, "might"], ["HSG9-BD14", 11, 1, "can't have missed"], ["HSG9-BD15", 9, 4, "their"], ["HSG9-BD16", 10, 1, "of them did"]] as const)("%s bài %i câu %i nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(true));
  it.each([["HSG9-BD07", 4, 7, "farther"], ["HSG9-BD08", 4, 2, "undecided"], ["HSG9-BD09", 10, 3, "should learn"], ["HSG9-BD10", 6, 4, "during"], ["HSG9-BD12", 10, 1, "although the shoes are"], ["HSG9-BD15", 10, 2, "although he is"], ["HSG9-BD16", 10, 3, "don't park"]] as const)("%s bài %i câu %i không nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(false));
  it("câu có hai chỗ trống không để lộ đáp án của chỗ trống kia", () => {
    expect(load("HSG9-BD11").groups[8].questions[0].prompt).toContain("(2) …");
  });
});

describe("HSG9-BD17–BD26: câu tự luận nhận cách trả lời đúng tương đương", () => {
  const ok = (code: string, group: number, n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: load(code).groups[group - 1].questions[n - 1].accepted } }, given);
  it.each([["HSG9-BD17", 10, 5, "him on playing"], ["HSG9-BD18", 6, 4, "out"], ["HSG9-BD19", 11, 1, "on the verge of giving"], ["HSG9-BD20", 10, 4, "but cry"], ["HSG9-BD21", 11, 5, "jump to conclusions"], ["HSG9-BD22", 9, 6, "to"], ["HSG9-BD23", 10, 5, "the fact that he strongly dislikes"], ["HSG9-BD24", 11, 5, "only I'd followed"], ["HSG9-BD25", 11, 4, "makes up stories"], ["HSG9-BD26", 10, 1, "though it looks"]] as const)("%s bài %i câu %i nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(true));
  it.each([["HSG9-BD17", 10, 6, "had repaired"], ["HSG9-BD19", 10, 4, "Hoa thought"], ["HSG9-BD20", 4, 2, "industrial"], ["HSG9-BD21", 10, 5, "a surprising news"], ["HSG9-BD22", 10, 3, "you didn't tell"], ["HSG9-BD23", 4, 6, "beneficiary"], ["HSG9-BD24", 4, 7, "social"], ["HSG9-BD25", 5, 5, "get"], ["HSG9-BD26", 10, 5, "there was"]] as const)("%s bài %i câu %i không nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(false));
});

describe("HSG9-BD27–BD36: câu tự luận nhận cách trả lời đúng tương đương", () => {
  const ok = (code: string, group: number, n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: load(code).groups[group - 1].questions[n - 1].accepted } }, given);
  it.each([["HSG9-BD27", 11, 5, "do not hesitate to ask"], ["HSG9-BD28", 11, 1, "needs to be cleaned"], ["HSG9-BD29", 10, 4, "having broken the window"], ["HSG9-BD30", 10, 1, "cannot have written"], ["HSG9-BD31", 10, 2, "that we should visit"], ["HSG9-BD32", 11, 5, "no point calling"], ["HSG9-BD33", 10, 2, "him against going out"], ["HSG9-BD34", 11, 4, "don't have anything in common"], ["HSG9-BD35", 11, 3, "tried their best to"], ["HSG9-BD36", 11, 5, "'d rather stay"]] as const)("%s bài %i câu %i nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(true));
  it.each([["HSG9-BD27", 10, 6, "the boy stopped"], ["HSG9-BD28", 10, 2, "told Hoa"], ["HSG9-BD29", 5, 1, "plays"], ["HSG9-BD30", 11, 2, "worth to mend"], ["HSG9-BD31", 5, 3, "impassible"], ["HSG9-BD32", 10, 4, "more water"], ["HSG9-BD33", 10, 6, "moved to"], ["HSG9-BD34", 5, 2, "their"], ["HSG9-BD35", 5, 2, "broken"], ["HSG9-BD36", 10, 2, "how much was the kite"]] as const)("%s bài %i câu %i không nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(false));
});

describe("HSG9-BD37–BD46: câu tự luận nhận cách trả lời đúng tương đương", () => {
  const ok = (code: string, group: number, n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: load(code).groups[group - 1].questions[n - 1].accepted } }, given);
  it.each([["HSG9-BD39", 11, 1, "denied that he had touched"], ["HSG9-BD40", 11, 5, "had a mechanic check our car"], ["HSG9-BD41", 10, 1, "played the violin in"], ["HSG9-BD42", 10, 2, "cannot have been"], ["HSG9-BD43", 10, 6, "case you might need"], ["HSG9-BD44", 10, 1, "you have"], ["HSG9-BD45", 10, 3, "could have"], ["HSG9-BD46", 10, 6, "impossible"]] as const)("%s bài %i câu %i nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(true));
  it.each([["HSG9-BD39", 10, 1, "first"], ["HSG9-BD40", 10, 5, "more slowly"], ["HSG9-BD41", 10, 2, "you can enter"], ["HSG9-BD42", 11, 2, "accustomed to eat"], ["HSG9-BD43", 11, 1, "no intention to lend"], ["HSG9-BD44", 10, 4, "the guide stopped"], ["HSG9-BD45", 10, 4, "we have heard"], ["HSG9-BD46", 10, 4, "take off"]] as const)("%s bài %i câu %i không nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(false));
});

describe("HSG9-BD47–BD56: câu tự luận nhận cách trả lời đúng tương đương", () => {
  const ok = (code: string, group: number, n: number, given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: load(code).groups[group - 1].questions[n - 1].accepted } }, given);
  it.each([["HSG9-BD48", 11, 2, "arrive at a decision"], ["HSG9-BD49", 10, 5, "With"], ["HSG9-BD50", 11, 4, "his heart set on"], ["HSG9-BD51", 10, 6, "that I cannot lift"], ["HSG9-BD52", 10, 4, "there is an"], ["HSG9-BD53", 10, 2, "sharp drop in"], ["HSG9-BD54", 9, 8, "because"], ["HSG9-BD55", 10, 3, "the fact that her French was poor"], ["HSG9-BD56", 11, 5, "will likely see"]] as const)("%s bài %i câu %i nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(true));
  it.each([["HSG9-BD49", 11, 2, "prevented us to"], ["HSG9-BD50", 10, 1, "I understood"], ["HSG9-BD51", 10, 3, "you to park"], ["HSG9-BD52", 10, 2, "hard it rained"], ["HSG9-BD53", 10, 5, "to help"], ["HSG9-BD54", 10, 5, "we had left"], ["HSG9-BD55", 10, 4, "to drive"], ["HSG9-BD56", 11, 4, "has no intention to sell"]] as const)("%s bài %i câu %i không nhận: %s", (c, g, n, a) => expect(ok(c, g, n, a)).toBe(false));
});

describe.each(LISTENING_SETS)("%s: phần Nghe", (code) => {
  const [a, b, ...rest] = load(code).groups;
  it("hai bài nghe đứng đầu đề, có lời bài nghe và file nghe", () => {
    expect([a.part, b.part]).toEqual(["LISTENING", "LISTENING"]);
    expect(rest.some((g) => g.part === "LISTENING")).toBe(false);
    [a, b].forEach((g, i) => {
      expect(g.audioUrl).toBe(`/audio/hsg9/${code}-${i + 1}.mp3`);
      expect(existsSync(`public${g.audioUrl}`)).toBe(true);
      expect(statSync(`public${g.audioUrl}`).size).toBeGreaterThan(200_000);
    });
    expect([a.questions.length, b.questions.length]).toEqual([5, 6]);
  });
  it("từ cần điền có trong lời bài nghe, theo đúng thứ tự nghe", () => {
    const said = b.transcript!.toLowerCase();
    let from = 0;
    for (const q of b.questions) {
      const at = Math.min(...q.accepted!.map((x) => said.indexOf(x.toLowerCase(), from)).filter((i) => i >= 0));
      expect(at, q.prompt).toBeLessThan(Infinity);
      from = at;
    }
  });
  it("câu trích trong phần giải thích đúng nguyên văn lời bài nghe", () => {
    const said = [a, b].map((g) => g.transcript!.split("\n").map((l) => l.slice(l.indexOf(": ") + 2)).join(" ").toLowerCase());
    [a, b].forEach((g, i) => {
      for (const q of g.questions) for (const m of q.whyCorrect.matchAll(/“([^”]+)”/g)) for (const part of m[1].split("…")) expect(said[i], q.prompt).toContain(part.trim().toLowerCase().replace(/[.,]$/, ""));
    });
  });
});

it("không có hai câu trùng nhau trong mọi đề lớp 9", () => {
  const seen = new Map<string, string>();
  for (const code of ["HSG9-DH01", "HSG9-NP01", "HSG9-PA01", "HSG9-VT01", ...PHONETIC_SETS, ...LISTENING_SETS])
    for (const q of load(code).groups.flatMap((g) => g.questions)) {
      const h = questionHash(q);
      expect(seen.get(h), `${code}: ${q.prompt}`).toBeUndefined();
      seen.set(h, code);
    }
});
