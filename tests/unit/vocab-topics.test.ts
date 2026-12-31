import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import grade6 from "../../content/vocab/grade6.json";
import grade7 from "../../content/vocab/grade7.json";
import grade8 from "../../content/vocab/grade8.json";
import grade9 from "../../content/vocab/grade9.json";
import { DICTATION_COUNT, TEST_SIZE, buildDrill, checkDictation, dictationWords, parseTestRef, pickTest, readGoal, testRef, isRightWord, parseWriteRef, vocabSchedule, writeRef, type VocabBook } from "@/lib/vocab-topics";

const books = [grade6, grade7, grade8, grade9] as unknown as VocabBook[];
const book = books[0];
const topics = books.flatMap((b) => b.topics);
const at = (date: string, correct: number) => ({ date, correct, total: 8 });

describe("từ vựng theo chủ đề", () => {
  it("học liệu: nhóm 6 đến 8 từ, hình có thật, câu ví dụ chứa từ", () => {
    for (const b of books) expect(b.topics.map((t) => t.unit), `lớp ${b.grade}`).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    for (const t of topics) {
      // Câu trả lời được gửi theo từ, đề kiểm tra hỏi theo nghĩa: cả hai không được trùng trong một chủ đề.
      const all = t.groups.flatMap((g) => g.words);
      expect(all.length, t.slug).toBeGreaterThanOrEqual(TEST_SIZE);
      expect(new Set(all.map((w) => w.word.toLowerCase())).size, t.slug).toBe(all.length);
      expect(new Set(all.map((w) => w.meaning)).size, t.slug).toBe(all.length);
    }
    for (const t of topics) for (const g of t.groups) {
      expect(g.words.length).toBeGreaterThanOrEqual(6);
      expect(g.words.length).toBeLessThanOrEqual(8);
      for (const w of g.words) {
        if (w.image) expect(existsSync(`public/vocab/${w.image}.svg`), w.image).toBe(true);
        expect(isRightWord(w, w.example.split("*")[1]), w.word).toBe(true);
      }
    }
  });

  it("chấm từ: bỏ qua hoa thường, khoảng trắng, gạch nối; nhận cách viết khác", () => {
    const w = { word: "school bag", accept: ["schoolbag"] };
    for (const ok of [" School  Bag ", "school-bag", "schoolbag"]) expect(isRightWord(w, ok)).toBe(true);
    for (const no of ["", undefined, "school", "scool bag"]) expect(isRightWord(w, no)).toBe(false);
  });

  it("lịch ôn 1, 3, 7, 14, 30 ngày; sai thì về mốc đầu; làm lại trước hạn không đẩy lịch", () => {
    expect(vocabSchedule([])).toBeNull();
    const run = [at("2026-12-31", 6)];
    expect(vocabSchedule(run)).toMatchObject({ due: "2027-01-01", reviews: 0 });
    run.push(at("2026-12-31", 8));
    expect(vocabSchedule(run)).toEqual({ started: "2026-12-31", due: "2027-01-01", reviews: 0, best: { correct: 8, total: 8 } });
    run.push(at("2027-01-01", 7));
    expect(vocabSchedule(run)).toMatchObject({ due: "2027-01-04", reviews: 1 });
    expect(vocabSchedule([...run, at("2027-01-04", 6)])).toMatchObject({ due: "2027-01-05", reviews: 0 });
    for (const [d, due] of [["2027-01-04", "2027-01-11"], ["2027-01-11", "2027-01-25"], ["2027-01-25", "2027-02-24"], ["2027-02-24", null]] as const) {
      run.push(at(d, 8));
      expect(vocabSchedule(run)!.due).toBe(due);
    }
  });

  it("mã kết quả đọc lại được; câu luyện có đáp án và không trùng lựa chọn", () => {
    expect(parseWriteRef(writeRef(6, "my-new-school", 2, 7, 8))).toEqual({ grade: 6, key: "my-new-school/2", correct: 7, total: 8 });
    expect(parseWriteRef("g6-present-simple:recognition:3/4")).toBeNull();
    const words = book.topics[0].groups[0].words;
    const drill = buildDrill(words, true);
    expect(new Set(drill.map((q) => q.word.word)).size).toBe(words.length);
    for (const q of drill) { expect(q.options).toContain(q.word.word); expect(new Set(q.options).size).toBe(4); }
    expect(buildDrill(words, false).some((q) => q.kind === "listen")).toBe(false);
  });

  it("chép chính tả: bỏ qua dấu câu, hoa thường; chỉ đúng từ thiếu, thừa", () => {
    const s = "Can I borrow your rubber, please?";
    expect(checkDictation(s, " can i borrow your rubber please ").correct).toBe(true);
    const miss = checkDictation(s, "Can I borrow rubber please");
    expect(miss.correct).toBe(false);
    expect(miss.words.filter((w) => !w.ok).map((w) => w.text)).toEqual(["your"]);
    expect(checkDictation(s, "Can I borrow your red rubber, please?").correct).toBe(false);
    expect(checkDictation("I can't remember her name.", "I can’t remember her name").correct).toBe(true);
    expect(checkDictation("The concert starts at seven p.m.", "the concert starts at seven pm").correct).toBe(true);
    expect(checkDictation("Our most hard-working student.", "our most hard student").words.filter((w) => !w.ok).map((w) => w.text)).toEqual(["hard-working"]);
    for (const t of topics) for (const g of t.groups) expect(dictationWords(g.words).length, g.title).toBeGreaterThanOrEqual(DICTATION_COUNT);
    for (const t of topics) for (const g of t.groups) for (const w of g.words) { const x = w.example.replaceAll("*", ""); expect(checkDictation(x, x).correct, x).toBe(true); }
  });

  it("đề kiểm tra: cùng seed cùng đề, 15 từ khác nhau, đủ ba kiểu; điểm và mục tiêu đọc lại được", () => {
    const t = book.topics[0], a = pickTest(t, 42);
    expect(pickTest(t, 42)).toEqual(a);
    expect(new Set(a.map((q) => q.word.word)).size).toBe(15);
    expect(new Set(a.map((q) => q.kind)).size).toBe(3);
    expect(pickTest(t, 43).map((q) => q.word.word)).not.toEqual(a.map((q) => q.word.word));
    expect(parseTestRef(testRef(6, "my-new-school", 12, 15))).toEqual({ grade: 6, slug: "my-new-school", correct: 12, total: 15 });
    expect([readGoal("2"), readGoal("99"), readGoal(undefined)]).toEqual([2, 1, 1]);
  });
});
