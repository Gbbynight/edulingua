import { describe, expect, it } from "vitest";
import { classifyByTitle, classifyExamSet, defaultCategory, isExamCategory } from "@/lib/exam-category";

const c = (o: Partial<{ listening: number; language: number; reading: number; writing: number; phonetics: number }>) => ({ listening: 0, language: 0, reading: 0, writing: 0, phonetics: 0, ...o });

describe("classifyExamSet", () => {
  it("đề đủ 4 phần (hoặc 3 phần) là Bộ đề", () => {
    expect(classifyExamSet(c({ listening: 5, language: 14, reading: 5, writing: 4, phonetics: 6 }), "x")).toBe("BO_DE");
    expect(classifyExamSet(c({ language: 10, reading: 5, writing: 4 }), "x")).toBe("BO_DE");
  });
  it("bộ ngữ pháp có vài câu viết lại vẫn là Kiến thức ngôn ngữ", () => {
    expect(classifyExamSet(c({ language: 36, writing: 4 }), "HSG lớp 9 – Ngữ pháp & từ vựng")).toBe("KIEN_THUC");
  });
  it("dưới 3 kĩ năng thì không phải Bộ đề, kể cả khi tên là \"Bộ đề N\"", () => {
    expect(classifyExamSet(c({ reading: 24 }), "Bộ đề 1 – Đọc hiểu HSG lớp 9")).toBe("DOC");
    expect(classifyExamSet(c({ language: 36, writing: 4 }), "Bộ đề 2 – Ngữ pháp")).toBe("KIEN_THUC");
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
    expect(classifyExamSet(c({ listening: 20, reading: 15 }), "x")).toBe("DOC");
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
    ["Chuyên đề Đọc hiểu – HSG lớp 9", "DOC"],
    ["Đề luyện Lớp 6 – Ngữ âm & Từ vựng cơ bản", "PHAT_AM"],
    ["Đề HSG Lớp 8 – Đọc điền từ & Tìm lỗi sai", "DOC"],
    ["Đề luyện Lớp 7 – Ngữ pháp trọng tâm", "KIEN_THUC"],
  ])("%s → %s", (t, want) => expect(classifyByTitle(t)).toBe(want));
});

import { readdirSync, readFileSync } from "node:fs";

describe("bộ đề trong content/hsg9 được xếp đúng dạng bài", () => {
  const counts = (file: string) => {
    const d = JSON.parse(readFileSync(`content/hsg9/${file}`, "utf8")) as { groups: { part: string; questions: { section: string }[] }[] };
    const c = { listening: 0, language: 0, reading: 0, writing: 0, phonetics: 0 };
    for (const g of d.groups) for (const q of g.questions) {
      const key = g.part.toLowerCase() as "listening" | "language" | "reading" | "writing";
      c[key]++;
      if (g.part === "LANGUAGE" && /^(ngữ âm|trọng âm|phát âm)/.test(q.section.toLowerCase())) c.phonetics++;
    }
    return c;
  };
  it.each([
    ["HSG9-PA01.json", "PHAT_AM"],
    ["HSG9-NP01.json", "KIEN_THUC"],
    ["HSG9-DH01.json", "DOC"],
    ["HSG9-VT01.json", "VIET"],
    ["HSG9-BD05.json", "BO_DE"],
    ["HSG9-BD06.json", "BO_DE"],
    ["HSG9-BD07.json", "BO_DE"],
    ["HSG9-BD16.json", "BO_DE"],
    ["HSG9-BD26.json", "BO_DE"],
    ["HSG9-BD36.json", "BO_DE"],
    ["HSG9-BD46.json", "BO_DE"],
    ["HSG9-BD56.json", "BO_DE"],
  ])("%s → %s", (f, want) => expect(classifyExamSet(counts(f), JSON.parse(readFileSync(`content/hsg9/${f}`, "utf8")).title)).toBe(want));
});

describe("tên bộ đề khớp với số kĩ năng", () => {
  const files = ["hsg6", "hsg9"].flatMap((d) => readdirSync(`content/${d}`).filter((f) => f.endsWith(".json")).map((f) => `content/${d}/${f}`));
  it.each(files)("%s: tên \"Bộ đề\" khi và chỉ khi có từ 3 kĩ năng", (f) => {
    const d = JSON.parse(readFileSync(f, "utf8")) as { title: string; groups: { part: string }[] };
    expect(/^Bộ đề \d+/.test(d.title)).toBe(new Set(d.groups.map((g) => g.part)).size >= 3);
  });
});

describe("defaultCategory", () => {
  const s = (category: "PHAT_AM" | "KIEN_THUC" | "DOC" | "VIET" | "BO_DE", takeable: boolean) => ({ category, takeable });
  it("có Bộ đề làm được thì mở Bộ đề", () => expect(defaultCategory([s("PHAT_AM", true), s("BO_DE", true)])).toBe("BO_DE"));
  it("Bộ đề chưa làm được thì mở dạng có đề làm được", () => expect(defaultCategory([s("BO_DE", false), s("DOC", false), s("PHAT_AM", true)])).toBe("PHAT_AM"));
  it("đang làm dở đề dạng khác thì mở đúng dạng đó để làm tiếp", () => expect(defaultCategory([s("BO_DE", true), { ...s("DOC", true), resumable: true }])).toBe("DOC"));
  it("giá trị lạ trên địa chỉ trang không được coi là dạng bài", () => {
    for (const v of ["toString", "constructor", "all", "", undefined, ["BO_DE"]]) expect(isExamCategory(v)).toBe(false);
    expect(isExamCategory("BO_DE")).toBe(true);
    expect(isExamCategory("NGHE")).toBe(true);
  });
  it("chưa có đề nào làm được thì ưu tiên Bộ đề đang soạn, rồi dạng có đề", () => {
    expect(defaultCategory([s("VIET", false), s("BO_DE", false)])).toBe("BO_DE");
    expect(defaultCategory([s("DOC", false)])).toBe("DOC");
    expect(defaultCategory([])).toBe("BO_DE");
  });
});
