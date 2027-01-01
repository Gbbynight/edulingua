import { addDays } from "./learning";
import { normalizeAnswer } from "./grammar";

/** Từ vựng theo chủ đề (v0.19.0): kiểu dữ liệu và hàm thuần. Nội dung ở content/vocab. */
export type VocabWord = {
  word: string; pos: "n" | "v" | "adj" | "adv" | "prep" | "pron" | "conj" | "num" | "phr"; ipa: string; meaning: string;
  /** Câu ví dụ có đúng một *từ* được đánh dấu, ở dạng gốc. */
  example: string; exampleVi: string;
  cefr?: "A1" | "A2" | "B1" | "B2";
  /** Tên hình ở public/vocab; chỉ có ở từ vẽ ra được. */
  image?: string;
  /** Cách viết khác cũng được chấp nhận khi tự viết. */
  accept?: string[];
  /** Họ từ, mẫu câu đi kèm, gợi ý liên tưởng: chỉ có khi từ đó thật sự có. */
  family?: { word: string; pos: VocabWord["pos"]; meaning: string }[];
  patterns?: { en: string; vi: string }[];
  hint?: string;
};
export type VocabGroup = { title: string; words: VocabWord[] };
export type VocabTopic = { slug: string; unit: number; titleEn: string; titleVi: string; groups: VocabGroup[] };
export type VocabBook = { grade: number; topics: VocabTopic[] };

export const POS_VI: Record<VocabWord["pos"], string> = { n: "danh từ", v: "động từ", adj: "tính từ", adv: "trạng từ", prep: "giới từ", pron: "đại từ", conj: "liên từ", num: "số từ", phr: "cụm từ" };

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
export type VocabSchedule = { /** Ngày học lần đầu. */ started: string; due: string | null; reviews: number; best: { correct: number; total: number } };

export const isPass = (a: { correct: number; total: number }) => a.total > 0 && a.correct / a.total >= VOCAB_PASS;

/**
 * `attempts` xếp theo thời gian. Lần đầu hẹn ôn theo mốc đầu (`days`). Đến hạn mà làm đạt thì giãn sang mốc kế tiếp, chưa đạt thì về mốc đầu.
 * Làm lại trước hạn chỉ cập nhật kết quả tốt nhất, không đẩy lịch (học dồn một ngày không thay được ôn cách ngày).
 */
export function vocabSchedule(attempts: WriteAttempt[], days: readonly number[] = VOCAB_REVIEW_DAYS): VocabSchedule | null {
  let s: VocabSchedule | null = null;
  for (const a of attempts) {
    const score = { correct: a.correct, total: a.total };
    if (!s) {
      s = { started: a.date, due: addDays(a.date, days[0]), reviews: 0, best: score };
      continue;
    }
    if (a.correct / a.total > s.best.correct / s.best.total) s.best = score;
    if (s.due === null || a.date < s.due) continue;
    s.reviews = isPass(a) ? s.reviews + 1 : 0;
    s.due = s.reviews >= days.length ? null : addDays(a.date, days[s.reviews]);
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

/* ---------- Bước 4: nghe chép chính tả, không tính điểm ---------- */
export const DICTATION_COUNT = 3;
const tokens = (s: string) => norm(s).replace(/\.(?=\S)/g, "").replace(/[.,?!;:"]/g, " ").split(" ").filter(Boolean);
/** Câu để chép: bỏ câu có chữ số vì em viết "300" hay "three hundred" đều đúng. */
export const dictationWords = (words: VocabWord[]) => words.filter((w) => !/\d/.test(w.example));
/** So từng từ theo thứ tự (dãy con chung dài nhất) để chỉ ra từ em nghe thiếu hoặc viết sai. */
export function checkDictation(sentence: string, given: string): { words: { text: string; ok: boolean }[]; correct: boolean } {
  const shown = sentence.split(/\s+/).filter(Boolean);
  // Một từ hiện ra có thể gồm nhiều tiếng (hard-working), nên so theo tiếng rồi gộp lại
  const parts = shown.flatMap((w, at) => tokens(w).map((t) => ({ t, at, ok: false })));
  const a = parts.map((p) => p.t), b = tokens(given);
  const len = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) len[i][j] = a[i] === b[j] ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1]);
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (a[i] === b[j]) { parts[i].ok = true; i++; j++; }
    else if (len[i + 1][j] >= len[i][j + 1]) i++;
    else j++;
  }
  const words = shown.map((text, at) => ({ text, ok: parts.every((p) => p.at !== at || p.ok) }));
  return { words, correct: words.every((w) => w.ok) && b.length === a.length };
}

/* ---------- Bài kiểm tra cuối chủ đề: làm lại không giới hạn, giữ điểm cao nhất ---------- */
export const TEST_SIZE = 15;
export type TestKind = "gap" | "meaning" | "listen";
/** Đề được trộn theo `seed`, nên máy chủ dựng lại đúng đề em vừa làm để chấm. */
export function pickTest(topic: VocabTopic, seed: number): { word: VocabWord; kind: TestKind }[] {
  let x = (seed >>> 0) + 0x6d2b79f5;
  const random = () => {
    x = (x + 0x6d2b79f5) | 0;
    let t = Math.imul(x ^ (x >>> 15), 1 | x);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const kinds: TestKind[] = ["gap", "meaning", "listen"];
  return shuffle(topic.groups.flatMap((g) => g.words), random).slice(0, TEST_SIZE).map((word, i) => ({ word, kind: kinds[i % 3] }));
}
export const testRef = (grade: number, slug: string, correct: number, total: number) => `g${grade}-${slug}:test:${correct}/${total}`;
export function parseTestRef(ref: string | null) {
  const m = ref?.match(/^g(\d+)-([a-z0-9-]+):test:(\d+)\/(\d+)$/);
  return m && Number(m[4]) > 0 ? { grade: Number(m[1]), slug: m[2], correct: Number(m[3]), total: Number(m[4]) } : null;
}

/* ---------- Mục tiêu mỗi ngày: số nhóm từ mới, nhớ trên thiết bị ---------- */
export const VOCAB_GOAL_COOKIE = "el_vocab_goal";
export const VOCAB_GOALS = [1, 2] as const;
export const readGoal = (v: string | undefined) => VOCAB_GOALS.find((g) => String(g) === v) ?? 1;
