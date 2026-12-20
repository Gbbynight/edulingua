/**
 * Kiểm tra đầu vào & hồ sơ năng lực theo kỹ năng (GĐ1 – kế hoạch dự thi).
 * Thuần, không phụ thuộc CSDL, có kiểm thử đơn vị.
 *
 * Nguồn câu hỏi (không dùng AI):
 *  - Từ vựng: sinh tự động từ từ điển (mục có CEFR A1–B2): hỏi nghĩa tiếng Việt, phương án nhiễu cùng trình độ.
 *  - Ngữ pháp, Đọc, Nghe, Phát âm–trọng âm, Viết câu: lấy từ ngân hàng đề HSG tự biên soạn (bỏ câu tự luận).
 * Kết quả chỉ tính từ câu trả lời thật; kỹ năng bị bỏ qua (vd máy không phát được bài nghe) KHÔNG tính điểm.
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

export const CEFR_STEPS = ["A1", "A2", "B1", "B2"] as const;
export type CefrStep = (typeof CEFR_STEPS)[number];
/** Số câu từ vựng mỗi trình độ. */
export const VOCAB_PER_LEVEL = 3;

/** Kỹ năng ghi trong ngân hàng đề HSG → kỹ năng của bài đầu vào (null = không dùng). */
export function mapExamSkill(skill: string, type: string): PlacementSkill | null {
  if (type === "ESSAY") return null;
  switch (skill.toLowerCase()) {
    case "vocabulary":
      return "VOCABULARY";
    case "grammar":
    case "word form":
      return "GRAMMAR";
    case "reading":
      return "READING";
    case "listening":
      return "LISTENING";
    case "pronunciation":
    case "stress":
      return "PRONUNCIATION";
    case "writing":
      return "WRITING";
    default:
      return null;
  }
}

/** Bộ đề HSG dùng làm nguồn cho từng khối. */
export function examCodeForGrade(grade: number | null | undefined): string {
  return grade && grade >= 8 ? "HSG8-01" : "HSG6-01";
}

export type PlacementItem = {
  id: string;
  skill: PlacementSkill;
  kind: "MCQ" | "TEXT";
  prompt: string;
  options?: string[];
  groupId?: string;
  /** Câu từ vựng: trình độ của từ và mã mục từ (để đưa vào ôn tập sau). */
  cefr?: CefrStep;
  entryId?: string;
  /** Độ khó 1–3 (câu từ ngân hàng theo khối). */
  difficulty?: number;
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
export type PlacementTest = { groups: PlacementGroup[]; items: PlacementItem[] };

export type DictCandidate = { id: string; headword: string; partOfSpeech: string; meaningVi: string; cefr: string };

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function rng(seed: string) {
  let s = hash(seed) || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
}
function shuffle<T>(arr: readonly T[], rnd: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Nghĩa ngắn gọn dùng làm phương án: phần trước dấu ";" đầu tiên, tối đa 40 ký tự. */
export function shortMeaning(m: string): string {
  return m.split(/[;(]/)[0].trim().replace(/[,.]+$/, "");
}

/**
 * Sinh câu từ vựng: mỗi trình độ `perLevel` câu "Nghĩa của từ X là gì?",
 * 3 phương án nhiễu cùng trình độ, nghĩa khác nhau. Cố định theo `seed`.
 */
export function buildVocabItems(cands: DictCandidate[], seed: string, perLevel = VOCAB_PER_LEVEL): PlacementItem[] {
  const rnd = rng(seed);
  const items: PlacementItem[] = [];
  for (const level of CEFR_STEPS) {
    const pool = shuffle(
      cands.filter((c) => c.cefr === level && /^[a-z][a-z-]*$/i.test(c.headword) && shortMeaning(c.meaningVi).length >= 2 && shortMeaning(c.meaningVi).length <= 40),
      rnd,
    );
    const usedMeanings = new Set<string>();
    const picked: DictCandidate[] = [];
    for (const c of pool) {
      const m = shortMeaning(c.meaningVi).toLowerCase();
      if (usedMeanings.has(m)) continue;
      usedMeanings.add(m);
      picked.push(c);
      if (picked.length === perLevel) break;
    }
    for (const c of picked) {
      const right = shortMeaning(c.meaningVi);
      const distractors: string[] = [];
      for (const d of pool) {
        if (distractors.length === 3) break;
        const m = shortMeaning(d.meaningVi);
        if (d.id === c.id || m.toLowerCase() === right.toLowerCase() || distractors.some((x) => x.toLowerCase() === m.toLowerCase())) continue;
        distractors.push(m);
      }
      if (distractors.length < 3) continue; // không đủ phương án nhiễu → bỏ câu, không đoán
      const options = shuffle([right, ...distractors], rnd);
      items.push({
        id: `v-${c.id}`,
        skill: "VOCABULARY",
        kind: "MCQ",
        prompt: `Nghĩa của từ “${c.headword}” (${c.partOfSpeech}) là gì?`,
        options,
        cefr: level,
        entryId: c.id,
        answer: { correctIndex: options.indexOf(right) },
        explanationVi: `${c.headword}: ${c.meaningVi}`,
      });
    }
  }
  return items;
}

// ---------- Bản công khai (không đáp án, không lời thoại) ----------

export type PublicPlacementItem = { id: string; skill: PlacementSkill; kind: "MCQ" | "TEXT"; prompt: string; options?: string[]; groupId?: string };
export type PublicPlacementGroup = { id: string; skill: PlacementSkill; title: string; instructions: string; passage?: string | null; isListening: boolean; maxPlays: number; hasAudioFile: boolean };

export function publicPlacement(t: PlacementTest): { groups: PublicPlacementGroup[]; items: PublicPlacementItem[] } {
  return {
    groups: t.groups.map((g) => ({
      id: g.id,
      skill: g.skill,
      title: g.title,
      instructions: g.instructions,
      passage: g.passage ?? null,
      isListening: g.skill === "LISTENING",
      maxPlays: g.maxPlays ?? 2,
      hasAudioFile: Boolean(g.audioUrl),
    })),
    items: t.items.map((i) => ({ id: i.id, skill: i.skill, kind: i.kind, prompt: i.prompt, ...(i.options ? { options: i.options } : {}), ...(i.groupId ? { groupId: i.groupId } : {}) })),
  };
}

// ---------- Chấm & hồ sơ năng lực ----------

export type PlacementAnswers = Record<string, string | number | null>;
export type Band = "WEAK" | "OK" | "STRONG";
export const BAND_VI: Record<Band, string> = { WEAK: "Cần củng cố", OK: "Đạt", STRONG: "Tốt" };
/** Dưới số câu này, kết quả kỹ năng chỉ là "sơ bộ". */
export const MIN_ITEMS_RELIABLE = 4;

export type SkillScore = { skill: PlacementSkill; correct: number; total: number; percent: number; band: Band; preliminary: boolean };
export type PlacementItemResult = { id: string; skill: PlacementSkill; correct: boolean; given: string | number | null; expected: string; prompt: string; explanationVi?: string; entryId?: string; cefr?: CefrStep };
export type PlacementProfile = {
  skills: SkillScore[];
  /** Kỹ năng không chấm (vd máy không phát được bài nghe). */
  skipped: PlacementSkill[];
  /** Trình độ từ vựng ước lượng: trình độ cao nhất mà mọi trình độ từ A1 tới đó đều đúng ≥ 2/3. null = dưới A1. */
  vocabLevel: CefrStep | null;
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

export function vocabLevelOf(results: PlacementItemResult[]): CefrStep | null {
  let level: CefrStep | null = null;
  for (const step of CEFR_STEPS) {
    const at = results.filter((r) => r.skill === "VOCABULARY" && r.cefr === step);
    if (at.length === 0) break;
    const ok = at.filter((r) => r.correct).length;
    if (ok * 3 >= at.length * 2) level = step;
    else break;
  }
  return level;
}

export function gradePlacement(t: PlacementTest, answers: PlacementAnswers, skipped: PlacementSkill[] = []): { results: PlacementItemResult[]; profile: PlacementProfile } {
  const skip = new Set(skipped);
  const results: PlacementItemResult[] = t.items
    .filter((i) => !skip.has(i.skill))
    .map((i) => {
      const given = answers[i.id] ?? null;
      return {
        id: i.id,
        skill: i.skill,
        correct: itemCorrect(i, given),
        given,
        expected: i.kind === "MCQ" ? (i.options?.[i.answer.correctIndex ?? -1] ?? "") : (i.answer.accepted ?? []).join(" / "),
        prompt: i.prompt,
        explanationVi: i.explanationVi,
        entryId: i.entryId,
        cefr: i.cefr,
      };
    });
  const skills: SkillScore[] = [];
  for (const s of PLACEMENT_SKILLS) {
    const rs = results.filter((r) => r.skill === s);
    if (!rs.length) continue;
    const correct = rs.filter((r) => r.correct).length;
    const percent = Math.round((correct / rs.length) * 100);
    skills.push({ skill: s, correct, total: rs.length, percent, band: bandOf(percent), preliminary: rs.length < MIN_ITEMS_RELIABLE });
  }
  const focus = [...skills].filter((s) => s.band === "WEAK").sort((a, b) => a.percent - b.percent).map((s) => s.skill);
  return {
    results,
    profile: {
      skills,
      skipped: PLACEMENT_SKILLS.filter((s) => skip.has(s) && t.items.some((i) => i.skill === s)),
      vocabLevel: vocabLevelOf(results),
      focus,
      correct: results.filter((r) => r.correct).length,
      total: results.length,
    },
  };
}
