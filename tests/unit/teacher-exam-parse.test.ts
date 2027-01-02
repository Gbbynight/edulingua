import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { makeDocx, zip, type WBlock, type WNumbering } from "../../scripts/lib/docx-writer";
import { DocxError, readDocx } from "@/server/docx/read-docx";
import { buildExam, detectMeta, roleByContent, roleByName, type SourceDoc } from "@/lib/teacher-exam/build-exam";
import { filledIn } from "@/lib/teacher-exam/answers-copy";
import { checkExam } from "@/lib/teacher-exam/check-exam";
import { allQuestions, totalPoints, type FileRole } from "@/lib/teacher-exam/model";

type Opt = Parameters<typeof makeDocx>[1];
const doc = (role: FileRole, blocks: WBlock[], opts?: Opt, name = `${role}.docx`): SourceDoc => ({ name, role, blocks: readDocx(makeDocx(blocks, opts)).blocks });
const build = (docs: SourceDoc[], audios: { id: string; name: string }[] = []) => {
  const r = buildExam(docs, audios);
  return { ...r, qs: allQuestions(r.content), report: checkExam(r.content, 10) };
};
const mcq = (from: number, to: number, word = "item"): WBlock[] =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i).flatMap((n) => [`${n}. Sentence number ${n} has one ${word}${n} ______ here.`, `A. red${n}\tB. blue${n}\tC. green${n}\tD. pink${n}`]);
const L = (n: number) => "ABCD"[n % 4];
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

describe("Đọc đề từ file Word", () => {
  it("hộp chữ lồng nhiều lớp: đọc mỗi chữ đúng một lần, không treo", () => {
    let inner = "<w:p><w:r><w:t>Chữ trong cùng</w:t></w:r></w:p>";
    for (let i = 0; i < 18; i++) inner = `<w:p><w:r><w:drawing><w:txbxContent>${inner}</w:txbxContent></w:drawing></w:r></w:p>`;
    const r = readDocx(zip({ "word/document.xml": `<w:document><w:body>${inner}</w:body></w:document>` }));
    expect(JSON.stringify(r.blocks).match(/Chữ trong cùng/g)).toHaveLength(1);
  });

  it("10 câu, đáp án chung file (danh sách một dòng)", () => {
    const { qs, report } = build([doc("EXAM", [...mcq(1, 10), "ANSWER KEY", range(1, 10).map((n) => `${n}. ${L(n)}`).join("   ")])]);
    expect(qs.map((q) => q.number)).toEqual(range(1, 10).map(String));
    expect(qs.every((q, i) => q.type === "MCQ" && q.options.length === 4 && q.correct[0] === (i + 1) % 4)).toBe(true);
    expect(qs[0]).toMatchObject({ prompt: "Sentence number 1 has one item1 ______ here.", options: ["red1", "blue1", "green1", "pink1"] });
    expect(report).toMatchObject({ total: 10, ok: 10, missing: 0, review: 0 });
  });

  it("50 câu, đáp án ở file riêng dạng bảng ngang", () => {
    const rows = range(0, 4).flatMap((r) => [range(1, 10).map((i) => String(r * 10 + i)), range(1, 10).map((i) => L(r * 10 + i))]);
    const { qs, report } = build([doc("EXAM", mcq(1, 50)), doc("ANSWER", ["ĐÁP ÁN", { table: rows }])]);
    expect(report).toMatchObject({ total: 50, ok: 50 });
    expect(qs.map((q) => q.correct[0])).toEqual(range(1, 50).map((n) => n % 4));
  });

  it("bảng đáp án dọc có cột giải thích", () => {
    const { qs, report } = build([doc("EXAM", mcq(1, 5)), doc("ANSWER", [{ table: [["Câu", "Đáp án", "Giải thích"], ...range(1, 5).map((n) => [String(n), L(n), `Vì câu ${n} cần màu này.`])] }])]);
    expect(report.ok).toBe(5);
    expect(qs[2]).toMatchObject({ correct: [3], explanation: "Vì câu 3 cần màu này." });
  });

  it("thiếu đáp án câu 34: chỉ câu 34 bị báo thiếu, câu 35 đến 105 vẫn đúng đáp án", () => {
    const key = range(1, 105).filter((n) => n !== 34).map((n) => `${n}. ${L(n)}`);
    const { qs, report } = build([doc("EXAM", mcq(1, 105)), doc("ANSWER", key)]);
    expect(report).toMatchObject({ total: 105, missing: 1, ok: 104 });
    expect(qs[33].correct).toEqual([]);
    expect(qs.every((q, i) => i === 33 || q.correct[0] === (i + 1) % 4)).toBe(true);
  });

  it("hai câu trùng số: giữ cả hai câu, báo trùng và không đoán đáp án", () => {
    const { qs, report } = build([doc("EXAM", [...mcq(1, 3), "3. Another sentence with number three ______ again.", "A. one\tB. two\tC. three\tD. four", ...mcq(4, 5)]), doc("ANSWER", ["1. A", "2. B", "3. C", "4. D", "5. A"])]);
    expect(qs).toHaveLength(6);
    const twins = qs.filter((q) => q.number === "3");
    expect(twins).toHaveLength(2);
    for (const q of twins) {
      expect(q.correct).toEqual([]);
      expect(report.issues.get(q.id)!.some((i) => i.code === "SAME_NUMBER")).toBe(true);
    }
    expect(qs[4].correct).toEqual([3]);
  });

  it("mỗi phần đánh số lại từ 1: đáp án ghép đúng theo từng phần", () => {
    const { qs, report } = build([
      doc("EXAM", ["Part 1. Choose the best answer.", ...mcq(1, 4), "Part 2. Choose the best answer.", ...mcq(1, 4, "other")]),
      doc("ANSWER", ["Part 1", "1. A  2. B  3. C  4. D", "Part 2", "1. D  2. C  3. B  4. A"]),
    ]);
    expect(qs.map((q) => q.correct[0])).toEqual([0, 1, 2, 3, 3, 2, 1, 0]);
    expect(report.ok).toBe(8);
  });

  it("số thứ tự và A, B, C, D đều do Word tự đánh", () => {
    const numbering: WNumbering = [
      { id: 1, abs: 1, fmt: "decimal", text: "%1." },
      { id: 1, abs: 1, fmt: "upperLetter", text: "%2.", level: 1 },
    ];
    const q = (t: string, o: string[]): WBlock[] => [{ runs: [t], num: { id: 1 } }, ...o.map((x) => ({ runs: [x], num: { id: 1, level: 1 } }))];
    const { qs } = build([doc("EXAM", [...q("She ______ to school.", ["go", "goes", "going", "gone"]), ...q("They ______ tea.", ["drink", "drinks", "drinking", "drank"]), "ĐÁP ÁN", "1. B  2. A"], { numbering })]);
    expect(qs.map((x) => [x.number, x.options, x.correct])).toEqual([
      ["1", ["go", "goes", "going", "gone"], [1]],
      ["2", ["drink", "drinks", "drinking", "drank"], [0]],
    ]);
  });

  it("giữ phần gạch chân của câu phát âm và nhận đáp án tô nền", () => {
    const u = (t: string) => ({ t, u: true });
    const { qs } = build([doc("EXAM", ["Choose the word whose underlined part is pronounced differently.", ["1. A. cl", u("ea"), "n\tB. br", u("ea"), "d\tC. t", u("ea"), "ch\tD. s", u("ea"), "t"], "2. She ______ here.", ["A. live\t", { t: "B. lives", h: true }, "\tC. living\tD. lived"], "3. We ______ now.", [{ t: "A. are reading", h: true }, "\tB. read\tC. reads\tD. reading"], "4. He ______ yesterday.", ["A. come\tB. comes\tC. ", { t: "came", h: true }, "\tD. coming"]])]);
    expect(qs[0].options).toEqual(["cl**ea**n", "br**ea**d", "t**ea**ch", "s**ea**t"]);
    expect(qs[1].correct).toEqual([1]);
    expect(qs[2].correct).toEqual([0]);
    expect(qs[3].correct).toEqual([2]);
  });

  it("nhiều đáp án tương đương và câu tự luận", () => {
    const { qs } = build([
      doc("EXAM", ["Part 1. Fill in each blank with ONE suitable word.", "1. I have lived here ______ 2010.", "2. She is good ______ maths.", "Part 2. Write a paragraph (100-120 words) about your hometown.", "3. Write a paragraph about your hometown."]),
      doc("ANSWER", ["1. since / from", "2. at"]),
    ]);
    expect(qs[0]).toMatchObject({ type: "TEXT", accepted: ["since", "from"] });
    const essay = qs.find((q) => q.type === "ESSAY")!;
    expect(essay).toMatchObject({ minWords: 100, maxWords: 120 });
    expect(checkExam({ groups: [], notes: [] }, 10).missing).toBe(0);
  });

  it("đủ 4 kĩ năng, nhiều bài nghe, bảng và hình ảnh", () => {
    const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
    const r = readDocx(
      makeDocx(
        [
          "SECTION A. LISTENING",
          "Part 1. Listen and choose the best answer A, B, C or D.",
          ...mcq(1, 2),
          "Part 2. Listen and complete the table.",
          { table: [["Name", "(3) ______"], ["Age", "(4) ______"]] },
          "SECTION B. READING",
          "Part 1. Read the notice and answer the questions.",
          { runs: [""], image: 1 },
          ...mcq(5, 6),
          "SECTION C. WRITING",
          "Write an essay (120-150 words) on the following topic.",
          "7. Should students wear uniforms?",
          "SECTION D. SPEAKING",
          "8. Talk about your favourite teacher.",
        ],
        { images: [png] },
      ),
    );
    expect(r.images).toHaveLength(1);
    const a1 = "00000000-0000-4000-8000-000000000001", a2 = "00000000-0000-4000-8000-000000000002", img = "00000000-0000-4000-8000-000000000003";
    const { content } = buildExam([{ name: "de.docx", role: "EXAM", blocks: r.blocks, images: { [r.images[0].id]: img } }], [{ id: a2, name: "Track 10.mp3" }, { id: a1, name: "Track 2.mp3" }]);
    expect(content.groups.map((g) => g.part)).toEqual(["LISTENING", "LISTENING", "READING", "WRITING", "SPEAKING"]);
    expect(content.groups.slice(0, 2).map((g) => g.audioId)).toEqual([a1, a2]); // Track 2 đứng trước Track 10
    expect(content.groups[1].passage.some((p) => p.kind === "table")).toBe(true);
    expect(content.groups[1].questions.map((q) => q.number)).toEqual(["3", "4"]);
    expect(JSON.stringify(content.groups[2])).toContain(img);
    expect(allQuestions(content).map((q) => q.type)).toEqual(["MCQ", "MCQ", "TEXT", "TEXT", "MCQ", "MCQ", "ESSAY", "SPEAKING"]);
  });

  it("đề HSG 105 câu: đủ câu, đủ phần", () => {
    const fill = (a: number, b: number, t: string): WBlock[] => range(a, b).map((n) => `${n}. ${t} ${n} ______ word. (MAKE)`);
    const { qs, report, meta } = build([
      doc("EXAM", [
        "ĐỀ ÔN THI HỌC SINH GIỎI LỚP 9", "Thời gian: 150 phút. Thang điểm: 20",
        "SECTION I. LISTENING", "Part 1. Listen and choose the best answer A, B, C or D.", ...mcq(1, 5), "Part 2. Listen and fill in each blank.", ...fill(6, 15, "The speaker says"),
        "SECTION II. LEXICO-GRAMMAR", "Part 1. Choose the best answer A, B, C or D. (0,15 points each)", ...mcq(16, 35), "Part 2. Write the correct form of the word in brackets.", ...fill(36, 55, "This is the"),
        "SECTION III. READING", "Part 1. Choose the best answer A, B, C or D.", ...mcq(56, 75), "Part 2. Fill in each blank with ONE suitable word.", ...fill(76, 85, "We found"),
        "SECTION IV. WRITING", "Part 1. Rewrite the sentences.", ...fill(86, 105, "Nobody"),
      ]),
      doc("ANSWER", range(1, 105).map((n) => `${n}. ${n <= 5 || (n >= 16 && n <= 35) || (n >= 56 && n <= 75) ? L(n) : `word${n}`}`)),
    ]);
    expect(qs.map((q) => q.number)).toEqual(range(1, 105).map(String));
    expect(report.missing).toBe(0);
    expect(qs[15].points).toBe(0.15);
    expect(meta).toMatchObject({ grade: 9, kind: "HSG", durationMinutes: 150, scale: 20 });
  });

  it("đáp án không khớp thì báo, không đoán", () => {
    const { qs, content } = build([doc("EXAM", mcq(1, 3)), doc("ANSWER", ["1. A", "2. F", "3. C", "9. B"])]);
    expect(qs[1].correct).toEqual([]);
    expect(qs[1].notes.join()).toMatch(/4 phương án/);
    expect(content.notes.join()).toMatch(/câu 9/);
  });

  it("đề mẫu cho giáo viên tải về đọc được trọn vẹn", () => {
    const load = (f: string) => readDocx(readFileSync(`public/mau-de/${f}`)).blocks;
    const { content, report, meta } = build([{ name: "de-mau.docx", role: "EXAM", blocks: load("de-mau.docx") }, { name: "dap-an-mau.docx", role: "ANSWER", blocks: load("dap-an-mau.docx") }]);
    expect(report).toMatchObject({ total: 20, ok: 20, missing: 0, review: 0 });
    expect(totalPoints(content)).toBe(10);
    expect(meta).toMatchObject({ grade: 8, durationMinutes: 45, schoolYear: "2026-2027", scale: 10 });
  });
});

describe("Không ghép sai đáp án trong im lặng", () => {
  const letters = (qs: { correct: number[] }[]) => qs.map((q) => q.correct.map((i) => "ABCDEFGH"[i]).join("")).join(" ");

  it("bảng nhiều mã đề: lấy đúng mã, không biết mã thì để trống và báo", () => {
    const wide: WBlock = { table: [["Mã đề", "1", "2", "3", "4"], ["101", "A", "B", "C", "D"], ["102", "D", "C", "B", "A"]] };
    const tall: WBlock = { table: [["Câu", "101", "102"], ["1", "A", "D"], ["2", "B", "C"], ["3", "C", "B"], ["4", "D", "A"]] };
    const named: WBlock = { table: [["Câu", "Đề 101", "Đề 102"], ["1", "A", "D"], ["2", "B", "C"], ["3", "C", "B"], ["4", "D", "A"]] };
    for (const t of [wide, tall, named]) {
      expect(letters(build([doc("EXAM", ["ĐỀ KIỂM TRA - MÃ ĐỀ 102", ...mcq(1, 4)]), doc("ANSWER", ["ĐÁP ÁN", t])]).qs)).toBe("D C B A");
      const none = build([doc("EXAM", mcq(1, 4)), doc("ANSWER", ["ĐÁP ÁN", t])]);
      expect(none.report.missing).toBe(4);
      expect(none.content.notes.join()).toMatch(/2 mã đề/);
    }
  });

  it("file nhiều đề: đáp án lấy theo đúng đề, kể cả khi để chung ở cuối file", () => {
    const key: WBlock[] = ["ĐỀ 1", "1. A 2. B 3. C", "ĐỀ 2", "1. D 2. B 3. A"];
    const exam: WBlock[] = ["ĐỀ 1", ...mcq(1, 3), "ĐỀ 2", ...mcq(1, 3, "other")];
    for (const docs of [[doc("EXAM", exam), doc("ANSWER", key)], [doc("EXAM", [...exam, "ĐÁP ÁN", ...key])]])
      expect([0, 1].map((test) => letters(allQuestions(buildExam(docs, [], { test }).content)))).toEqual(["A B C", "D B A"]);
  });

  it("đáp án ghi ngay dưới từng câu, nhiều cách viết", () => {
    for (const line of ["Đáp án: B", "Key: B", "Answer: B", "=> Chọn B", "Chọn đáp án B", "Đáp án B"]) {
      const { qs, report } = build([doc("EXAM", ["Part 1. Choose the best answer.", ...range(1, 4).flatMap((n) => [...mcq(n, n), line, "Giải thích: vì vậy."])])]);
      expect([letters(qs), report.ok], line).toEqual(["B B B B", 4]);
    }
  });

  it("file giải chi tiết chép lại câu hỏi: không lấy câu hỏi làm đáp án", () => {
    const exam = doc("EXAM", ["Part 1. Choose the best answer.", "1. A lot of people ______ here.", "A. is\tB. are\tC. be\tD. was", "2. A dog ______ at me.", "A. bark\tB. barks\tC. barked\tD. barking", "Part 2. Give the correct form.", "3. They (be) ______ here."]);
    expect(letters(build([exam, doc("ANSWER", ["1. A lot of people ______ here.", "Đáp án: B", "2. A dog ______ at me.", "Đáp án: C", "3. They (be) ______ here.", "Đáp án: are"])]).qs)).toBe("B C ");
    const bare = build([exam, doc("ANSWER", ["1. A lot of people ______ here.", "2. A dog ______ at me.", "3. They (be) ______ here."])]);
    expect(bare.report.missing).toBe(3);
  });

  it("phương án là tên kĩ năng không bị coi là mục mới", () => {
    const { qs, content } = build([doc("EXAM", ["Part 1. Choose the best answer.", "1. My sister is keen on ______ novels.", "A. reading", "B. read", "C. to read", "D. reads", "2. Which skill is the hardest?", "A. Listening", "B. Speaking", "C. Reading", "D. Writing", ...mcq(3, 3)]), doc("ANSWER", ["1. A 2. D 3. C"])]);
    expect(content.groups).toHaveLength(1);
    expect([qs.map((q) => q.options.length), letters(qs)]).toEqual([[4, 4, 4], "A D C"]);
  });

  it("đáp án ghi phần B trước phần A, hoặc thiếu một phần", () => {
    const exam = doc("EXAM", ["PART A. VOCABULARY", ...mcq(1, 3), "PART B. GRAMMAR", ...mcq(1, 3, "other")]);
    expect(letters(build([exam, doc("ANSWER", ["PART B. GRAMMAR", "1. D 2. D 3. D", "PART A. VOCABULARY", "1. A 2. A 3. A"])]).qs)).toBe("A A A D D D");
    const three = doc("EXAM", range(1, 3).flatMap((p) => [`Part ${p}. Choose the best answer.`, ...mcq(1, 3, `w${p}`)]));
    const r = build([three, doc("ANSWER", ["Part 1", "1. A 2. A 3. A", "Part 3", "1. C 2. C", "1. D"])]);
    expect(letters(r.qs)).toBe("A A A      ");
    expect(r.content.notes.join()).toMatch(/không khớp/);
  });

  it("từ có gạch nối, giờ giấc trong đáp án giữ nguyên; chỉ bài sửa lỗi mới hiểu “sai - đúng”", () => {
    const { qs } = build([doc("EXAM", ["Part 1. Listen and fill in each blank.", "5. He is a ______ singer.", "6. It opens ______.", "7. It closes ______.", "Part 2. Find and correct the mistake.", "8. She go to school."]), doc("ANSWER", ["5. well - known", "6. at 6 a.m.", "7. at 9 p.m.", "8. go - goes"])]);
    expect(qs.map((q) => q.accepted)).toEqual([["well - known"], ["at 6 a.m."], ["at 9 p.m."], ["goes", "go → goes", "go - goes"]]);
  });

  it("phương án xếp theo cột, phương án gõ sai chữ cái", () => {
    const { qs } = build([doc("EXAM", ["Part 1. Choose the best answer.", "1. She ______ home.", "A. go\tC. goes", "B. went\tD. gone", "2. He ______ tea.", "A. drink\tB. drank\tB. drinks\tD. drunk"]), doc("ANSWER", ["1. C 2. A"])]);
    expect(qs[0]).toMatchObject({ options: ["go", "went", "goes", "gone"], correct: [2], notes: [] });
    expect(qs[1].notes.join()).toMatch(/dính/);
  });

  it("chữ Key, Keys trong đề không bị coi là phần đáp án", () => {
    const { qs, content } = build([doc("EXAM", ["Part 1. Choose the best answer.", ...mcq(1, 1), "2. Keys ______ on the table.", "A. is\tB. are\tC. be\tD. was", "Part 2. Read the passage and choose the correct answer.", "Keys to Success", "Many people want to be successful.", ...mcq(3, 4)]), doc("ANSWER", ["1. A 2. B 3. C 4. D"])]);
    expect(letters(qs)).toBe("A B C D");
    expect(JSON.stringify(content.groups[1].passage)).toContain("Keys to Success");
  });

  it("hai nguồn đáp án khác nhau, đáp án ghi hai phương án: luôn báo", () => {
    const a = build([doc("EXAM", ["Part 1. Fill in each blank.", "1. I go ______ school.", "2. I am good ______ maths.", "ĐÁP ÁN", "1. to", "2. at"]), doc("ANSWER", ["1. into", "2. at"])]);
    expect(a.qs.map((q) => q.notes.length)).toEqual([1, 0]);
    const b = build([doc("EXAM", mcq(1, 3)), doc("ANSWER", ["1. A or B", "2. B hoặc C", "3. C"])]);
    expect([letters(b.qs), b.qs.map((q) => q.notes.length)]).toEqual(["  C", [1, 1, 0]]);
  });

  it("nhiều khoảng trên một dòng; khoảng thiếu đáp án thì để trống và báo", () => {
    expect(letters(build([doc("EXAM", mcq(1, 10)), doc("ANSWER", ["1-5: ABCDA  6-10: BCDAB"])]).qs)).toBe("A B C D A B C D A B");
    const r = build([doc("EXAM", mcq(1, 10)), doc("ANSWER", ["1-5: ABCDA", "6-10: BCDA"])]);
    expect([r.report.ok, r.report.missing, r.qs[4].explanation]).toEqual([5, 5, ""]);
    expect(r.content.notes.join()).toMatch(/câu 6 đến 10/);
  });

  it("“1 TIẾT” không phải đề số 1; bảng mã đề xếp cạnh nhau; tên đề kèm môn hoặc kèm luôn đáp án", () => {
    const two: WBlock = { table: [["Câu", "Đề 1", "Đề 2"], ["1", "A", "D"], ["2", "B", "C"], ["3", "C", "B"], ["4", "D", "A"]] };
    expect(letters(build([doc("EXAM", ["ĐỀ KIỂM TRA 1 TIẾT", "ĐỀ 2", ...mcq(1, 4)]), doc("ANSWER", [two])]).qs)).toBe("D C B A");
    expect(build([doc("EXAM", ["ĐỀ KIỂM TRA 1 TIẾT LỚP 8", ...mcq(1, 4)]), doc("ANSWER", [two])]).report.missing).toBe(4);
    const side: WBlock = { table: [["Câu", "101", "102", "Câu", "101", "102"], ["1", "A", "D", "3", "C", "B"], ["2", "B", "C", "4", "D", "A"]] };
    expect(letters(build([doc("EXAM", ["MÃ ĐỀ 102", ...mcq(1, 4)]), doc("ANSWER", [side])]).qs)).toBe("D C B A");
    for (const key of [["MÃ ĐỀ 101 - MÔN TIẾNG ANH", "1. A 2. B 3. C", "MÃ ĐỀ 102 - MÔN TIẾNG ANH", "1. D 2. B 3. A"], ["Đề 101: 1A 2B 3C", "Đề 102: 1D 2B 3A"]])
      expect(letters(build([doc("EXAM", ["MÃ ĐỀ 102", ...mcq(1, 3)]), doc("ANSWER", key)]).qs)).toBe("D B A");
  });

  it("nhiều cách ghi tiêu đề phần đáp án ở cuối đề", () => {
    for (const h of ["ĐÁP ÁN", "ĐÁP ÁN UNIT 3", "ĐÁP ÁN - UNIT 3", "ANSWER KEY UNIT 3", "ĐÁP ÁN TIẾNG ANH 8", "ĐÁP ÁN KIỂM TRA 15 PHÚT", "B. ĐÁP ÁN", "Đáp án bài tập", "KEY"]) {
      const { qs } = build([doc("EXAM", ["Part 1. Choose the best answer.", ...mcq(1, 3), h, "1. A", "2. B", "3. C"])]);
      expect([qs.length, letters(qs)], h).toEqual([3, "A B C"]);
    }
  });

  it("đề chia mục, mỗi mục đều có Part 1: so mục với mục", () => {
    const exam = (names: string[]) => doc("EXAM", names.flatMap((n, i) => [`SECTION ${n}`, "Part 1. Choose the best answer.", ...mcq(1, 2, `w${i}`)]));
    const key = ["SECTION I", "1. A 2. A", "SECTION II", "1. B 2. B", "SECTION III", "1. C 2. C"];
    expect(letters(build([exam(["I. PHONETICS", "II. GRAMMAR", "III. READING"]), doc("ANSWER", key)]).qs)).toBe("A A B B C C");
    expect(letters(build([exam(["II. GRAMMAR", "III. READING"]), doc("ANSWER", key)]).qs)).toBe("B B C C");
    expect(letters(build([exam(["I. PHONETICS", "II. GRAMMAR"]), doc("ANSWER", ["SECTION II. GRAMMAR", "Part 1", "1. B 2. B"])]).qs)).toBe("  B B");
  });

  it("lời dẫn “Chọn A, B, C hoặc D…” không phải đáp án; chữ “C.” trong phương án không phải phương án C", () => {
    const a = build([doc("EXAM", ["Chọn đáp án đúng.", ...mcq(1, 2), "Chọn đáp án A, B, C hoặc D đúng nhất để điền vào chỗ trống.", ...mcq(3, 3)])]);
    expect([letters(a.qs), a.content.groups.length]).toEqual(["  ", 2]);
    const { qs } = build([doc("EXAM", ["Part 1. Choose the best answer.", "1. Oranges give us ______.", "A. vitamin C.\tB. vitamin D.", "C. vitamin A.\tD. vitamin B.", "2. Where is it?", "A. In Washington D. C. near the river", "B. In Paris", "C. In Rome", "D. In Hanoi"])]);
    expect(qs.map((q) => q.options)).toEqual([["vitamin C.", "vitamin D.", "vitamin A.", "vitamin B."], ["In Washington D. C. near the river", "In Paris", "In Rome", "In Hanoi"]]);
  });

  it("lời giải ghi “Câu 2 (TH)” rồi “Đáp án: C” ở dòng dưới; “1a 2b 3c”", () => {
    expect(letters(build([doc("EXAM", mcq(1, 3)), doc("ANSWER", ["Câu 1: B", "Câu 2 (TH)", "Đáp án: C", "Câu 3. Chọn D"])]).qs)).toBe("B C D");
    expect(letters(build([doc("EXAM", mcq(1, 3)), doc("ANSWER", ["1a 2b 3c"])]).qs)).toBe("A B C");
  });

  it("bảng hai cột, mỗi ô một câu; bài đọc rất dài; quá nhiều phần", () => {
    const cell = (n: number) => `${n}. She ______ it ${n}.\nA. go\nB. goes\nC. going\nD. gone`;
    expect(build([doc("EXAM", ["Part 1. Choose the best answer.", { table: [[cell(1), cell(3)], [cell(2), cell(4)]] }])]).qs.map((q) => [q.number, q.options.length])).toEqual([["1", 4], ["2", 4], ["3", 4], ["4", 4]]);
    const rows = build([doc("EXAM", ["Part 1. Choose the best answer.", { table: [["1. She ______ home.", "2. They ______ here."], ["A. go", "A. is"], ["B. goes", "B. are"], ["C. going", "C. be"], ["D. gone", "D. was"]] }])]);
    expect(rows.qs.map((q) => q.options)).toEqual([["go", "goes", "going", "gone"], ["is", "are", "be", "was"]]);
    const long = build([doc("EXAM", ["Part 1. Read the passage and choose the correct answer.", { table: [["start " + "word ".repeat(9000) + "finish", "Notes"], ["x", "y"]] }, ...mcq(1, 3)])]);
    expect(long.qs).toHaveLength(3);
    expect(JSON.stringify(long.content.groups[0].passage)).toMatch(/start .*finish/);
    const many = build([doc("EXAM", range(1, 90).flatMap((n) => [`Part ${n}. Choose the best answer.`, ...mcq(n, n)]))]);
    expect(many.content.notes.join()).toMatch(/90 phần/);
  });
});

describe("File hỏng, file nguy hiểm", () => {
  const codeOf = (b: Buffer) => {
    try {
      readDocx(b);
      return "OK";
    } catch (e) {
      return e instanceof DocxError ? e.code : String(e);
    }
  };
  it("nhận ra .doc cũ, file có macro, file cắt cụt, file không phải Word", () => {
    expect(codeOf(Buffer.concat([Buffer.from("d0cf11e0a1b11ae1", "hex"), Buffer.alloc(600)]))).toBe("OLD_DOC");
    expect(codeOf(makeDocx(["1. a"], { extra: { "word/vbaProject.bin": "x" } }))).toBe("MACRO");
    const ok = makeDocx(mcq(1, 20));
    expect(codeOf(ok.subarray(0, ok.length - 300))).toBe("BROKEN");
    expect(codeOf(zip({ "a.txt": "xin chào" }))).toBe("BROKEN");
    expect(codeOf(Buffer.from("không phải file Word"))).toBe("BROKEN");
  });
  it("file nén nổ dung lượng bị chặn", () => {
    expect(["TOO_LARGE", "BROKEN"]).toContain(codeOf(makeDocx(["1. a"], { extra: { "word/document.xml": " ".repeat(80 * 1024 * 1024) } })));
  });
  it("thẻ dài bất thường, hàng triệu đoạn rỗng: dừng nhanh, báo file quá lớn", () => {
    const xml = (b: string) => zip({ "word/document.xml": `<w:document><w:body>${b}</w:body></w:document>` });
    const t = performance.now();
    expect(codeOf(xml(`<w:p ${"a".repeat(2_000_000)}></w:p>`))).toBe("TOO_LARGE");
    expect(codeOf(xml("<w:p/>".repeat(1_200_000)))).toBe("TOO_LARGE");
    expect(filledIn(`${"______ a ".repeat(40)}b`, "a ".repeat(3000))).toBeNull();
    expect(performance.now() - t).toBeLessThan(5000);
  });
  it("hình quá lớn hoặc hỏng không làm hỏng cả file", () => {
    const r = readDocx(makeDocx(["1. a", { runs: [""], image: 1 }], { images: [Buffer.alloc(31 * 1024 * 1024)] }));
    expect([r.images.length, r.blocks.length]).toEqual([0, 2]);
    expect(r.warnings.join()).toMatch(/1 hình/);
  });
  it("dòng lặp bất thường không làm treo máy chủ", () => {
    for (const p of ["_", "_ ", "…", ". ", "A. ", "1. ", "1. A. x B. ", "(1) ", "( ", "/ ", "- ", "\t", "Part 1 "]) {
      const blocks = [{ k: "p" as const, runs: [{ t: "1. " + p.repeat(Math.floor(12_000 / p.length)) + "x" }] }];
      const t = performance.now();
      buildExam([{ name: "a", role: "EXAM", blocks }, { name: "b", role: "ANSWER", blocks }]);
      expect(performance.now() - t, JSON.stringify(p)).toBeLessThan(2000);
    }
  }, 30_000);
});

describe("Nhận loại file và thông tin chung", () => {
  it("theo tên file", () => {
    expect(["De thi HSG.docx", "Đáp án đề 1.docx", "HDC de 1.docx", "Audio script.docx", "Track 1.mp3", "hinh.png", "Đề và đáp án.docx"].map(roleByName)).toEqual(["EXAM", "ANSWER", "GUIDE", "SCRIPT", "AUDIO", "IMAGE", "EXAM"]);
  });
  it("tên không rõ thì xem nội dung", () => {
    const b = (x: WBlock[]) => readDocx(makeDocx(x)).blocks;
    expect(roleByContent("file1.docx", b(["1. A", "2. B", "3. C", "4. D"]))).toBe("ANSWER");
    expect(roleByContent("file2.docx", b(mcq(1, 5)))).toBe("EXAM");
  });
  it("thông tin đề", () => {
    expect(detectMeta(["ĐỀ KIỂM TRA CUỐI HỌC KỲ I - LỚP 7", "Năm học: 2026 – 2027", "Thời gian làm bài: 60 phút"], "a.docx")).toMatchObject({ grade: 7, kind: "FINAL", schoolYear: "2026-2027", durationMinutes: 60 });
  });
});
