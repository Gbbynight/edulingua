import { describe, expect, it } from "vitest";
import { gradeAttempt, isCorrect, normalizeText, secondsLeft, toTenScale } from "@/lib/grading";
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
