import type { ExamCategory } from "@/lib/exam-category";
import { gradeSuffix } from "@/lib/exam-grade";

/** Dạng bài luyện từng câu: 4 mục, không tính "Bộ đề" và "Kĩ năng nghe" (bài nghe luyện 6 bước, xem listening.service). */
export type SkillCategory = Exclude<ExamCategory, "BO_DE" | "NGHE">;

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
  /** Lượt thi đang dở đó, để quay lại làm tiếp; null khi không khóa. */
  attemptId: string | null;
  /** Bộ đề thử nghiệm, giáo viên đang rà soát. */
  inReview: boolean;
};

/** "Bài 7. Viết lại câu" → "Viết lại câu". */
export const lessonKind = (title: string) => title.replace(/^Bài\s+\d+\s*[.:]\s*/i, "").trim() || title;

/** "Bộ đề 6 – Học sinh giỏi Tiếng Anh 6" → "Bộ đề 6". */
export const shortSetName = (title: string) => title.split(" – ")[0].trim();

/**
 * Cách gọi một đề trên giao diện: "Bộ đề 1", "Chuyên đề Đọc hiểu"; đề chưa đặt tên theo hai kiểu này thì dùng mã.
 * Mã đề (HSG9-BD05) không đổi khi đánh số lại, nên không hiện mã cạnh số thứ tự để học sinh khỏi nhầm.
 */
export const setRef = (s: { code: string; title: string }) => (/^(bộ đề \d+|chuyên đề) /i.test(s.title.normalize("NFC")) ? shortSetName(s.title) : s.code);

/** Như setRef, kèm khối lớp – dùng ở nơi không ghi khối bên cạnh, vì mỗi khối đều có Bộ đề 1. */
export const setRefGrade = (s: { code: string; title: string; grade: number }) => {
  const name = setRef(s);
  return name === s.code ? name : `${name} ${gradeSuffix(s.grade)}`;
};

const setNumber = (title: string) => Number(/^bộ đề (\d+)/i.exec(title.normalize("NFC"))?.[1] ?? Infinity);

/** Thứ tự đề trong danh sách: đề làm được trước, theo khối, rồi Bộ đề 1, 2, 3…; đề không đánh số xếp sau. */
export function compareSets(a: { code: string; title: string; grade: number; takeable: boolean }, b: typeof a): number {
  if (a.takeable !== b.takeable) return a.takeable ? -1 : 1;
  if (a.grade !== b.grade) return a.grade - b.grade;
  const [x, y] = [setNumber(a.title), setNumber(b.title)];
  return x === y ? a.code.localeCompare(b.code, "en", { numeric: true }) : x - y;
}

/** Xếp một bài vào kĩ năng. Bài tìm lỗi sai luôn là Kiến thức ngôn ngữ, kể cả khi lỗi nằm trong đoạn văn. */
export function classifyLesson(g: { part: string; title: string; questionCount: number; phoneticCount: number }): SkillCategory | null {
  if (g.phoneticCount * 2 > g.questionCount) return "PHAT_AM";
  if (/lỗi sai|gạch chân sai/i.test(g.title)) return "KIEN_THUC";
  if (g.part === "LANGUAGE") return "KIEN_THUC";
  if (g.part === "READING") return "DOC";
  if (g.part === "WRITING") return "VIET";
  return null; // bài nghe ở mục Kĩ năng nghe, luyện 6 bước thay cho luyện từng câu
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
