import { describe, expect, it } from "vitest";
import { composeScore, gradeAttempt, isCorrect, normalizeText, secondsLeft, toTenScale, wordCount } from "@/lib/grading";
import { answerLabel, correctLabel } from "@/lib/exam-labels";

const mcq = { id: "q1", type: "MCQ" as const, points: 1, answer: { correctIndex: 2 } };
const text = { id: "q2", type: "TEXT" as const, points: 1, answer: { accepted: ["healthy"] } };

describe("chấm tự động", () => {
  it("trắc nghiệm theo chỉ số phương án (số hoặc chuỗi số)", () => {
    expect(isCorrect(mcq, 2)).toBe(true);
    expect(isCorrect(mcq, "2")).toBe(true);
    expect(isCorrect(mcq, 1)).toBe(false);
    expect(isCorrect(mcq, null)).toBe(false);
    expect(isCorrect(mcq, "abc")).toBe(false);
  });
  it("điền từ bỏ qua hoa/thường, khoảng trắng, dấu chấm cuối", () => {
    expect(isCorrect(text, "  Healthy. ")).toBe(true);
    expect(isCorrect(text, "health")).toBe(false);
    expect(isCorrect(text, "")).toBe(false);
  });
  it("chuẩn hóa dấu nháy cong và khoảng trắng", () => {
    expect(normalizeText("I’m   FINE!")).toBe("i'm fine");
    // Khoảng trắng trước dấu câu không làm sai đáp án (học sinh gõ "is ?" hoặc "you , I")
    expect(normalizeText("Could you tell me where the station is ?")).toBe("could you tell me where the station is");
    expect(normalizeText("were you , I would apologise")).toBe("were you, i would apologise");
  });
  it("tổng điểm & câu bỏ trống", () => {
    const r = gradeAttempt([mcq, text], { q1: 2 });
    expect(r.score).toBe(1);
    expect(r.maxScore).toBe(2);
    expect(r.results[1]).toEqual({ questionId: "q2", correct: false, given: null, points: 0 });
  });
  it("quy đổi hệ 10 làm tròn 0,25", () => {
    expect(toTenScale(7, 12)).toBe(5.75);
    expect(toTenScale(12, 12)).toBe(10);
    expect(toTenScale(0, 0)).toBe(0);
  });
  it("thời gian còn lại không âm", () => {
    expect(secondsLeft(new Date(1000), 5000)).toBe(0);
    expect(secondsLeft(new Date(65_000), 5_000)).toBe(60);
  });
  it("nhãn đáp án", () => {
    expect(answerLabel(["a", "b", "c"], 1)).toBe("B. b");
    expect(answerLabel(["A. has lived", "B. since"], 1)).toBe("B. since");
    expect(answerLabel(null, "healthy")).toBe("healthy");
    expect(answerLabel(["x"], null)).toBe("(bỏ trống)");
    expect(correctLabel(null, { accepted: ["balanced"] })).toBe("balanced");
  });
});

describe("bài viết tự luận", () => {
  const essay = { id: "e1", type: "ESSAY" as const, points: 5, answer: {} };
  it("có bài làm → chờ chấm, bỏ trống → 0 điểm không chờ", () => {
    const r = gradeAttempt([mcq, essay], { q1: 2, e1: "I like my school." });
    expect(r).toMatchObject({ score: 1, maxScore: 6, pendingCount: 1 });
    expect(gradeAttempt([essay], { e1: "   " }).pendingCount).toBe(0);
  });
  it("tổng điểm gồm điểm giáo viên chấm", () => {
    const r = gradeAttempt([mcq, essay], { q1: 2, e1: "text" });
    expect(composeScore(r.results, {})).toEqual({ score: 1, pending: 1 });
    expect(composeScore(r.results, { e1: { score: 3.5 } })).toEqual({ score: 4.5, pending: 0 });
  });
  it("đếm từ", () => {
    expect(wordCount("  I go   to school.\nEvery day ")).toBe(6);
    expect(wordCount("")).toBe(0);
  });
});

describe("Bài sửa lỗi viết dạng “sai → đúng” (v0.13.1)", () => {
  const q = { id: "q", type: "TEXT" as const, points: 1, answer: { accepted: ["lives"] } };
  it.each(["live → lives", "live->lives", "live => Lives.", "live –> lives", "lives"])("chấp nhận %s", (v) => expect(isCorrect(q, v)).toBe(true));
  it.each(["lives → live", "live", "→ ", "live →"])("không chấp nhận %s", (v) => expect(isCorrect(q, v)).toBe(false));
});

it("nhãn đáp án bỏ các bản chỉ khác dấu câu", () => {
  expect(correctLabel(null, { accepted: ["does clean", "does, clean", "does / clean", "cleans"] })).toBe("does clean / cleans");
});
