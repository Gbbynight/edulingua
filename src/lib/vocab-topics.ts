import { addDays } from "./learning";
import { normalizeAnswer } from "./grammar";

/** Từ vựng theo chủ đề (v0.18.0): kiểu dữ liệu và hàm thuần. Nội dung ở content/vocab. */
export type VocabWord = {
  word: string; pos: "n" | "v" | "adj" | "adv" | "prep" | "phr"; ipa: string; meaning: string;
  /** Câu ví dụ có đúng một *từ* được đánh dấu, ở dạng gốc. */
  example: string; exampleVi: string;
  cefr?: "A1" | "A2" | "B1" | "B2";
  /** Tên hình ở public/vocab; chỉ có ở từ vẽ ra được. */
  image?: string;
  /** Cách viết khác cũng được chấp nhận khi tự viết. */
  accept?: string[];
};
export type VocabGroup = { title: string; words: VocabWord[] };
export type VocabTopic = { slug: string; unit: number; titleEn: string; titleVi: string; groups: VocabGroup[] };
export type VocabBook = { grade: number; topics: VocabTopic[] };

export const POS_VI: Record<VocabWord["pos"], string> = { n: "danh từ", v: "động từ", adj: "tính từ", adv: "trạng từ", prep: "giới từ", phr: "cụm từ" };

const norm = (s: string) => normalizeAnswer(s).replace(/-/g, " ");
export const isRightWord = (w: Pick<VocabWord, "word" | "accept">, given: string | undefined) => {
  const g = norm(given ?? "");
  return g !== "" && [w.word, ...(w.accept ?? [])].some((a) => norm(a) === g);
};

export type WriteResult = { word: string; given: string; correct: boolean };

/* ---------- Lịch ôn cả nhóm từ: tính lại từ nhật ký học tập, không cần bảng riêng ---------- */
export const VOCAB_REVIEW_DAYS = [1, 3, 7, 14, 30] as const;
/** Đúng từ 80% ở bước Tự viết thì được giãn ngày ôn. */
export const VOCAB_PASS = 0.8;
export type WriteAttempt = { date: string; correct: number; total: number };
/** `due` null: đã ôn xong cả 5 lần. `reviews`: số lần ôn đạt. */
export type VocabSchedule = { due: string | null; reviews: number; best: { correct: number; total: number } };

export const isPass = (a: { correct: number; total: number }) => a.total > 0 && a.correct / a.total >= VOCAB_PASS;

/**
 * `attempts` xếp theo thời gian. Lần đầu hẹn ôn hôm sau. Đến hạn mà viết đạt thì giãn sang mốc kế tiếp, chưa đạt thì về mốc 1 ngày.
 * Làm lại trước hạn chỉ cập nhật kết quả tốt nhất, không đẩy lịch (học dồn một ngày không thay được ôn cách ngày).
 */
export function vocabSchedule(attempts: WriteAttempt[]): VocabSchedule | null {
  let s: VocabSchedule | null = null;
  for (const a of attempts) {
    const score = { correct: a.correct, total: a.total };
    if (!s) {
      s = { due: addDays(a.date, VOCAB_REVIEW_DAYS[0]), reviews: 0, best: score };
      continue;
    }
    if (a.correct / a.total > s.best.correct / s.best.total) s.best = score;
    if (s.due === null || a.date < s.due) continue;
    s.reviews = isPass(a) ? s.reviews + 1 : 0;
    s.due = s.reviews >= VOCAB_REVIEW_DAYS.length ? null : addDays(a.date, VOCAB_REVIEW_DAYS[s.reviews]);
  }
  return s;
}

export const writeRef = (grade: number, slug: string, group: number, correct: number, total: number) => `g${grade}-${slug}-${group}:write:${correct}/${total}`;
export function parseWriteRef(ref: string | null) {
  const m = ref?.match(/^g(\d+)-([a-z0-9-]+)-(\d+):write:(\d+)\/(\d+)$/);
  return m && Number(m[5]) > 0 ? { grade: Number(m[1]), key: `${m[2]}/${m[3]}`, correct: Number(m[4]), total: Number(m[5]) } : null;
}

/* ---------- Bước 3: câu luyện tại chỗ, không tính điểm ---------- */
export type DrillKind = "listen" | "picture" | "gap";
export type DrillQuestion = { word: VocabWord; kind: DrillKind; options: string[] };

export function shuffle<T>(list: readonly T[], random: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Mỗi từ một câu, ba kiểu xen kẽ; không có giọng đọc thì thay câu nghe bằng câu nhìn hình, nghĩa. */
export function buildDrill(words: VocabWord[], canListen: boolean, random: () => number = Math.random): DrillQuestion[] {
  const kinds: DrillKind[] = canListen ? ["listen", "picture", "gap"] : ["picture", "gap"];
  return shuffle(words, random).map((word, i) => ({
    word,
    kind: kinds[i % kinds.length],
    options: shuffle([word.word, ...shuffle(words.filter((w) => w !== word), random).slice(0, 3).map((w) => w.word)], random),
  }));
}
