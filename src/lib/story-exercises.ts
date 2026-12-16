/**
 * Bài tập sau truyện: đọc hiểu (trắc nghiệm), từ vựng (trắc nghiệm / điền từ), kể lại (giáo viên nhận xét).
 * Thuật toán chấm thuần – có unit test.
 */
export type ChoiceItem = { id: string; kind: "MCQ"; prompt: string; options: string[]; answer: number; explanationVi: string; evidence?: string };
export type GapItem = { id: string; kind: "GAP"; prompt: string; hintVi?: string; accepted: string[]; explanationVi: string; evidence?: string };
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

/** Tách điểm đọc hiểu / từ vựng từ kết quả chấm. */
export function sectionScores(results: StoryExerciseResult[]) {
  const sec = (k: StoryExerciseResult["section"]) => {
    const r = results.filter((x) => x.section === k);
    return { correct: r.filter((x) => x.correct).length, total: r.length, unanswered: r.filter((x) => x.given === null || x.given === "").length };
  };
  return { comprehension: sec("comprehension"), vocabulary: sec("vocabulary") };
}

/** Lời động viên theo tỉ lệ đúng (tiếng Việt, nhẹ nhàng, không chê bai). */
export function encouragement(correct: number, total: number) {
  const p = total ? correct / total : 0;
  if (p === 1) return { title: "Xuất sắc! 🎉", text: "Em trả lời đúng tất cả. Hãy thử kể lại thật hay và ghi âm phần kể nhé!" };
  if (p >= 0.8) return { title: "Rất tốt! 🌟", text: "Em hiểu truyện rất chắc. Xem lại vài câu chưa đúng để hoàn hảo hơn nhé." };
  if (p >= 0.5) return { title: "Khá lắm! 💪", text: "Em đã nắm được ý chính. Đọc lại đoạn có dẫn chứng rồi làm lại để tiến bộ hơn." };
  return { title: "Cố lên nào! 🌱", text: "Không sao cả – mỗi lần đọc lại là một lần tiến bộ. Em nghe truyện chậm rồi thử lại nhé." };
}

/** Rubric chấm phần kể lại – 4 tiêu chí, mỗi tiêu chí 1–4 điểm (tổng 16). */
export type RetellRubric = { content: number; vocabulary: number; grammar: number; coherence: number };
export const RUBRIC: { key: keyof RetellRubric; label: string; levels: [string, string, string, string] }[] = [
  { key: "content", label: "Nội dung & mức độ hiểu truyện", levels: ["Thiếu nhiều ý chính, hiểu sai truyện", "Có một số ý chính, còn sai/thiếu", "Đủ hầu hết ý chính, đúng trình tự", "Đủ ý chính, đúng trình tự, có chi tiết hay/suy nghĩ riêng"] },
  { key: "vocabulary", label: "Từ vựng", levels: ["Rất ít từ phù hợp, nhiều từ sai", "Từ vựng đơn giản, còn lặp/sai", "Dùng đúng phần lớn từ khóa của truyện", "Từ vựng phong phú, chính xác, dùng tốt từ khóa"] },
  { key: "grammar", label: "Ngữ pháp", levels: ["Nhiều lỗi làm khó hiểu", "Lỗi thường gặp (thì, chia động từ)", "Ít lỗi, chủ yếu đúng thì quá khứ", "Hầu như không lỗi, có câu phức"] },
  { key: "coherence", label: "Mạch lạc & diễn đạt", levels: ["Rời rạc, khó theo dõi", "Ý nối chưa mượt, ít từ nối", "Mạch lạc, có từ nối (first, then, finally…)", "Trôi chảy, liên kết chặt, diễn đạt tự nhiên"] },
];
export function rubricTotal(r: RetellRubric | null | undefined) {
  return r ? r.content + r.vocabulary + r.grammar + r.coherence : null;
}
