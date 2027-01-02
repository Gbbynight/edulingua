import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PHONETIC_SECTION_PATTERN } from "@/lib/exam-category";
import { classifyLesson, groupByKind, lessonKind, compareSets, nextLesson, setRef, setRefGrade, shortSetName, type SkillLesson } from "@/lib/skill-lessons";

const g = (part: string, title: string, questionCount = 10, phoneticCount = 0) => ({ part, title, questionCount, phoneticCount });
const L = (o: Partial<SkillLesson>): SkillLesson => ({ groupId: `${o.setCode}-${o.position}`, setCode: "HSG6-BD01", setName: "Bộ đề 1", grade: 6, position: 1, kind: "Viết lại câu", category: "VIET", questionCount: 10, locked: false, attemptId: null, inReview: false, ...o });

describe("Luyện theo kĩ năng", () => {
  it("xếp bài đúng kĩ năng", () => {
    expect(classifyLesson(g("LANGUAGE", "Bài 1. Phát âm", 10, 10))).toBe("PHAT_AM");
    expect(classifyLesson(g("LANGUAGE", "Bài 2. Chọn đáp án đúng"))).toBe("KIEN_THUC");
    expect(classifyLesson(g("READING", "Bài 8. Tìm và sửa lỗi sai"))).toBe("KIEN_THUC");
    expect(classifyLesson(g("READING", "Bài 5. Đọc hiểu"))).toBe("DOC");
    expect(classifyLesson(g("WRITING", "Bài 7. Viết lại câu"))).toBe("VIET");
    expect(classifyLesson(g("LISTENING", "Bài 1. Nghe"))).toBeNull();
  });
  it("tên ngắn", () => {
    expect(lessonKind("Bài 11. Viết câu theo gợi ý")).toBe("Viết câu theo gợi ý");
    expect(lessonKind("Bài 1.")).toBe("Bài 1.");
    expect(shortSetName("Bộ đề 6 – Học sinh giỏi Tiếng Anh 6")).toBe("Bộ đề 6");
  });
  it("cách gọi đề: theo tên Bộ đề, Chuyên đề; tên kiểu khác thì dùng mã", () => {
    expect(setRef({ code: "HSG9-BD05", title: "Bộ đề 1 – Học sinh giỏi Tiếng Anh 9" })).toBe("Bộ đề 1");
    expect(setRef({ code: "HSG9-DH01", title: "Chuyên đề Đọc hiểu – HSG lớp 9" })).toBe("Chuyên đề Đọc hiểu");
    expect(setRef({ code: "HSG8-01", title: "Đề HSG Lớp 8 – Đề số 1" })).toBe("HSG8-01");
    expect(setRefGrade({ code: "HSG9-BD05", title: "Bộ đề 1 – Học sinh giỏi Tiếng Anh 9", grade: 9 })).toBe("Bộ đề 1 lớp 9");
    expect(setRefGrade({ code: "HSG8-01", title: "Đề HSG Lớp 8 – Đề số 1", grade: 8 })).toBe("HSG8-01");
  });
  it("thứ tự: làm được trước, theo khối, Bộ đề theo số, đề không đánh số sau", () => {
    const s = (code: string, title: string, grade: number, takeable = true) => ({ code, title, grade, takeable });
    const r = [s("CHUYEN-01", "Đề luyện thi", 9, false), s("HSG6-01", "Đề số 1", 6), s("HSG9-BD06", "Bộ đề 2 – A", 9), s("HSG9-BD05", "Bộ đề 1 – A", 9), s("HSG6-BD10", "Bộ đề 10 – A", 6), s("HSG6-BD02", "Bộ đề 2 – A", 6)].sort(compareSets);
    expect(r.map((x) => x.code)).toEqual(["HSG6-BD02", "HSG6-BD10", "HSG6-01", "HSG9-BD05", "HSG9-BD06", "CHUYEN-01"]);
  });
  it.each([["hsg6", 100], ["hsg7", 100], ["hsg8", 100], ["hsg9", 100]])("%s: Bộ đề đánh số liên tục từ 1, theo thứ tự mã", (dir, n) => {
    const titles = readdirSync(`content/${dir}`).filter((f) => /-BD\d+\.json$/.test(f)).sort((a, b) => a.localeCompare(b, "en", { numeric: true })).map((f) => shortSetName(JSON.parse(readFileSync(`content/${dir}/${f}`, "utf8")).title));
    expect(titles).toEqual(Array.from({ length: n }, (_, i) => `Bộ đề ${i + 1}`));
  });
  it("gom theo dạng, dạng nhiều bài trước, bộ đề theo số", () => {
    const r = groupByKind([L({ setCode: "HSG6-BD10" }), L({ setCode: "HSG6-BD09" }), L({ kind: "Sắp xếp câu", position: 3 })]);
    expect(r.map((x) => [x.kind, x.lessons.map((l) => l.setCode)])).toEqual([["Viết lại câu", ["HSG6-BD09", "HSG6-BD10"]], ["Sắp xếp câu", ["HSG6-BD01"]]]);
  });
  it("bài tiếp theo: cùng kĩ năng, cùng khối, bỏ qua bài khóa; hết thì không có", () => {
    const a = L({}), locked = L({ setCode: "HSG6-BD02", locked: true }), b = L({ setCode: "HSG6-BD03" });
    const others = [L({ setCode: "HSG7-BD01", grade: 7 }), L({ position: 2, category: "DOC" })];
    expect(nextLesson([b, a, locked, ...others], a)?.setCode).toBe("HSG6-BD03");
    expect(nextLesson([a, b, ...others], b)).toBeNull();
  });
  it("mọi bài trong các Bộ đề lớp 6 đều có kĩ năng và tên dạng bài", () => {
    for (const f of readdirSync("content/hsg6").filter((x) => x.endsWith(".json")))
      for (const x of JSON.parse(readFileSync(`content/hsg6/${f}`, "utf8")).groups) {
        const phonetic = x.questions.filter((q: { section: string }) => new RegExp(PHONETIC_SECTION_PATTERN).test(q.section.toLowerCase())).length;
        const expected = /Phát âm|Trọng âm/.test(x.title) ? "PHAT_AM" : /lỗi sai|gạch chân sai/.test(x.title) ? "KIEN_THUC" : { LISTENING: null, LANGUAGE: "KIEN_THUC", READING: "DOC", WRITING: "VIET" }[x.part as string];
        expect(classifyLesson(g(x.part, x.title, x.questions.length, phonetic)), `${f} ${x.title}`).toBe(expected);
        expect(lessonKind(x.title)).not.toMatch(/^Bài \d/);
      }
  });
});
