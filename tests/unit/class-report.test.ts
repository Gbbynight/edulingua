import { describe, expect, it } from "vitest";
import { summarizeClassResults, type StudentAttemptRow } from "@/lib/class-report";
import { reportFileName } from "@/server/services/report-export";

const base = { email: "x@x", latestAttemptId: null, latestSubmittedAt: null, latestMinutes: null, latestAuto: false };
const rows: StudentAttemptRow[] = [
  { ...base, studentId: "a", fullName: "An", attempts: 2, bestScore: 10, latestScore: 8, maxScore: 10, latestResults: [{ questionId: "q1", correct: true }, { questionId: "q2", correct: false }] },
  { ...base, studentId: "b", fullName: "Bình", attempts: 1, bestScore: 4, latestScore: 4, maxScore: 10, latestResults: [{ questionId: "q1", correct: false }, { questionId: "q2", correct: false }] },
  { ...base, studentId: "c", fullName: "Chi", attempts: 0, bestScore: null, latestScore: null, maxScore: 10, latestResults: null },
];

describe("tổng hợp kết quả lớp", () => {
  const s = summarizeClassResults(rows, ["q1", "q2"]);
  it("tỷ lệ hoàn thành & danh sách chưa làm", () => {
    expect(s).toMatchObject({ students: 3, submitted: 2, completionRate: 0.67, notSubmitted: ["Chi"] });
  });
  it("điểm TB chỉ tính HS đã nộp (cao nhất & gần nhất)", () => {
    expect(s.avgBestTen).toBe(7);
    expect(s.avgLatestTen).toBe(6);
  });
  it("tỷ lệ đúng từng câu theo lượt gần nhất, câu khó xếp trước", () => {
    expect(s.questionStats).toEqual([
      { questionId: "q1", position: 1, answered: 2, correct: 1, rate: 0.5 },
      { questionId: "q2", position: 2, answered: 2, correct: 0, rate: 0 },
    ]);
    expect(s.hardestQuestions[0].questionId).toBe("q2");
  });
  it("phổ điểm", () => {
    expect(s.bands.map((b) => b.count)).toEqual([1, 0, 0, 1]);
  });
  it("lớp trống không chia cho 0", () => {
    expect(summarizeClassResults([], ["q1"])).toMatchObject({ completionRate: 0, avgBestTen: null });
  });
  it("tên file Excel không dấu, an toàn", () => {
    expect(reportFileName("8A1 – Đội tuyển HSG", "HSG8-01")).toBe("Ket-qua-8A1-Doi-tuyen-HSG-HSG8-01.xlsx");
  });
});
