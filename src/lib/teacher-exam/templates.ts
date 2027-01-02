import { blankGroup, blankQuestion, type ExamContent, type Part, type QType } from "./model";

/** Khung đề dựng sẵn. Chỉ là điểm bắt đầu: giáo viên thêm, bớt phần và câu tùy ý. */
type Row = { section: string; title: string; part: Part; type: QType; from: number; to: number; points: number; instructions: string; options?: number };
export type ExamTemplate = { key: string; name: string; note: string; scale: number; minutes: number; rows: Row[] };

export const TEMPLATES: ExamTemplate[] = [
  {
    key: "QUIZ20",
    name: "Kiểm tra 20 câu",
    note: "12 câu trắc nghiệm, 4 câu điền từ, 4 câu viết lại. Thang điểm 10.",
    scale: 10,
    minutes: 45,
    rows: [
      { section: "", title: "Part 1", part: "LANGUAGE", type: "MCQ", from: 1, to: 12, points: 0.5, instructions: "Choose the best answer A, B, C or D to complete each sentence." },
      { section: "", title: "Part 2", part: "LANGUAGE", type: "TEXT", from: 13, to: 16, points: 0.5, instructions: "Write the correct form of the word in brackets." },
      { section: "", title: "Part 3", part: "WRITING", type: "TEXT", from: 17, to: 20, points: 0.5, instructions: "Rewrite the sentences so that they have the same meaning as the first ones." },
    ],
  },
  {
    key: "HSG105",
    name: "Đề HSG 105 câu",
    note: "4 phần Nghe, Từ vựng - Ngữ pháp, Đọc, Viết. Thang điểm 20, câu 16-35 mỗi câu 0,15 điểm.",
    scale: 20,
    minutes: 150,
    rows: [
      { section: "SECTION I. LISTENING", title: "Part 1", part: "LISTENING", type: "MCQ", from: 1, to: 5, points: 0.2, options: 3, instructions: "Listen and choose the correct answer A, B or C." },
      { section: "SECTION I. LISTENING", title: "Part 2", part: "LISTENING", type: "TEXT", from: 6, to: 15, points: 0.2, instructions: "Listen and complete the notes. Write no more than two words or a number for each answer." },
      { section: "SECTION II. LEXICO-GRAMMAR", title: "Part 1", part: "LANGUAGE", type: "MCQ", from: 16, to: 35, points: 0.15, instructions: "Choose the best answer A, B, C or D to complete each sentence." },
      { section: "SECTION II. LEXICO-GRAMMAR", title: "Part 2", part: "LANGUAGE", type: "TEXT", from: 36, to: 45, points: 0.2, instructions: "Write the correct form of the word in brackets." },
      { section: "SECTION II. LEXICO-GRAMMAR", title: "Part 3", part: "LANGUAGE", type: "TEXT", from: 46, to: 50, points: 0.2, instructions: "Each of the following sentences has one error. Find and correct it." },
      { section: "SECTION II. LEXICO-GRAMMAR", title: "Part 4", part: "LANGUAGE", type: "TEXT", from: 51, to: 55, points: 0.2, instructions: "Fill in each blank with a suitable preposition." },
      { section: "SECTION III. READING", title: "Part 1", part: "READING", type: "MCQ", from: 56, to: 65, points: 0.2, instructions: "Read the passage and choose the best option for each blank." },
      { section: "SECTION III. READING", title: "Part 2", part: "READING", type: "MCQ", from: 66, to: 75, points: 0.2, instructions: "Read the passage and choose the best answer to each question." },
      { section: "SECTION III. READING", title: "Part 3", part: "READING", type: "TEXT", from: 76, to: 85, points: 0.2, instructions: "Read the text and write ONE suitable word for each blank." },
      { section: "SECTION IV. WRITING", title: "Part 1", part: "WRITING", type: "TEXT", from: 86, to: 95, points: 0.2, instructions: "Finish each sentence so that it has the same meaning as the first one." },
      { section: "SECTION IV. WRITING", title: "Part 2", part: "WRITING", type: "TEXT", from: 96, to: 105, points: 0.2, instructions: "Complete the second sentence so that it has a similar meaning to the first one, using the word given." },
    ],
  },
];

export function contentFromTemplate(t: ExamTemplate): ExamContent {
  return {
    notes: [],
    groups: t.rows.map((r) =>
      blankGroup(r.part, {
        section: r.section,
        title: r.title,
        instructions: r.instructions,
        questions: Array.from({ length: r.to - r.from + 1 }, (_, i) => blankQuestion(r.type, String(r.from + i), { points: r.points, ...(r.type === "MCQ" ? { options: Array(r.options ?? 4).fill("") } : {}) })),
      }),
    ),
  };
}

/** Áp điểm từng câu theo khung mẫu, dựa vào SỐ CÂU. Chỉ dùng được khi đề có đủ các số câu của mẫu. */
export function applyTemplatePoints(c: ExamContent, t: ExamTemplate): ExamContent | null {
  const points = new Map(t.rows.flatMap((r) => Array.from({ length: r.to - r.from + 1 }, (_, i) => [String(r.from + i), r.points] as const)));
  const qs = c.groups.flatMap((g) => g.questions);
  if (qs.length !== points.size || qs.some((q) => !points.has(q.number)) || new Set(qs.map((q) => q.number)).size !== qs.length) return null;
  return { ...c, groups: c.groups.map((g) => ({ ...g, questions: g.questions.map((q) => ({ ...q, points: points.get(q.number)! })) })) };
}
