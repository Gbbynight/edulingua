/**
 * Kiểm tra đầu vào & hồ sơ năng lực theo kỹ năng. Thuần, không phụ thuộc CSDL, có kiểm thử đơn vị.
 *
 * v0.34: làm theo CHẶNG, mỗi chặng là một lớp (6–9), đủ 6 kỹ năng, 18 câu (content/placement/blocks.json, không dùng AI lúc chấm).
 *  - Bắt đầu ở lớp em đang học. Đúng từ 60% thì lên chặng lớp trên, chưa đủ thì xuống lớp dưới; dừng khi đã tìm ra ranh giới.
 *  - Mức lớp = lớp cao nhất em vững (5 = chưa vững lớp 6).
 * Kết quả chỉ tính từ câu trả lời thật; phần Nghe bị bỏ qua (máy không phát được) KHÔNG tính điểm.
 * Bài nộp trước v0.34 không có `gradeLevel`; hồ sơ cũ vẫn xem được.
 */
import { normalizeText } from "./grading";

export const PLACEMENT_SKILLS = ["VOCABULARY", "GRAMMAR", "READING", "LISTENING", "PRONUNCIATION", "WRITING"] as const;
export type PlacementSkill = (typeof PLACEMENT_SKILLS)[number];
export const PLACEMENT_SKILL_VI: Record<PlacementSkill, string> = {
  VOCABULARY: "Từ vựng",
  GRAMMAR: "Ngữ pháp",
  READING: "Đọc hiểu",
  LISTENING: "Nghe",
  PRONUNCIATION: "Phát âm – trọng âm",
  WRITING: "Viết câu",
};

export type CefrStep = "A1" | "A2" | "B1" | "B2";

export const PLACEMENT_VERSION = 2;
export const PLACEMENT_GRADES = [6, 7, 8, 9] as const;
/** Mức lớp: 5 = chưa vững lớp 6. */
export type GradeLevel = 5 | 6 | 7 | 8 | 9;
/** Đúng từ chừng này phần trăm thì coi là vững một lớp. */
export const PASS_PERCENT = 60;
/** Chặng lớp 9 đạt từ chừng này thì gợi ý sang đề học sinh giỏi. */
export const HSG_PERCENT = 85;
export const gradeLevelVi = (l: GradeLevel) => (l === 5 ? "Chưa vững lớp 6" : `Lớp ${l}`);

export type PlacementItem = {
  id: string;
  skill: PlacementSkill;
  kind: "MCQ" | "TEXT";
  prompt: string;
  options?: string[];
  groupId?: string;
  /** Chặng (lớp) của câu. */
  grade?: number;
  /** Chỉ có ở bài trước v0.34. */
  cefr?: CefrStep;
  /** Mã mục từ trong từ điển (từ làm sai được đưa vào sổ từ). */
  entryId?: string;
  answer: { correctIndex?: number; accepted?: string[] };
  explanationVi?: string;
};
export type PlacementGroup = {
  id: string;
  skill: PlacementSkill;
  title: string;
  instructions: string;
  passage?: string | null;
  /** Bài nghe: lời thoại (chỉ ở máy chủ), số lượt nghe tối đa. */
  transcript?: string | null;
  audioUrl?: string | null;
  maxPlays?: number;
};
/** Một chặng: chưa nộp thì chỉ có `grade`. */
export type PlacementStage = { grade: number; correct?: number; total?: number; percent?: number; passed?: boolean };
export type PlacementTest = { groups: PlacementGroup[]; items: PlacementItem[]; version?: number; form?: string; stages?: PlacementStage[] };

/** Chặng đầu: lớp em đang học (chưa rõ lớp thì bắt đầu từ lớp 7). */
export const startGrade = (grade: number | null | undefined) => (grade ? Math.min(9, Math.max(6, grade)) : 7);

/** Sau các chặng đã chấm: chặng kế tiếp, hoặc mức lớp khi đã đủ căn cứ. */
export function nextStage(stages: PlacementStage[]): { next: number } | { level: GradeLevel } {
  const passed = stages.filter((s) => s.passed).map((s) => s.grade);
  const failed = stages.filter((s) => s.passed === false).map((s) => s.grade);
  const top = passed.length ? Math.max(...passed) : null;
  if (top !== null) return top >= 9 || failed.includes(top + 1) ? { level: top as GradeLevel } : { next: top + 1 };
  if (!failed.length) throw new Error("no graded stage");
  const wall = Math.min(...failed);
  return wall <= 6 ? { level: 5 } : { next: wall - 1 };
}

export const currentStage = (t: PlacementTest) => t.stages?.find((s) => s.passed === undefined) ?? null;

// ---------- Bản công khai (không đáp án, không lời thoại) ----------

export type PublicPlacementItem = { id: string; skill: PlacementSkill; kind: "MCQ" | "TEXT"; prompt: string; options?: string[]; groupId?: string };
export type PublicPlacementGroup = { id: string; skill: PlacementSkill; title: string; instructions: string; passage?: string | null; isListening: boolean; maxPlays: number; hasAudioFile: boolean };

/** Đang làm thì chỉ đưa câu của chặng hiện tại. */
export function publicPlacement(t: PlacementTest): { groups: PublicPlacementGroup[]; items: PublicPlacementItem[] } {
  const now = currentStage(t);
  const items = now ? t.items.filter((i) => i.grade === now.grade) : t.items;
  return {
    groups: t.groups.filter((g) => items.some((i) => i.groupId === g.id)).map((g) => ({
      id: g.id,
      skill: g.skill,
      title: g.title,
      instructions: g.instructions,
      passage: g.passage ?? null,
      isListening: g.skill === "LISTENING",
      maxPlays: g.maxPlays ?? 2,
      hasAudioFile: Boolean(g.audioUrl),
    })),
    items: items.map((i) => ({ id: i.id, skill: i.skill, kind: i.kind, prompt: i.prompt, ...(i.options ? { options: i.options } : {}), ...(i.groupId ? { groupId: i.groupId } : {}) })),
  };
}

// ---------- Chấm & hồ sơ năng lực ----------

export type PlacementAnswers = Record<string, string | number | null>;
export type Band = "WEAK" | "OK" | "STRONG";
export const BAND_VI: Record<Band, string> = { WEAK: "Cần củng cố", OK: "Đạt", STRONG: "Tốt" };
/** Dưới số câu này, kết quả kỹ năng chỉ là "sơ bộ". */
export const MIN_ITEMS_RELIABLE = 4;

export type SkillScore = { skill: PlacementSkill; correct: number; total: number; percent: number; band: Band; preliminary: boolean };
export type PlacementItemResult = { id: string; skill: PlacementSkill; correct: boolean; given: string | number | null; expected: string; prompt: string; explanationVi?: string; entryId?: string; cefr?: CefrStep; grade?: number };
export type PlacementProfile = {
  skills: SkillScore[];
  /** Kỹ năng không chấm (vd máy không phát được bài nghe). */
  skipped: PlacementSkill[];
  /** Bậc dùng để chọn truyện vừa sức. Từ v0.34 suy từ mức lớp (6 → A1, 7–8 → A2, 9 → B1); null = dưới A1. */
  vocabLevel: CefrStep | null;
  /** Mức lớp của em (từ v0.34). */
  gradeLevel?: GradeLevel;
  /** Lớp em đang học khi làm bài (bỏ trống nếu tài khoản chưa ghi lớp); `skills` tính trên các chặng không vượt quá lớp này (chưa ghi lớp thì lớp 7). */
  ownGrade?: number;
  hsgReady?: boolean;
  /** Các chặng đã làm, từ lớp thấp đến lớp cao. */
  stages?: Required<PlacementStage>[];
  /** Số câu đúng / số câu của từng kỹ năng ở từng chặng. */
  grid?: { skill: PlacementSkill; grade: number; correct: number; total: number }[];
  /** Kỹ năng cần ưu tiên (thấp nhất trước, chỉ kỹ năng "Cần củng cố"). */
  focus: PlacementSkill[];
  correct: number;
  total: number;
};

export function bandOf(percent: number): Band {
  return percent >= 80 ? "STRONG" : percent >= 50 ? "OK" : "WEAK";
}

function itemCorrect(i: PlacementItem, given: string | number | null | undefined): boolean {
  if (given === null || given === undefined || given === "") return false;
  if (i.kind === "MCQ") return typeof given === "number" ? given === i.answer.correctIndex : Number(given) === i.answer.correctIndex;
  const g = normalizeText(String(given));
  return (i.answer.accepted ?? []).some((a) => normalizeText(a) === g);
}

const CEFR_OF_LEVEL: Record<GradeLevel, CefrStep | null> = { 5: null, 6: "A1", 7: "A2", 8: "A2", 9: "B1" };

function gradeItems(items: PlacementItem[], answers: PlacementAnswers, skip: Set<PlacementSkill>): PlacementItemResult[] {
  return items
    .filter((i) => !skip.has(i.skill))
    .map((i) => {
      const given = answers[i.id] ?? null;
      return {
        id: i.id,
        skill: i.skill,
        correct: itemCorrect(i, given),
        given,
        // Đáp án đầu tiên là cách viết chuẩn; các cách khác cũng được chấm đúng
        expected: i.kind === "MCQ" ? (i.options?.[i.answer.correctIndex ?? -1] ?? "") : (i.answer.accepted?.[0] ?? ""),
        prompt: i.prompt,
        explanationVi: i.explanationVi,
        entryId: i.entryId,
        grade: i.grade,
      };
    });
}
const tally = (rs: PlacementItemResult[]) => {
  const correct = rs.filter((r) => r.correct).length;
  return { correct, total: rs.length, percent: rs.length ? Math.round((correct / rs.length) * 100) : 0 };
};

/** Chấm một chặng. So sánh bằng số câu, không bằng phần trăm đã làm tròn. */
export function gradeStage(t: PlacementTest, grade: number, answers: PlacementAnswers, skipped: PlacementSkill[] = []): Required<PlacementStage> {
  const r = tally(gradeItems(t.items.filter((i) => i.grade === grade), answers, new Set(skipped)));
  return { grade, ...r, passed: r.total > 0 && r.correct * 100 >= r.total * PASS_PERCENT };
}

/** Hồ sơ cuối bài, khi mọi chặng đã chấm. */
export function gradePlacement(t: PlacementTest, answers: PlacementAnswers, skipped: PlacementSkill[] = [], ownGrade: number | null = null): { results: PlacementItemResult[]; profile: PlacementProfile } {
  const skip = new Set(skipped);
  const order = [...new Set((t.stages ?? []).map((s) => s.grade))].sort((a, b) => a - b);
  const results = order.flatMap((g) => gradeItems(t.items.filter((i) => i.grade === g), answers, skip));
  const stages = order.map((g) => gradeStage(t, g, answers, skipped));
  const end = nextStage(stages);
  if (!("level" in end)) throw new Error("placement is not finished");
  const own = startGrade(ownGrade);
  const skills: SkillScore[] = [];
  const grid: NonNullable<PlacementProfile["grid"]> = [];
  for (const skill of PLACEMENT_SKILLS) {
    const rs = results.filter((r) => r.skill === skill);
    for (const grade of order) {
      const at = tally(rs.filter((r) => r.grade === grade));
      if (at.total) grid.push({ skill, grade, correct: at.correct, total: at.total });
    }
    const k = tally(rs.filter((r) => r.grade! <= own));
    if (k.total) skills.push({ skill, ...k, band: bandOf(k.percent), preliminary: k.total < MIN_ITEMS_RELIABLE });
  }
  const all = tally(results);
  return {
    results,
    profile: {
      skills,
      skipped: PLACEMENT_SKILLS.filter((s) => skip.has(s) && t.items.some((i) => i.skill === s)),
      vocabLevel: CEFR_OF_LEVEL[end.level],
      focus: skills.filter((s) => s.band === "WEAK").sort((a, b) => a.percent - b.percent).map((s) => s.skill),
      correct: all.correct,
      total: all.total,
      gradeLevel: end.level,
      ...(ownGrade ? { ownGrade: own } : {}),
      hsgReady: end.level === 9 && stages.some((x) => x.grade === 9 && x.percent >= HSG_PERCENT),
      stages,
      grid,
    },
  };
}
