/**
 * Dạng bài của một bộ đề (theo góp ý giáo viên 24/12: chia theo dạng bài, không chia theo mức độ).
 * Tự suy ra từ câu hỏi trong bộ đề, không cần thêm cột trong CSDL:
 *  - có câu hỏi ở ít nhất 3 trong 4 phần (Nghe, Kiến thức ngôn ngữ, Đọc, Viết) → Bộ đề, không xét tên
 *    (v0.13.8, theo yêu cầu chủ dự án: đã là bộ đề thì phải có từ 3 kĩ năng trở lên);
 *  - còn lại → dạng chiếm nhiều câu nhất. Câu thuộc mục Ngữ âm / Trọng âm / Phát âm tính là "Phát âm, trọng âm".
 * Bộ đề chưa có câu hỏi (đang soạn) thì đoán theo tên.
 */
export const EXAM_CATEGORIES = {
  PHAT_AM: "Phát âm, trọng âm",
  KIEN_THUC: "Kiến thức ngôn ngữ",
  NGHE: "Kĩ năng nghe",
  DOC: "Kĩ năng đọc",
  VIET: "Kĩ năng viết",
  BO_DE: "Bộ đề",
} as const;

export type ExamCategory = keyof typeof EXAM_CATEGORIES;
export const CATEGORY_ORDER = Object.keys(EXAM_CATEGORIES) as ExamCategory[];

export function isExamCategory(v: unknown): v is ExamCategory {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(EXAM_CATEGORIES, v);
}

/**
 * Dạng bài mở sẵn khi học sinh chưa chọn: đề đang làm dở (còn giờ) → Bộ đề (đủ các dạng bài).
 * Khối chưa có Bộ đề làm được thì mở dạng đầu tiên có đề làm được, để không gặp trang trống.
 */
export function defaultCategory(sets: readonly { category: ExamCategory; takeable: boolean; resumable?: boolean }[]): ExamCategory {
  const unfinished = sets.find((s) => s.resumable);
  if (unfinished) return unfinished.category;
  const preferred: ExamCategory[] = ["BO_DE", ...CATEGORY_ORDER.filter((c) => c !== "BO_DE")];
  return preferred.find((c) => sets.some((s) => s.category === c && s.takeable)) ?? preferred.find((c) => sets.some((s) => s.category === c)) ?? "BO_DE";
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
  // Đề chỉ có Nghe không thuộc 4 dạng trên → xếp vào Bộ đề. Mục "Kĩ năng nghe" chỉ dẫn tới từng bài nghe, không chứa đề.
  const best = scores.reduce((a, b) => (b[1] > a[1] ? b : a));
  return best[1] > 0 ? best[0] : "BO_DE";
}

export function classifyByTitle(title: string): ExamCategory {
  const t = title.toLowerCase();
  if (/tổng hợp|đề số|cấp (huyện|tỉnh|trường)|chuyên(?! đề)|mô phỏng/.test(t)) return "BO_DE";
  if (/ngữ âm|trọng âm|phát âm/.test(t)) return "PHAT_AM";
  if (/viết/.test(t)) return "VIET";
  if (/đọc/.test(t)) return "DOC";
  if (/ngữ pháp|từ vựng|word form|kiến thức/.test(t)) return "KIEN_THUC";
  return "BO_DE";
}

/** Tên mục được coi là phát âm / trọng âm. */
export const PHONETIC_SECTION_PATTERN = "^(ngữ âm|trọng âm|phát âm)";

/**
 * Màu nhận diện từng dạng bài (chữ đậm trên nền nhạt, tương phản ≥ 4.5:1).
 * chip: nút lọc khi chưa chọn; active: khi đang chọn; badge: nhãn trên thẻ; bar: viền trái thẻ; dot: chấm màu cạnh tiêu đề.
 */
export const CATEGORY_STYLE: Record<ExamCategory, { icon: string; chip: string; active: string; badge: string; bar: string; dot: string; heading: string }> = {
  PHAT_AM: { icon: "🔊", chip: "border-violet-300 bg-violet-50 text-violet-900", active: "border-violet-700 bg-violet-700 text-white", badge: "border-violet-300 bg-violet-100 text-violet-900", bar: "border-l-violet-600", dot: "bg-violet-600", heading: "text-violet-900" },
  KIEN_THUC: { icon: "🧩", chip: "border-sky-300 bg-sky-50 text-sky-900", active: "border-sky-700 bg-sky-700 text-white", badge: "border-sky-300 bg-sky-100 text-sky-900", bar: "border-l-sky-600", dot: "bg-sky-600", heading: "text-sky-900" },
  NGHE: { icon: "🎧", chip: "border-fuchsia-300 bg-fuchsia-50 text-fuchsia-900", active: "border-fuchsia-700 bg-fuchsia-700 text-white", badge: "border-fuchsia-300 bg-fuchsia-100 text-fuchsia-900", bar: "border-l-fuchsia-600", dot: "bg-fuchsia-600", heading: "text-fuchsia-900" },
  DOC: { icon: "📖", chip: "border-emerald-300 bg-emerald-50 text-emerald-900", active: "border-emerald-700 bg-emerald-700 text-white", badge: "border-emerald-300 bg-emerald-100 text-emerald-900", bar: "border-l-emerald-600", dot: "bg-emerald-600", heading: "text-emerald-900" },
  VIET: { icon: "✍️", chip: "border-amber-300 bg-amber-50 text-amber-900", active: "border-amber-700 bg-amber-700 text-white", badge: "border-amber-300 bg-amber-100 text-amber-900", bar: "border-l-amber-500", dot: "bg-amber-500", heading: "text-amber-900" },
  BO_DE: { icon: "🏆", chip: "border-rose-300 bg-rose-50 text-rose-900", active: "border-rose-700 bg-rose-700 text-white", badge: "border-rose-300 bg-rose-100 text-rose-900", bar: "border-l-rose-600", dot: "bg-rose-600", heading: "text-rose-900" },
};
