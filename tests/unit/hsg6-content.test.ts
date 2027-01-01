import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { describeIssues, findDuplicates, importExamSchema } from "@/lib/exam-import";
import { classifyExamSet } from "@/lib/exam-category";
import { isCorrect, normalizeText } from "@/lib/grading";

const dir = path.resolve(__dirname, "../../content/hsg6");
type RawGroup = { part: string; questions: { accepted: string[] }[] };
/** Các bài viết của bộ đề, không tính hai bài Nghe đặt ở đầu đề. Số bài trong kiểm thử chấm tự luận đếm theo danh sách này. */
const written = (n: string) => (JSON.parse(readFileSync(path.join(dir, `HSG6-BD${n}.json`), "utf8")).groups as RawGroup[]).filter((g) => g.part !== "LISTENING");
const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();

describe("Bộ đề HSG lớp 6 (content/hsg6)", () => {
  const seen = new Map<string, string>();
  it.each(files)("%s: đúng khuôn, đủ giải thích – dịch – phát âm – tổng kết, không trùng câu", (file) => {
    const raw = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
    const parsed = importExamSchema.safeParse(raw);
    expect(parsed.success ? [] : describeIssues(parsed.error)).toEqual([]);
    if (!parsed.success) return;
    const exam = parsed.data;
    expect(`${exam.code}.json`).toBe(file);
    const { keep, duplicates } = findDuplicates(exam, seen);
    expect(duplicates).toEqual([]);
    keep.forEach((k) => seen.set(k.hash, `${exam.code} câu ${k.position}`));
    for (const g of exam.groups) {
      expect(g.summaryVi, g.title).toBeTruthy();
      if (g.passage) expect(g.passageVi, g.title).toBeTruthy();
      for (const q of g.questions) {
        if (q.type === "ESSAY") continue;
        expect(q.translationVi, q.prompt).toBeTruthy();
        expect(q.speakEn, q.prompt).toBeTruthy();
        expect(q.speakEn, q.prompt).not.toMatch(/_|\*|→|\/ /);
        // Câu có chỗ trống: câu để nghe phải chứa đáp án
        if (/___/.test(q.prompt) && q.type === "MCQ")
          for (const part of q.options![q.correctIndex!].split(" / ")) expect(normalizeText(q.speakEn!), q.prompt).toContain(normalizeText(part));
      }
    }
    const n = (p: string) => exam.groups.filter((g) => g.part === p).reduce((s, g) => s + g.questions.length, 0);
    expect(classifyExamSet({ listening: n("LISTENING"), language: n("LANGUAGE"), reading: n("READING"), writing: n("WRITING"), phonetics: 0 }, exam.title)).toBe("BO_DE");
  });
});

/** Nguyên tắc: tự luận nhận đủ các cách trả lời đúng tương đương, không nhận câu sai hoặc mất thông tin. */
describe("Chấm tự luận Bộ đề 1–2", () => {
    const ok = (n: string, bai: number, cau: number, given: string) => {
    const q = written(n)[bai - 1].questions[cau - 1];
    return isCorrect({ id: "q", type: "TEXT", points: 1, answer: { accepted: q.accepted } }, given);
  };
  it.each([
    ["01", 6, 4, "What's the colour of his hair"], ["01", 6, 9, "What does a bowl of noodles cost?"], ["01", 8, 1, "Miss Hoa lives"], ["01", 8, 5, "She goes to school on a motorbike"],
    ["01", 8, 8, "going → goes"], ["01", 9, 9, "tomorrow, we're going to visit my aunt."], ["02", 6, 6, "They'll visit their grandparents next Sunday."],
    ["02", 6, 9, "is taller than"], ["02", 8, 2, "Who plays volleyball with Mai?"], ["02", 8, 5, "How long will he stay in Da Lat?"], ["01", 8, 1, "lives in a small flat"], ["01", 8, 8, "In the afternoon she often goes to the library"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["01", 3, 6, "I'm watering"], ["01", 3, 8, "it is going to rain"], ["01", 8, 8, "she goes"], ["01", 8, 1, "live in"], ["01", 9, 5, "Let us go swimming this afternoon."],
    ["02", 8, 8, "What color is the sky?"], ["02", 8, 7, "How much is it?"], ["02", 6, 9, "more taller"], ["02", 8, 5, "How often is he going to stay in Da Lat?"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
});

describe("Chấm tự luận Bộ đề 3–5", () => {
  const ok = (n: string, bai: number, cau: number, given: string) => {
    const q = written(n)[bai - 1].questions[cau - 1];
    return isCorrect({ id: "q", type: "TEXT", points: 1, answer: { accepted: q.accepted } }, given);
  };
  it.each([
    ["03", 10, 1, "There're many flowers behind our house."], ["03", 10, 3, "My aunt's a nurse in a big hospital."], ["03", 4, 2, "Does...go"], ["03", 6, 7, "I would like a bottle of milk please."],
    ["03", 6, 10, "a lot of water"], ["03", 11, 1, "Hoa's going to the supermarket to buy vegetables now"], ["03", 11, 5, "She'd like one dozen eggs and a kilo of beef."],
    ["04", 3, 5, "Are skipping"], ["04", 6, 4, "not as tall as Nam"], ["05", 1, 2, "fit"], ["05", 2, 10, "She'll visit her grandparents next week."], ["05", 5, 4, "taller than anybody else in my family"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["03", 4, 1, "He is repairing"], ["03", 6, 4, "car new"], ["04", 6, 4, "taller than Nam"], ["04", 3, 8, "goes"], ["05", 2, 10, "going visit"], ["05", 4, 1, "on"], ["05", 9, 11, "careful"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
});

describe("Chấm tự luận Bộ đề 6–8", () => {
  const ok = (n: string, bai: number, cau: number, given: string) => {
    const q = written(n)[bai - 1].questions[cau - 1];
    return isCorrect({ id: "q", type: "TEXT", points: 1, answer: { accepted: q.accepted } }, given);
  };
  it.each([
    ["06", 7, 9, "a pupil of Mr Nam"], ["06", 8, 1, "There's"], ["06", 8, 9, "What's"], ["08", 6, 4, "flies her kite on the hill"], ["06", 9, 7, "There are a lot of beautiful beaches in Vietnam"], ["06", 10, 6, "Tomorrow, why don't we visit the cave?"], ["06", 10, 8, "Between the bank and the school is the bookstore"],
    ["07", 4, 3, "not play chess this evening"], ["07", 4, 7, "me half an hour every day to do my homework"], ["08", 3, 5, "When do you have Maths?"], ["08", 6, 1, "In spring it often rains."], ["08", 6, 4, "In autumn she flies her kite on the hill"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["15", 7, 6, "are"], ["15", 9, 5, "No, there isn't"], ["15", 11, 2, "How many kilos of potatoes does your mother need"], ["16", 1, 3, "the deepest lake in this area"], ["16", 2, 1, "How often does he read the news?"], ["17", 1, 1, "is never"], ["17", 7, 1, "The library is next to our classroom"], ["17", 9, 2, "hot for me to eat"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["15", 3, 4, "cloud"], ["15", 4, 3, "Can rides"], ["16", 9, 7, "usually"], ["17", 1, 7, "gooses"], ["17", 9, 2, "hot for me to eat it"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
  it.each([
    ["30", 5, 4, "Who's winning?"], ["30", 6, 3, "Two kilos of rice and a half kilo of fish, please."], ["30", 6, 7, "Here's the money"], ["30", 11, 5, "shop owner"], ["30", 11, 7, "to 8"], ["31", 3, 5, "She's going to listen to music and read a book"], ["31", 4, 8, "harder than maths"], ["31", 6, 8, "How far is it from Hanoi to Vinh"], ["31", 7, 8, "are looking"], ["31", 9, 5, "are living"], ["31", 9, 6, "lots of"], ["31", 12, 2, "It has 3 floors and 24 classrooms"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["30", 5, 4, "Who wins"], ["30", 10, 5, "loafs"], ["31", 4, 5, "we eat out tonight"], ["31", 7, 6, "eating"], ["31", 9, 6, "a little"], ["31", 9, 8, "wide"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
  it.each([
    ["27", 3, 4, "to close"], ["27", 4, 6, "5th"], ["27", 5, 3, "They have dinner at half past six"], ["27", 7, 2, "short, curly hair"], ["27", 8, 2, "is your brother"], ["27", 10, 6, "Which is faster, a train or a car?"], ["28", 4, 2, "business people"], ["28", 7, 10, "hearing"], ["28", 8, 7, "worse"], ["28", 9, 4, "In the fall we usually fly a kite in the afternoon"],
    ["29", 4, 4, "won't visit"], ["29", 6, 2, "at 6 a.m."], ["29", 9, 4, "the deepest in the country"], ["29", 10, 1, "I'm staying in Phu Yen with my grandparents now."], ["29", 12, 5, "more comfortable"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["27", 3, 8, "to throw"], ["27", 4, 2, "tooths"], ["27", 8, 6, "foots"], ["28", 4, 2, "businessman"], ["28", 8, 4, "goodest"], ["28", 8, 7, "badder"], ["29", 4, 3, "building"], ["29", 11, 8, "one"], ["29", 12, 3, "easyer"], ["29", 9, 2, "round friendly face"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
  it.each([
    ["24", 4, 7, "an"], ["24", 8, 1, "Which street does your pen pal live on?"], ["24", 9, 2, "Vy has thin lips and a small nose."], ["24", 10, 3, "We're going to stay at a small hotel near the beach for four days."], ["25", 3, 9, "at"], ["25", 6, 1, "He's an engineer"], ["25", 10, 4, "most modern"], ["25", 11, 3, "My brother goes to school by bike every day."],
    ["26", 4, 8, "mine"], ["26", 5, 3, "in a small park near his office"], ["26", 8, 9, "near my house"], ["26", 9, 1, "Who does your father go fishing with?"], ["26", 10, 9, "Next month we're going to stay with our cousins"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["24", 3, 3, "like"], ["24", 4, 8, "an"], ["25", 5, 7, "goes"], ["25", 10, 5, "biger"], ["25", 10, 9, "deliciouser"], ["26", 4, 7, "mouses"], ["26", 6, 8, "nineth"], ["26", 8, 4, "a big brown eyes"], ["26", 8, 9, "not far from my house"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
  it.each([
    ["21", 1, 5, "leaves"], ["21", 3, 3, "neighbourhood"], ["21", 4, 5, "to"], ["21", 5, 7, "there a museum in your town"], ["21", 6, 2, "She's tall and has long black hair."], ["22", 5, 1, "can't"], ["22", 7, 1, "long, black hair"], ["22", 8, 8, "At five thirty, Hoa gets up and goes jogging"],
    ["23", 2, 4, "businessman"], ["23", 5, 12, "in autumn it's cool and dry"], ["23", 7, 4, "nine"], ["23", 8, 5, "My uncle lives in a small flat in the city centre."],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["21", 2, 6, "don't go"], ["21", 4, 7, "good"], ["21", 5, 2, "high mountain"], ["22", 3, 1, "Ours"], ["22", 7, 1, "a long black hair"], ["22", 8, 9, "Her office is on tenth the floor"], ["23", 2, 8, "careful"], ["23", 8, 4, "She has brown big eyes and white teeth"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
  it.each([
    ["18", 1, 2, "On"], ["18", 5, 3, "How much"], ["18", 6, 4, "We're going to go camping in the mountains next weekend."], ["19", 4, 3, "is...cooking"], ["19", 6, 4, "2"], ["19", 6, 5, "No, they don't"], ["19", 7, 9, "like some cold water"],
    ["20", 4, 10, "The bell rings at a quarter to seven"], ["20", 3, 9, "are going to have"], ["20", 6, 3, "My mother's cooking dinner at the moment so she can't talk to you."], ["20", 7, 9, "How heavy is Lan's bag"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["18", 1, 6, "listen"], ["18", 5, 5, "a"], ["19", 4, 12, "to stop"], ["19", 8, 4, "wolfs"], ["20", 3, 5, "washes"], ["20", 4, 1, "Mrs. Lan would like a dozen of eggs."], ["20", 7, 3, "How much classes does your brother have in the afternoon"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
  it.each([
    ["12", 3, 10, "times a week"], ["12", 6, 7, "When it is raining we play inside."], ["12", 7, 2, "doesn't live"], ["12", 7, 4, "They're"], ["12", 7, 9, "Minh speaks very good English"], ["12", 4, 7, "12 years old"], ["12", 8, 5, "There are some mice in the kitchen"], ["13", 1, 4, "This isn't Nam's bike"], ["13", 3, 3, "but"], ["14", 5, 7, "near my house"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["12", 2, 5, "an"], ["12", 6, 6, "She has dark big eyes."], ["12", 8, 4, "The childs have toys."], ["13", 4, 8, "tell"], ["14", 5, 2, "slow"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
  it.each([
    ["09", 6, 3, "Her new school is about 2 km from her house."], ["09", 9, 2, "a bike to work"], ["09", 10, 3, "Is Mr.Long going to buy a new computer for his son?"], ["10", 6, 10, "home"], ["10", 8, 2, "the fastest of all students in our school"], ["11", 1, 7, "What country do they come from?"], ["11", 1, 1, "What's Mr Khoa doing"],
  ] as const)("BD%s bài %i câu %i nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(true));
  it.each([
    ["09", 4, 7, "invite"], ["09", 9, 2, "to work"], ["09", 7, 7, "dressed"], ["10", 5, 4, "two"], ["10", 9, 1, "My father likes coffee, but my mother not."], ["11", 2, 1, "cool in Da Lat"], ["11", 1, 5, "Who play basketball on Friday afternoons?"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
  it.each([
    ["06", 10, 6, "Why do not we visit the cave tomorrow?"], ["06", 3, 4, "having"], ["07", 4, 5, "old is she"], ["08", 6, 2, "winter"], ["08", 5, 10, "is wanting"],
  ] as const)("BD%s bài %i câu %i không nhận: %s", (n, b, c, given) => expect(ok(n, b, c, given)).toBe(false));
  it("đáp án chấp nhận không có từ lặp hoặc “What's is”", () => {
    for (const f of files) {
      for (const g of JSON.parse(readFileSync(path.join(dir, f), "utf8")).groups)
        for (const q of g.questions) for (const a of q.accepted ?? []) expect(a, `${f}: ${q.prompt}`).not.toMatch(/\b(\w+) \1\b|'s is\b|'re are\b/i);
    }
  });
  it("không bộ nào chấp nhận câu hỏi sai kiểu “Why do not we…”", () => {
    for (const f of files) expect(readFileSync(path.join(dir, f), "utf8"), f).not.toMatch(/"[^"]*\b(do|does|is|are) not (we|you|they|he|she|it)\b/i);
  });
});

/** Bộ đề 32–100: cùng cấu trúc, soạn bằng content/hsg6/src/kit6.py. */
describe("Bộ đề 32–100: ngoài phần Nghe có đủ 60 câu, 11 bài, đáp án rải đều", () => {
  const codes = Array.from({ length: 69 }, (_, i) => `HSG6-BD${i + 32}`);
  it("có đủ 100 bộ đề lớp 6", () => expect(files).toHaveLength(100));
  it.each(codes)("%s", (code) => {
    const exam = importExamSchema.parse(JSON.parse(readFileSync(path.join(dir, `${code}.json`), "utf8")));
    expect(exam.durationMinutes).toBe(90);
    exam.groups = exam.groups.filter((g) => g.part !== "LISTENING");
    expect(exam.groups.map((g) => g.questions.length)).toEqual([5, 5, 10, 5, 5, 5, 5, 5, 5, 5, 5]);
    expect(new Set(exam.groups.map((g) => g.part))).toEqual(new Set(["LANGUAGE", "READING", "WRITING"]));
    for (const g of exam.groups) {
      if (g.passage) expect(g.passageVi?.split("\n\n").length, g.title).toBe(g.passage.split("\n\n").length);
      if (g.passage?.includes("(1) ___")) for (const n of [1, 2, 3, 4, 5]) expect(g.passageVi, g.title).toContain(`(${n})`);
    }
    const questions = exam.groups.flatMap((g) => g.questions);
    const mcq = questions.filter((q) => q.type === "MCQ");
    for (const k of [0, 1, 2, 3]) expect(mcq.filter((q) => q.correctIndex === k).length).toBeGreaterThanOrEqual(5);
    for (const q of questions) {
      if (q.type !== "TEXT") continue;
      const ok = (given: string) => isCorrect({ id: "x", type: "TEXT", points: 1, answer: { accepted: q.accepted } }, given);
      expect(ok(q.accepted![0].replace(/[.?]$/, "")), q.prompt).toBe(true);
      expect(q.prompt + q.accepted!.join(" ") + q.speakEn, q.prompt).not.toMatch(/[{}|⟦⟧]| {2}/);
    }
  });
});

/** Phần Nghe: 2 bài, 10 câu, soạn bằng content/hsg6/src/listening6.py. */
describe("Phần Nghe của 100 Bộ đề lớp 6", () => {
  const exams = files.map((f) => importExamSchema.parse(JSON.parse(readFileSync(path.join(dir, f), "utf8"))));
  const plain = (s: string) => s.replace(/\s+/g, " ").toLowerCase();
  it.each(exams.map((e) => [e.code, e] as const))("%s", (code, exam) => {
    const [a, b, ...rest] = exam.groups;
    expect([a.part, b.part]).toEqual(["LISTENING", "LISTENING"]);
    expect(rest.some((g) => g.part === "LISTENING")).toBe(false);
    exam.groups.forEach((g, i) => expect(g.title).toMatch(new RegExp(`^Bài ${i + 1}\\. `)));
    expect(a.questions.map((q) => q.type)).toEqual(Array(6).fill("MCQ"));
    expect(b.questions.map((q) => q.type)).toEqual(Array(4).fill("TEXT"));
    for (const [i, g] of [a, b].entries()) {
      expect(g.audioUrl).toBe(`/audio/hsg6/${code}-${i + 1}.mp3`);
      expect(statSync(`public${g.audioUrl}`).size).toBeGreaterThan(100_000);
      expect(g.maxPlays).toBe(2);
      const lines = g.transcript!.split("\n").map((l) => l.split(": "));
      for (const l of lines) expect(l, l.join(": ")).toHaveLength(2);
      expect(new Set(lines.map((l) => l[0])).size).toBe(2);
      expect(g.transcript!.replace(/^[^:]+: /gm, ""), code).not.toMatch(/\d/); // số viết bằng chữ để giọng máy đọc đúng
      // Câu dẫn chứng có thật trong lời, và các câu hỏi đi theo thứ tự bài nghe
      const said = plain(lines.map((l) => l[1]).join(" "));
      let from = 0;
      for (const q of g.questions) {
        const parts = /“(.+)”/.exec(q.whyCorrect!)![1].split(" … ").map(plain);
        const at = said.indexOf(parts[0], from);
        expect(at, `${code}: ${q.prompt} – “${parts[0]}”`).toBeGreaterThanOrEqual(0);
        for (const p of parts) expect(said, `${code}: ${p}`).toContain(p);
        from = at;
      }
    }
    // Từ cần điền phải nghe được trong dẫn chứng
    for (const q of b.questions) expect(plain(q.whyCorrect!), q.prompt).toContain(q.accepted![0].toLowerCase());
    expect(new Set(a.questions.map((q) => q.correctIndex)).size).toBeGreaterThanOrEqual(3);
  });
  it("câu hỏi nghe không trùng giữa các bộ đề", () => {
    const prompts = exams.flatMap((e) => e.groups.slice(0, 2).flatMap((g) => g.questions.map((q) => normalizeText(q.prompt))));
    expect(prompts).toHaveLength(1000);
    expect(new Set(prompts).size).toBe(1000);
  });
});
