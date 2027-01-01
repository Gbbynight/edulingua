import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { importExamSchema, questionHash } from "@/lib/exam-import";
import { ENTRANCE_GRADE, examHubHref, gradeLabel, gradeSuffix } from "@/lib/exam-grade";
import { assignmentHref } from "@/lib/assignment-links";
import { reviewFiltersSchema } from "@/lib/review-validation";
import { isCorrect } from "@/lib/grading";
import { setRefGrade } from "@/lib/skill-lessons";

const load = (dir: string, file: string) => importExamSchema.parse(JSON.parse(readFileSync(`content/${dir}/${file}`, "utf8")));
const files = (dir: string) => readdirSync(`content/${dir}`).filter((f) => f.endsWith(".json")).sort();
const CODES = Array.from({ length: 100 }, (_, i) => `V10-BD${String(i + 1).padStart(2, "0")}`);
/** Đề theo cấu trúc tuyển sinh từ năm học 2025–2026: 8 bài, 32 câu trắc nghiệm. */
const NEW_FORMAT = new Set(["V10-BD38", "V10-BD40", ...CODES.slice(40)]);

describe("Nhánh Ôn thi vào 10 THPT", () => {
  it("tên khối", () => {
    expect([gradeLabel(9), gradeLabel(ENTRANCE_GRADE)]).toEqual(["Lớp 9", "Vào 10 THPT"]);
    expect([gradeSuffix(9), gradeSuffix(ENTRANCE_GRADE)]).toEqual(["lớp 9", "vào 10"]);
    expect(setRefGrade({ code: "V10-BD01", title: "Bộ đề 1 – Ôn thi vào 10 THPT môn Tiếng Anh", grade: 10 })).toBe("Bộ đề 1 vào 10");
  });
  it("đường dẫn giữ đúng nhánh; bài được giao mở thẳng bộ đề", () => {
    expect([examHubHref(9), examHubHref(ENTRANCE_GRADE)]).toEqual(["/student/hsg", "/student/hsg?grade=10"]);
    expect(assignmentHref("HSG", "V10-BD01")).toBe("/student/hsg/V10-BD01");
    expect(assignmentHref("HSG", null)).toBe("/student/hsg");
    expect(reviewFiltersSchema.safeParse({ grade: "10" }).success).toBe(true);
    expect(reviewFiltersSchema.safeParse({ grade: "11" }).success).toBe(false);
  });
  it("Bộ đề đánh số liên tục từ 1", () => {
    expect(files("vao10")).toEqual(CODES.map((c) => `${c}.json`).sort());
    CODES.forEach((c, i) => expect(load("vao10", `${c}.json`)).toMatchObject({ code: c, grade: ENTRANCE_GRADE, title: `Bộ đề ${i + 1} – Ôn thi vào 10 THPT môn Tiếng Anh` }));
  });
});

describe.each(CODES)("%s", (code) => {
  const exam = load("vao10", `${code}.json`);
  const questions = exam.groups.flatMap((g) => g.questions);
  it("đúng cấu trúc đề thi: 40 câu, 60 phút, 3 kĩ năng", () => {
    expect(exam.durationMinutes).toBe(60);
    expect(questions).toHaveLength(40);
    expect(exam.groups.map((g) => g.questions.length).sort((a, b) => a - b)).toEqual(NEW_FORMAT.has(code) ? [4, 4, 4, 4, 4, 6, 6, 8] : [5, 5, 5, 5, 5, 5, 10]);
    expect(new Set(exam.groups.map((g) => g.part))).toEqual(new Set(["LANGUAGE", "READING", "WRITING"]));
  });
  it("đủ dữ liệu để luyện từng câu", () => {
    for (const g of exam.groups) {
      expect(g.summaryVi, g.title).toBeTruthy();
      if (g.passage) expect(g.passageVi?.split("\n\n").length, g.title).toBe(g.passage.split("\n\n").length);
      if (g.passage?.includes("(1) ___")) for (const n of g.questions.map((_, i) => i + 1)) expect(g.passageVi, g.title).toContain(`(${n})`);
    }
    for (const q of questions) {
      expect(q.translationVi, q.prompt).toBeTruthy();
      expect(q.translationVi, q.prompt).not.toMatch(/ {2}|\{/);
      expect(q.speakEn, q.prompt).toBeTruthy();
      expect(q.speakEn, q.prompt).not.toMatch(/_|\[|→|\*/);
      if (q.section === "Tìm lỗi sai") { // câu đọc mẫu là câu đã sửa
        expect(q.speakEn).not.toBe(q.prompt.split("\n")[1].replace(/\*\*/g, ""));
        expect(q.whyCorrect).toContain(`Sửa: ${q.options![q.correctIndex!]} → `);
        continue;
      }
      const right = q.type === "MCQ" ? [q.options![q.correctIndex!]] : q.accepted!;
      expect(right.some((a) => q.speakEn!.toLowerCase().includes(a.replace(/\*\*|\.$/g, "").toLowerCase())), q.prompt).toBe(true);
    }
  });
  it("trắc nghiệm: đáp án rải đều, không lặp phương án, giải thích đủ ba phương án sai", () => {
    const mcq = questions.filter((q) => q.type === "MCQ");
    expect(mcq).toHaveLength(NEW_FORMAT.has(code) ? 32 : 25);
    for (const k of [0, 1, 2, 3]) expect(mcq.filter((q) => q.correctIndex === k).length).toBeGreaterThanOrEqual(5);
    for (const q of mcq) {
      expect(new Set(q.options).size, q.prompt).toBe(4);
      expect(q.wrongOptions?.map((w) => w.index), q.prompt).toEqual([0, 1, 2, 3].filter((i) => i !== q.correctIndex));
    }
  });
  it("câu tự luận: nhận đáp án mẫu, có hay không có dấu chấm cuối", () => {
    for (const q of questions) {
      if (q.type !== "TEXT") continue;
      const ok = (given: string) => isCorrect({ id: "x", points: 1, type: "TEXT", answer: { accepted: q.accepted } }, given);
      const first = q.accepted![0].replace(/\.$/, "");
      expect(ok(first), q.prompt).toBe(true);
      expect(ok(`${first}.`), q.prompt).toBe(true);
    }
  });
});

it("không câu nào trùng nhau, kể cả với đề lớp 6 và lớp 9", () => {
  const seen = new Map<string, string>();
  for (const dir of ["hsg6", "hsg9"]) for (const f of files(dir)) for (const q of load(dir, f).groups.flatMap((g) => g.questions)) seen.set(questionHash(q), f);
  for (const f of files("vao10"))
    for (const q of load("vao10", f).groups.flatMap((g) => g.questions)) {
      const h = questionHash(q);
      expect(seen.get(h), `${f}: ${q.prompt} ${q.options ?? ""}`).toBeUndefined();
      seen.set(h, f);
    }
});
