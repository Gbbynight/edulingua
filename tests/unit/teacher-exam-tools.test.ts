import { describe, expect, it } from "vitest";
import { applyTemplatePoints, contentFromTemplate, TEMPLATES } from "@/lib/teacher-exam/templates";
import { allQuestions, blankGroup, blankQuestion, totalPoints, type ExamContent } from "@/lib/teacher-exam/model";
import { fillPoints, rescale, spreadAll } from "@/lib/teacher-exam/points";
import { gradeQuestion } from "@/lib/teacher-exam/grade-preview";
import { checkExam } from "@/lib/teacher-exam/check-exam";
import { fileProblem } from "@/lib/teacher-exam/uploads";

const content = (points: (number | null)[]): ExamContent => ({ notes: [], groups: [blankGroup("LANGUAGE", { questions: points.map((p, i) => blankQuestion("TEXT", String(i + 1), { points: p, prompt: `q${i}` })) })] });
const pts = (c: ExamContent) => allQuestions(c).map((q) => q.points);

describe("Điểm", () => {
  it("điền điểm còn thiếu, không đổi điểm đã ghi trong file, có ghi chú", () => {
    const c = fillPoints(content([2, null, null]), 10);
    expect(pts(c)).toEqual([2, 4, 4]);
    expect(c.notes).toHaveLength(1);
    expect(pts(fillPoints(content([null, null, null, null]), 10))).toEqual([2.5, 2.5, 2.5, 2.5]);
    expect(pts(fillPoints(content([12, null]), 10))).toEqual([12, null]); // không còn điểm để chia
  });
  it("chia đều, đổi thang điểm", () => {
    expect(totalPoints(spreadAll(content([1, 1, 5]), 20))).toBeCloseTo(20, 2);
    expect(pts(rescale(content([1, 3]), 20)!)).toEqual([5, 15]);
  });
});

describe("Khung đề mẫu", () => {
  it("HSG 105 câu: 20 điểm, câu 16-35 mỗi câu 0,15", () => {
    const t = TEMPLATES.find((x) => x.key === "HSG105")!;
    const c = contentFromTemplate(t);
    const qs = allQuestions(c);
    expect(qs.map((q) => q.number)).toEqual(Array.from({ length: 105 }, (_, i) => String(i + 1)));
    expect(totalPoints(c)).toBe(20);
    expect(qs.filter((q) => q.points === 0.15).map((q) => q.number)).toEqual(Array.from({ length: 20 }, (_, i) => String(16 + i)));
    const other = spreadAll(c, 10);
    expect(totalPoints(applyTemplatePoints(other, t)!)).toBe(20);
    expect(applyTemplatePoints(content([1, 1]), t)).toBeNull();
  });
  it("mọi khung cộng đúng thang điểm", () => {
    for (const t of TEMPLATES) expect(totalPoints(contentFromTemplate(t)), t.key).toBe(t.scale);
  });
});

describe("Chấm thử", () => {
  it("một đáp án, nhiều đáp án, điền từ", () => {
    const mcq = blankQuestion("MCQ", "1", { options: ["a", "b"], correct: [1] });
    expect(gradeQuestion(mcq, [1])).toBe(true);
    expect(gradeQuestion(mcq, [0])).toBe(false);
    expect(gradeQuestion(mcq, undefined)).toBe(false);
    const multi = blankQuestion("MULTI", "2", { options: ["a", "b", "c"], correct: [0, 2] });
    expect(gradeQuestion(multi, [2, 0])).toBe(true);
    expect(gradeQuestion(multi, [0])).toBe(false);
    const text = blankQuestion("TEXT", "3", { prompt: "I ______ happy.", accepted: ["am", "'m"] });
    expect(gradeQuestion(text, " AM ")).toBe(true);
    expect(gradeQuestion(text, "is")).toBe(false);
    expect(gradeQuestion(text, "")).toBe(false);
  });
  it("câu viết lại: viết cả câu hay chỉ phần tiếp theo đều đúng", () => {
    const q = blankQuestion("TEXT", "18", { prompt: "No house is older than this house.\n→ This house is ______", accepted: ["This house is the oldest."] });
    expect(gradeQuestion(q, "the oldest")).toBe(true);
    expect(gradeQuestion(q, "This house is the oldest.")).toBe(true);
    expect(gradeQuestion(q, "older")).toBe(false);
    const short = { ...q, accepted: ["the oldest"] };
    expect(gradeQuestion(short, "This house is the oldest.")).toBe(true);
  });
  it("tự luận và câu chưa có đáp án không chấm máy", () => {
    expect(gradeQuestion(blankQuestion("ESSAY", "1"), "bài")).toBeNull();
    expect(gradeQuestion(blankQuestion("TEXT", "1"), "bài")).toBeNull();
    expect(gradeQuestion(blankQuestion("MCQ", "1"), [0])).toBeNull();
  });
});

it("soát đề: câu trống bị báo, tổng điểm lệch bị báo", () => {
  const r = checkExam(content([3, 3]), 10);
  expect(r).toMatchObject({ total: 2, missing: 2 });
  expect(r.general.join()).toMatch(/Tổng điểm các câu là 6, khác thang điểm 10/);
});

it("hướng dẫn rõ khi chọn file chưa đọc được", () => {
  expect(fileProblem("de.doc", 10)).toMatch(/Lưu thành/);
  expect(fileProblem("de.pdf", 10)).toMatch(/PDF/);
  expect(fileProblem("de.docm", 10)).toMatch(/macro/);
  expect(fileProblem("de.exe", 10)).toMatch(/chưa dùng được/);
  expect(fileProblem("nghe.mp3", 50 * 1024 * 1024)).toMatch(/tối đa 40,0 MB/);
  expect(fileProblem("de.docx", 1000)).toBeNull();
});
