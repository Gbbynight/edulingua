import type { ExamCategory } from "@/lib/exam-category";

/** Dạng bài luyện theo kĩ năng: 4 mục, không tính "Bộ đề". */
export type SkillCategory = Exclude<ExamCategory, "BO_DE">;

/** Một bài trong Bộ đề hoặc chuyên đề, hiện ở mục kĩ năng. Bài vẫn nằm trong Bộ đề, không sao chép câu hỏi. */
export type SkillLesson = {
  groupId: string;
  setCode: string;
  /** Tên ngắn, vd "Bộ đề 6", "Chuyên đề Đọc hiểu". */
  setName: string;
  grade: number;
  /** Số thứ tự bài trong bộ đề. */
  position: number;
  /** Dạng bài, vd "Viết lại câu". */
  kind: string;
  category: SkillCategory;
  questionCount: number;
  /** Đang làm dở lượt thi của bộ đề này → tạm khóa để không lộ đáp án. */
  locked: boolean;
  /** Bộ đề thử nghiệm, giáo viên đang rà soát. */
  inReview: boolean;
};

/** "Bài 7. Viết lại câu" → "Viết lại câu". */
export const lessonKind = (title: string) => title.replace(/^Bài\s+\d+\s*[.:]\s*/i, "").trim() || title;

/** "Bộ đề 6 – Học sinh giỏi Tiếng Anh 6" → "Bộ đề 6". */
export const shortSetName = (title: string) => title.split(" – ")[0].trim();

/** Xếp một bài vào kĩ năng. Bài tìm lỗi sai luôn là Kiến thức ngôn ngữ, kể cả khi lỗi nằm trong đoạn văn. */
export function classifyLesson(g: { part: string; title: string; questionCount: number; phoneticCount: number }): SkillCategory | null {
  if (g.phoneticCount * 2 > g.questionCount) return "PHAT_AM";
  if (/lỗi sai|gạch chân sai/i.test(g.title)) return "KIEN_THUC";
  if (g.part === "LANGUAGE") return "KIEN_THUC";
  if (g.part === "READING") return "DOC";
  if (g.part === "WRITING") return "VIET";
  return null; // bài nghe chưa có chế độ luyện từng câu
}

/** Gom theo dạng bài: dạng có nhiều bài đứng trước; trong một dạng theo thứ tự bộ đề, bài. */
export function groupByKind(lessons: readonly SkillLesson[]): { kind: string; lessons: SkillLesson[] }[] {
  const map = new Map<string, SkillLesson[]>();
  for (const l of lessons) map.set(l.kind, [...(map.get(l.kind) ?? []), l]);
  return [...map.entries()]
    .map(([kind, items]) => ({ kind, lessons: items.sort((a, b) => a.setCode.localeCompare(b.setCode, "en", { numeric: true }) || a.position - b.position) }))
    .sort((a, b) => b.lessons.length - a.lessons.length || a.kind.localeCompare(b.kind, "vi"));
}

/** Bài kế tiếp cùng kĩ năng, cùng khối (theo đúng thứ tự trên trang danh sách), bỏ qua bài đang khóa. */
export function nextLesson(lessons: readonly SkillLesson[], current: SkillLesson): SkillLesson | null {
  const ordered = groupByKind(lessons.filter((l) => l.category === current.category && l.grade === current.grade)).flatMap((k) => k.lessons);
  const at = ordered.findIndex((l) => l.groupId === current.groupId);
  return ordered.slice(at + 1).find((l) => !l.locked) ?? null;
}

export const lessonHref = (l: Pick<SkillLesson, "setCode" | "position">) => `/student/hsg/${encodeURIComponent(l.setCode)}/practice?bai=${l.position}`;
