/**
 * Dạng bài của một bộ đề (theo góp ý giáo viên 24/12: chia theo dạng bài, không chia theo mức độ).
 * Tự suy ra từ câu hỏi trong bộ đề, không cần thêm cột trong CSDL:
 *  - có câu hỏi ở ít nhất 3 trong 4 phần (Nghe, Kiến thức ngôn ngữ, Đọc, Viết) → Bộ đề (đề tổng hợp);
 *  - còn lại → dạng chiếm nhiều câu nhất. Câu thuộc mục Ngữ âm / Trọng âm / Phát âm tính là "Phát âm, trọng âm".
 * Bộ đề chưa có câu hỏi (đang soạn) thì đoán theo tên.
 */
export const EXAM_CATEGORIES = {
  PHAT_AM: "Phát âm, trọng âm",
  KIEN_THUC: "Kiến thức ngôn ngữ",
  DOC: "Kĩ năng đọc",
  VIET: "Kĩ năng viết",
  BO_DE: "Bộ đề",
} as const;

export type ExamCategory = keyof typeof EXAM_CATEGORIES;
export const CATEGORY_ORDER = Object.keys(EXAM_CATEGORIES) as ExamCategory[];

export function isExamCategory(v: unknown): v is ExamCategory {
  return typeof v === "string" && v in EXAM_CATEGORIES;
}

export type PartCounts = { listening: number; language: number; reading: number; writing: number; phonetics: number };

export function classifyExamSet(c: PartCounts, title: string): ExamCategory {
  const total = c.listening + c.language + c.reading + c.writing;
  if (total === 0) return classifyByTitle(title);
  const partsUsed = [c.listening, c.language, c.reading, c.writing].filter((n) => n > 0).length;
  if (partsUsed >= 3) return "BO_DE";
  const scores: [ExamCategory, number][] = [
    ["PHAT_AM", c.phonetics],
    ["KIEN_THUC", c.language - c.phonetics],
    ["DOC", c.reading],
    ["VIET", c.writing],
  ];
  // Đề chỉ có Nghe (hoặc Nghe chiếm nhiều nhất) không thuộc 4 dạng trên → xếp vào Bộ đề.
  const best = scores.reduce((a, b) => (b[1] > a[1] ? b : a));
  return best[1] >= c.listening && best[1] > 0 ? best[0] : "BO_DE";
}

export function classifyByTitle(title: string): ExamCategory {
  const t = title.toLowerCase();
  if (/tổng hợp|đề số|cấp (huyện|tỉnh|trường)|chuyên|mô phỏng/.test(t)) return "BO_DE";
  if (/ngữ âm|trọng âm|phát âm/.test(t)) return "PHAT_AM";
  if (/viết/.test(t)) return "VIET";
  if (/đọc/.test(t)) return "DOC";
  if (/ngữ pháp|từ vựng|word form|kiến thức/.test(t)) return "KIEN_THUC";
  return "BO_DE";
}

/** Tên mục được coi là phát âm / trọng âm. */
export const PHONETIC_SECTION_PATTERN = "^(ngữ âm|trọng âm|phát âm)";
