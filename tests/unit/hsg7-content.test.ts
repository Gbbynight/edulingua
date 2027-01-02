import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { importExamSchema, questionHash } from "@/lib/exam-import";
import { isCorrect } from "@/lib/grading";

const load = (dir: string, file: string) => importExamSchema.parse(JSON.parse(readFileSync(`content/${dir}/${file}`, "utf8")));
const files = (dir: string) => readdirSync(`content/${dir}`).filter((f) => f.endsWith(".json")).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
const CODES = Array.from({ length: 100 }, (_, i) => `HSG7-BD${String(i + 1).padStart(2, "0")}`);

it("Bộ đề lớp 7: đánh số liên tục từ 1 đến 100", () => {
  expect(files("hsg7")).toEqual(CODES.map((c) => `${c}.json`));
  CODES.forEach((c, i) => expect(load("hsg7", `${c}.json`)).toMatchObject({ code: c, grade: 7, title: `Bộ đề ${i + 1} – Học sinh giỏi Tiếng Anh 7` }));
});

describe.each(CODES)("%s", (code) => {
  const exam = load("hsg7", `${code}.json`);
  const questions = exam.groups.flatMap((g) => g.questions);
  it("đúng cấu trúc: 70 câu, 13 bài, 85 phút, 4 kĩ năng, hai bài Nghe ở đầu", () => {
    expect(exam.durationMinutes).toBe(85);
    expect(exam.groups.map((g) => g.questions.length)).toEqual([5, 5, 5, 5, 10, 5, 5, 5, 5, 5, 5, 5, 5]);
    expect(exam.groups.map((g) => g.part === "LISTENING")).toEqual(exam.groups.map((_, i) => i < 2));
    expect(new Set(exam.groups.map((g) => g.part))).toEqual(new Set(["LISTENING", "LANGUAGE", "READING", "WRITING"]));
    expect(exam.sourceNote).not.toContain("bài nghe"); // đổi ghi chú nguồn thì trang không nhận là "chỉ thêm phần Nghe"
    exam.groups.forEach((g, i) => expect(g.title).toMatch(new RegExp(`^Bài ${i + 1}\\. `)));
  });
  it("đủ dữ liệu để luyện từng câu", () => {
    for (const g of exam.groups) {
      expect(g.summaryVi, g.title).toBeTruthy();
      if (g.passage) expect(g.passageVi?.split("\n\n").length, g.title).toBe(g.passage.split("\n\n").length);
      if (g.passage?.includes("(1) ___")) for (const n of g.questions.map((_, i) => i + 1)) expect(g.passageVi, g.title).toContain(`(${n})`);
    }
    for (const q of questions) {
      for (const s of [q.explanationVi, q.whyCorrect, q.translationVi]) expect(s?.trim().length, q.prompt).toBeGreaterThan(1);
      expect(q.translationVi, q.prompt).not.toMatch(/ {2}|\{/);
      expect(q.speakEn, q.prompt).toBeTruthy();
      expect(q.speakEn, q.prompt).not.toMatch(/_|\[|→|\*/);
      const right = q.type === "MCQ" ? [q.options![q.correctIndex!]] : q.accepted!;
      if (!/lỗi/i.test(q.section)) expect(right.some((a) => q.speakEn!.toLowerCase().includes(a.replace(/\*\*|\.$/g, "").toLowerCase())), `${q.prompt} | ${q.speakEn}`).toBe(true);
    }
  });
  it("trắc nghiệm: đáp án rải đều, không lặp phương án, giải thích đủ ba phương án sai", () => {
    const mcq = questions.filter((q) => q.type === "MCQ");
    expect([30, 35]).toContain(mcq.length);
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

it("không câu nào trùng nhau, kể cả với đề lớp 6, lớp 8, lớp 9 và vào 10", () => {
  const seen = new Map<string, string>();
  for (const dir of ["hsg6", "hsg8", "hsg9", "vao10"]) for (const f of files(dir)) for (const q of load(dir, f).groups.flatMap((g) => g.questions)) seen.set(questionHash(q), f);
  const dup: string[] = [];
  for (const f of files("hsg7"))
    for (const q of load("hsg7", f).groups.flatMap((g) => g.questions)) {
      const h = questionHash(q);
      if (seen.has(h)) dup.push(`${f} = ${seen.get(h)}: ${q.prompt} ${q.options ?? ""}`);
      seen.set(h, f);
    }
  expect(dup).toEqual([]);
});
