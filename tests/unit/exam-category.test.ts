import { describe, expect, it } from "vitest";
import { classifyByTitle, classifyExamSet } from "@/lib/exam-category";

const c = (o: Partial<{ listening: number; language: number; reading: number; writing: number; phonetics: number }>) => ({ listening: 0, language: 0, reading: 0, writing: 0, phonetics: 0, ...o });

describe("classifyExamSet", () => {
  it("đề đủ 4 phần (hoặc 3 phần) là Bộ đề", () => {
    expect(classifyExamSet(c({ listening: 5, language: 14, reading: 5, writing: 4, phonetics: 6 }), "x")).toBe("BO_DE");
    expect(classifyExamSet(c({ language: 10, reading: 5, writing: 4 }), "x")).toBe("BO_DE");
  });
  it("bộ ngữ pháp có vài câu viết lại vẫn là Kiến thức ngôn ngữ", () => {
    expect(classifyExamSet(c({ language: 36, writing: 4 }), "HSG lớp 9 – Ngữ pháp & từ vựng")).toBe("KIEN_THUC");
  });
  it("bộ toàn câu ngữ âm, trọng âm", () => {
    expect(classifyExamSet(c({ language: 12, phonetics: 10 }), "x")).toBe("PHAT_AM");
  });
  it("bộ đọc hiểu, bộ viết", () => {
    expect(classifyExamSet(c({ reading: 24 }), "x")).toBe("DOC");
    expect(classifyExamSet(c({ writing: 10, language: 2 }), "x")).toBe("VIET");
  });
  it("đề chỉ có Nghe xếp vào Bộ đề", () => {
    expect(classifyExamSet(c({ listening: 10 }), "x")).toBe("BO_DE");
  });
  it("chưa có câu hỏi thì đoán theo tên", () => {
    expect(classifyExamSet(c({}), "Đề HSG Lớp 9 – Viết lại câu & Word form")).toBe("VIET");
  });
});

describe("classifyByTitle", () => {
  it.each([
    ["Đề luyện Lớp 7 – 4 kỹ năng tổng hợp", "BO_DE"],
    ["Đề HSG Lớp 8 – Cấp Huyện (mô phỏng cấu trúc)", "BO_DE"],
    ["Đề luyện thi vào lớp 10 Chuyên Anh", "BO_DE"],
    ["Đề luyện Lớp 6 – Ngữ âm & Từ vựng cơ bản", "PHAT_AM"],
    ["Đề HSG Lớp 8 – Đọc điền từ & Tìm lỗi sai", "DOC"],
    ["Đề luyện Lớp 7 – Ngữ pháp trọng tâm", "KIEN_THUC"],
  ])("%s → %s", (t, want) => expect(classifyByTitle(t)).toBe(want));
});
