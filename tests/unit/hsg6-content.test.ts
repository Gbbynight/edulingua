import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { describeIssues, findDuplicates, importExamSchema } from "@/lib/exam-import";
import { classifyExamSet } from "@/lib/exam-category";
import { normalizeText } from "@/lib/grading";

const dir = path.resolve(__dirname, "../../content/hsg6");
const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();

describe("Bộ đề HSG lớp 6 (content/hsg6)", () => {
  const seen = new Map<string, string>();
  it.each(files)("%s: đúng khuôn, đủ giải thích – dịch – phát âm – tổng kết, không trùng câu", (file) => {
    const raw = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
    const parsed = importExamSchema.safeParse(raw);
    expect(parsed.success ? [] : describeIssues(parsed.error)).toEqual([]);
    if (!parsed.success) return;
    const exam = parsed.data;
    expect(`${exam.code}.json`).toBe(file);
    const { keep, duplicates } = findDuplicates(exam, seen);
    expect(duplicates).toEqual([]);
    keep.forEach((k) => seen.set(k.hash, `${exam.code} câu ${k.position}`));
    for (const g of exam.groups) {
      expect(g.summaryVi, g.title).toBeTruthy();
      if (g.passage) expect(g.passageVi, g.title).toBeTruthy();
      for (const q of g.questions) {
        if (q.type === "ESSAY") continue;
        expect(q.translationVi, q.prompt).toBeTruthy();
        expect(q.speakEn, q.prompt).toBeTruthy();
        expect(q.speakEn, q.prompt).not.toMatch(/_|\*|→|\/ /);
        // Câu có chỗ trống: câu để nghe phải chứa đáp án
        if (/___/.test(q.prompt) && q.type === "MCQ")
          for (const part of q.options![q.correctIndex!].split(" / ")) expect(normalizeText(q.speakEn!), q.prompt).toContain(normalizeText(part));
      }
    }
    const n = (p: string) => exam.groups.filter((g) => g.part === p).reduce((s, g) => s + g.questions.length, 0);
    expect(classifyExamSet({ listening: n("LISTENING"), language: n("LANGUAGE"), reading: n("READING"), writing: n("WRITING"), phonetics: 0 }, exam.title)).toBe("BO_DE");
  });
});
