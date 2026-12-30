import ExcelJS from "exceljs";
import { describe, expect, it } from "vitest";
import { isTrial, sourceNoteFor } from "@/lib/exam-labels";
import { buildClassReportWorkbook } from "@/server/services/report-export";
import type { ClassExamReport } from "@/server/services/report.service";
import { summarizeClassResults } from "@/lib/class-report";

describe("dòng nhắc chờ rà soát", () => {
  it("chỉ bộ đề Thử nghiệm mới có dòng nhắc", () => {
    expect(["DRAFT", "IN_REVIEW", "PUBLISHED", "ARCHIVED"].filter(isTrial)).toEqual(["IN_REVIEW"]);
  });
  it.each([
    ["Bài đọc được viết mới theo cùng dạng bài; chờ giáo viên duyệt.", "Bài đọc được viết mới theo cùng dạng bài."],
    ["Câu chữ đã được viết lại, đang chờ giáo viên duyệt", "Câu chữ đã được viết lại"],
    ["Viết mới (chờ giáo viên duyệt).", "Viết mới."],
    ["Chờ giáo viên duyệt.", null],
    ["Biên soạn lại theo dạng bài của Bộ đề HSG lớp 6 (đề 31).", "Biên soạn lại theo dạng bài của Bộ đề HSG lớp 6 (đề 31)."],
  ])("bộ đã phát hành: %s", (note, shown) => {
    expect(sourceNoteFor(note, "PUBLISHED")).toBe(shown);
    expect(sourceNoteFor(note, "ARCHIVED")).toBe(shown);
  });
  it("bản nháp và bản thử nghiệm giữ nguyên ghi chú", () => {
    const note = "Viết mới; chờ giáo viên duyệt.";
    expect(sourceNoteFor(note, "DRAFT")).toBe(note);
    expect(sourceNoteFor(note, "IN_REVIEW")).toBe(note);
    expect(sourceNoteFor(null, "PUBLISHED")).toBeNull();
  });
  it.each([["PUBLISHED", false], ["IN_REVIEW", true]] as const)("file Excel của lớp, bộ đề %s", async (status, shown) => {
    const report: ClassExamReport = {
      cls: { id: "c", name: "6A", grade: 6, schoolYear: "2026-2027" },
      exam: { code: "X", title: "Đề X", grade: 6, status, durationMinutes: 10, questionCount: 0 },
      questions: [], rows: [], summary: summarizeClassResults([], []),
    };
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load((await buildClassReportWorkbook(report, "GV")) as unknown as ArrayBuffer);
    const text: string[] = [];
    wb.eachSheet((ws) => ws.eachRow((r) => r.eachCell((c) => void text.push(String(c.value)))));
    expect(text.some((t) => t.includes("Ghi chú: điểm chấm tự động"))).toBe(true);
    expect(text.some((t) => t.includes("chờ giáo viên rà soát"))).toBe(shown);
  });
});
