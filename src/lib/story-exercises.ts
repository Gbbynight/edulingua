/**
 * Bài tập sau truyện: đọc hiểu (trắc nghiệm), từ vựng (trắc nghiệm / điền từ), kể lại (giáo viên nhận xét).
 * Thuật toán chấm thuần – có unit test.
 */
export type ChoiceItem = { id: string; kind: "MCQ"; prompt: string; options: string[]; answer: number; explanationVi: string };
export type GapItem = { id: string; kind: "GAP"; prompt: string; hintVi?: string; accepted: string[]; explanationVi: string };
export type StoryExercises = {
  comprehension: ChoiceItem[];
  vocabulary: (ChoiceItem | GapItem)[];
  retell: { promptVi: string; guide: string[]; keywords: string[]; minWords: number };
};
export type StoryExerciseResult = { id: string; section: "comprehension" | "vocabulary"; correct: boolean; given: string | number | null; expected: string };

export type PublicItem = { id: string; kind: "MCQ" | "GAP"; prompt: string; options?: string[]; hintVi?: string };

/** Bỏ đáp án trước khi gửi xuống trình duyệt. */
export function publicExercises(ex: StoryExercises) {
  const strip = (i: ChoiceItem | GapItem): PublicItem => (i.kind === "MCQ" ? { id: i.id, kind: "MCQ", prompt: i.prompt, options: i.options } : { id: i.id, kind: "GAP", prompt: i.prompt, hintVi: i.hintVi });
  return { comprehension: ex.comprehension.map(strip), vocabulary: ex.vocabulary.map(strip), retell: ex.retell };
}

const norm = (s: string) => s.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").replace(/[.!?]+$/, "");

export function gradeStoryExercises(ex: StoryExercises, answers: Record<string, string | number | undefined | null>) {
  const results: StoryExerciseResult[] = [];
  const all: [StoryExerciseResult["section"], ChoiceItem | GapItem][] = [
    ...ex.comprehension.map((i) => ["comprehension", i] as [StoryExerciseResult["section"], ChoiceItem]),
    ...ex.vocabulary.map((i) => ["vocabulary", i] as [StoryExerciseResult["section"], ChoiceItem | GapItem]),
  ];
  for (const [section, item] of all) {
    const given = answers[item.id];
    if (item.kind === "MCQ") {
      const n = typeof given === "number" ? given : given === undefined || given === null || given === "" ? null : Number(given);
      const ok = n !== null && Number.isInteger(n) && n === item.answer;
      results.push({ id: item.id, section, correct: ok, given: n !== null && Number.isInteger(n) && n >= 0 && n < item.options.length ? n : null, expected: item.options[item.answer] });
    } else {
      const g = typeof given === "string" ? given.slice(0, 100) : null;
      const ok = g !== null && item.accepted.some((a) => norm(a) === norm(g));
      results.push({ id: item.id, section, correct: ok, given: g, expected: item.accepted[0] });
    }
  }
  return { results, score: results.filter((r) => r.correct).length, maxScore: results.length };
}

export function countWords(s: string) {
  return (s.trim().match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []).length;
}

/** Từ khóa gợi ý học sinh đã dùng trong bài kể lại (không chấm điểm – chỉ hỗ trợ). */
export function keywordsUsed(text: string, keywords: string[]) {
  const t = ` ${text.toLowerCase().replace(/[^a-z0-9' ]+/g, " ")} `;
  return keywords.filter((k) => t.includes(` ${k.toLowerCase()}`));
}
