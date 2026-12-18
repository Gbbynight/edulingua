/**
 * Bài học do giáo viên soạn (v0.9.0) – kiểu dữ liệu, kiểm tra hợp lệ, bản công khai
 * (không có đáp án) và chấm điểm. Thuần, không phụ thuộc CSDL, có kiểm thử đơn vị.
 *
 * 6 loại câu: trắc nghiệm, điền từ, nối từ, sắp xếp câu, đọc hiểu (đoạn văn + câu hỏi con), tự luận.
 * Tự luận do giáo viên chấm – hệ thống không tự tạo điểm cho phần này.
 */
import { z } from "zod";

export const LESSON_SKILLS = ["VOCABULARY", "GRAMMAR", "READING", "WRITING", "LISTENING", "SPEAKING"] as const;
export type LessonSkill = (typeof LESSON_SKILLS)[number];
export const SKILL_VI: Record<LessonSkill, string> = {
  VOCABULARY: "Từ vựng",
  GRAMMAR: "Ngữ pháp",
  READING: "Đọc hiểu",
  WRITING: "Viết",
  LISTENING: "Nghe",
  SPEAKING: "Nói",
};

export const ITEM_KINDS = ["MCQ", "GAP", "MATCH", "ORDER", "READING", "ESSAY"] as const;
export type ItemKind = (typeof ITEM_KINDS)[number];
export const KIND_VI: Record<ItemKind, string> = {
  MCQ: "Trắc nghiệm",
  GAP: "Điền từ",
  MATCH: "Nối từ",
  ORDER: "Sắp xếp câu",
  READING: "Đọc hiểu",
  ESSAY: "Tự luận",
};

const id = z.string().trim().min(1).max(40);
const text = (max: number, msg = "Không được để trống") => z.string().trim().min(1, msg).max(max);
const explanation = z.string().trim().max(1000).optional();
const skill = z.enum(LESSON_SKILLS).optional();

const mcq = z.object({
  id,
  kind: z.literal("MCQ"),
  prompt: text(600, "Nhập câu hỏi"),
  options: z.array(text(200, "Phương án không được trống")).min(2, "Cần ít nhất 2 phương án").max(6),
  answer: z.number().int().min(0),
  explanationVi: explanation,
  skill,
});
const gap = z.object({
  id,
  kind: z.literal("GAP"),
  prompt: text(600, "Nhập câu cần điền"),
  accepted: z.array(text(120)).min(1, "Nhập ít nhất 1 đáp án đúng").max(8),
  explanationVi: explanation,
  skill,
});
const match = z.object({
  id,
  kind: z.literal("MATCH"),
  prompt: z.string().trim().max(300).default(""),
  pairs: z.array(z.object({ left: text(120), right: text(160) })).min(2, "Cần ít nhất 2 cặp").max(10),
  explanationVi: explanation,
  skill,
});
const order = z.object({
  id,
  kind: z.literal("ORDER"),
  prompt: z.string().trim().max(300).default(""),
  /** Câu đúng; các từ/cụm từ cách nhau bằng dấu " / " hoặc khoảng trắng. */
  sentence: text(300, "Nhập câu đúng"),
  explanationVi: explanation,
  skill,
});
const subQuestion = z.discriminatedUnion("kind", [mcq.omit({ skill: true }), gap.omit({ skill: true })]);
const reading = z.object({
  id,
  kind: z.literal("READING"),
  passage: text(6000, "Nhập đoạn văn"),
  questions: z.array(subQuestion).min(1, "Cần ít nhất 1 câu hỏi").max(10),
  skill,
});
const essay = z.object({
  id,
  kind: z.literal("ESSAY"),
  prompt: text(1500, "Nhập đề bài"),
  minWords: z.number().int().min(0).max(1000).default(0),
  maxPoints: z.number().int().min(1).max(20).default(5),
  skill,
});

export const lessonItemSchema = z.discriminatedUnion("kind", [mcq, gap, match, order, reading, essay]);
export type LessonItem = z.infer<typeof lessonItemSchema>;
export type McqItem = z.infer<typeof mcq>;
export type GapItem = z.infer<typeof gap>;
export type MatchItem = z.infer<typeof match>;
export type OrderItem = z.infer<typeof order>;
export type ReadingItem = z.infer<typeof reading>;
export type EssayItem = z.infer<typeof essay>;

export const lessonContentSchema = z
  .object({ items: z.array(lessonItemSchema).max(60) })
  .superRefine((c, ctx) => {
    const seen = new Set<string>();
    const check = (iid: string, path: (string | number)[]) => {
      if (seen.has(iid)) ctx.addIssue({ code: "custom", path, message: "Mã câu bị trùng" });
      seen.add(iid);
    };
    c.items.forEach((it, i) => {
      check(it.id, ["items", i, "id"]);
      if (it.kind === "MCQ" && it.answer >= it.options.length) ctx.addIssue({ code: "custom", path: ["items", i, "answer"], message: "Chọn đáp án đúng" });
      if (it.kind === "ORDER" && tokenize(it.sentence).length < 2) ctx.addIssue({ code: "custom", path: ["items", i, "sentence"], message: "Câu cần ít nhất 2 từ" });
      if (it.kind === "MATCH") {
        const lefts = it.pairs.map((p) => norm(p.left));
        const rights = it.pairs.map((p) => norm(p.right));
        if (new Set(lefts).size !== lefts.length || new Set(rights).size !== rights.length)
          ctx.addIssue({ code: "custom", path: ["items", i, "pairs"], message: "Các vế nối không được trùng nhau" });
      }
      if (it.kind === "READING")
        it.questions.forEach((q, j) => {
          check(q.id, ["items", i, "questions", j, "id"]);
          if (q.kind === "MCQ" && q.answer >= q.options.length) ctx.addIssue({ code: "custom", path: ["items", i, "questions", j, "answer"], message: "Chọn đáp án đúng" });
        });
    });
  });
export type LessonContent = z.infer<typeof lessonContentSchema>;

/** Bài học đủ điều kiện xuất bản: có ít nhất 1 câu. */
export function publishProblems(content: LessonContent): string[] {
  return content.items.length === 0 ? ["Bài học chưa có câu hỏi nào."] : [];
}

// ---------- Chuẩn hóa & xáo trộn ----------

/** Chuẩn hóa câu trả lời dạng chữ: thường, bỏ khoảng trắng thừa, dấu nháy cong, dấu câu ở cuối. */
export function norm(s: string): string {
  return s
    .normalize("NFC")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.!?,;:]+$/g, "")
    .trim();
}

/** Tách câu sắp xếp thành các mảnh: theo " / " nếu giáo viên dùng, ngược lại theo khoảng trắng. */
export function tokenize(sentence: string): string[] {
  const s = sentence.trim();
  const parts = s.includes("/") ? s.split("/") : s.split(/\s+/);
  return parts.map((p) => p.trim()).filter(Boolean);
}

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Xáo trộn cố định theo hạt giống (cùng câu → cùng thứ tự, không lộ thứ tự đúng).
 * Bảo đảm khác thứ tự gốc khi có từ 2 phần tử khác nhau.
 */
export function seededShuffle<T>(arr: readonly T[], seed: string, same: (a: T, b: T) => boolean = (a, b) => a === b): T[] {
  const out = [...arr];
  let s = hash(seed) || 1;
  const rnd = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.length > 1 && out.every((v, i) => same(v, arr[i]))) {
    const distinct = out.findIndex((v) => !same(v, out[0]));
    if (distinct > 0) [out[0], out[distinct]] = [out[distinct], out[0]];
  }
  return out;
}

// ---------- Bản công khai (gửi cho học sinh, không đáp án) ----------

export type PublicSub = { id: string; kind: "MCQ" | "GAP"; prompt: string; options?: string[] };
export type PublicItem =
  | { id: string; kind: "MCQ"; prompt: string; options: string[] }
  | { id: string; kind: "GAP"; prompt: string }
  | { id: string; kind: "MATCH"; prompt: string; lefts: string[]; rights: string[] }
  | { id: string; kind: "ORDER"; prompt: string; tokens: string[] }
  | { id: string; kind: "READING"; passage: string; questions: PublicSub[] }
  | { id: string; kind: "ESSAY"; prompt: string; minWords: number; maxPoints: number };

export function publicItems(content: LessonContent, seed: string): PublicItem[] {
  return content.items.map((it): PublicItem => {
    switch (it.kind) {
      case "MCQ":
        return { id: it.id, kind: "MCQ", prompt: it.prompt, options: it.options };
      case "GAP":
        return { id: it.id, kind: "GAP", prompt: it.prompt };
      case "MATCH":
        return { id: it.id, kind: "MATCH", prompt: it.prompt, lefts: it.pairs.map((p) => p.left), rights: seededShuffle(it.pairs.map((p) => p.right), `${seed}:${it.id}`) };
      case "ORDER":
        return { id: it.id, kind: "ORDER", prompt: it.prompt, tokens: seededShuffle(tokenize(it.sentence), `${seed}:${it.id}`, (a, b) => norm(a) === norm(b)) };
      case "READING":
        return {
          id: it.id,
          kind: "READING",
          passage: it.passage,
          questions: it.questions.map((q) => (q.kind === "MCQ" ? { id: q.id, kind: "MCQ", prompt: q.prompt, options: q.options } : { id: q.id, kind: "GAP", prompt: q.prompt })),
        };
      case "ESSAY":
        return { id: it.id, kind: "ESSAY", prompt: it.prompt, minWords: it.minWords, maxPoints: it.maxPoints };
    }
  });
}

// ---------- Chấm điểm ----------

/** Câu trả lời: MCQ → số; GAP/ESSAY → chuỗi; MATCH → mảng vế phải theo thứ tự vế trái; ORDER → mảng mảnh. */
export type Answer = number | string | string[] | null;
export const answersSchema = z.record(z.string().max(40), z.union([z.number().int().min(0).max(20), z.string().max(8000), z.array(z.string().max(300)).max(40), z.null()]));
export type Answers = z.infer<typeof answersSchema>;

export type ItemResult = {
  id: string;
  kind: ItemKind | "MCQ" | "GAP";
  /** Câu con của bài đọc hiểu: mã câu đọc hiểu cha. */
  parentId?: string;
  skill: LessonSkill;
  points: number;
  maxPoints: number;
  /** null = chờ giáo viên chấm (tự luận). */
  correct: boolean | null;
  given: Answer;
  /** Câu trả lời dạng chữ để hiển thị (trắc nghiệm: nội dung phương án đã chọn). */
  givenLabel?: string;
  expected: string;
  prompt: string;
  explanationVi?: string;
};

export function countWords(s: string): number {
  return s.trim() ? s.trim().split(/\s+/).length : 0;
}

function gradeChoice(q: Pick<McqItem, "id" | "prompt" | "options" | "answer" | "explanationVi">, given: Answer, skill: LessonSkill, parentId?: string): ItemResult {
  const ok = typeof given === "number" && given === q.answer;
  const g = typeof given === "number" ? given : null;
  return { id: q.id, kind: "MCQ", parentId, skill, points: ok ? 1 : 0, maxPoints: 1, correct: ok, given: g, givenLabel: g !== null ? q.options[g] : undefined, expected: q.options[q.answer], prompt: q.prompt, explanationVi: q.explanationVi };
}

function gradeGap(q: Pick<GapItem, "id" | "prompt" | "accepted" | "explanationVi">, given: Answer, skill: LessonSkill, parentId?: string): ItemResult {
  const g = typeof given === "string" ? given.slice(0, 300) : "";
  const ok = g.trim() !== "" && q.accepted.some((a) => norm(a) === norm(g));
  return { id: q.id, kind: "GAP", parentId, skill, points: ok ? 1 : 0, maxPoints: 1, correct: ok, given: g || null, expected: q.accepted.join(" / "), prompt: q.prompt, explanationVi: q.explanationVi };
}

/**
 * Chấm toàn bài. Điểm tự động = tổng câu chấm được; tự luận để `correct: null`, 0 điểm,
 * chờ giáo viên. `lessonSkill` là kỹ năng mặc định khi câu không gắn kỹ năng riêng.
 */
export function gradeLesson(content: LessonContent, answers: Answers, lessonSkill: LessonSkill): { results: ItemResult[]; score: number; maxScore: number; essayPending: boolean } {
  const results: ItemResult[] = [];
  for (const it of content.items) {
    const sk = it.skill ?? lessonSkill;
    const given = answers[it.id] ?? null;
    switch (it.kind) {
      case "MCQ":
        results.push(gradeChoice(it, given, sk));
        break;
      case "GAP":
        results.push(gradeGap(it, given, sk));
        break;
      case "MATCH": {
        const arr = Array.isArray(given) ? given : [];
        const hits = it.pairs.filter((p, i) => typeof arr[i] === "string" && norm(arr[i]) === norm(p.right)).length;
        results.push({
          id: it.id, kind: "MATCH", skill: sk, points: hits, maxPoints: it.pairs.length, correct: hits === it.pairs.length,
          given: arr.length ? arr : null, expected: it.pairs.map((p) => `${p.left} – ${p.right}`).join("; "), prompt: it.prompt || "Nối từ", explanationVi: it.explanationVi,
        });
        break;
      }
      case "ORDER": {
        const arr = Array.isArray(given) ? given : [];
        const want = tokenize(it.sentence).map(norm).join(" ");
        const ok = arr.length > 0 && arr.map(norm).join(" ") === want;
        results.push({ id: it.id, kind: "ORDER", skill: sk, points: ok ? 1 : 0, maxPoints: 1, correct: ok, given: arr.length ? arr : null, expected: tokenize(it.sentence).join(" "), prompt: it.prompt || "Sắp xếp thành câu đúng", explanationVi: it.explanationVi });
        break;
      }
      case "READING":
        for (const q of it.questions) {
          const g = answers[q.id] ?? null;
          results.push(q.kind === "MCQ" ? gradeChoice(q, g, it.skill ?? "READING", it.id) : gradeGap(q, g, it.skill ?? "READING", it.id));
        }
        break;
      case "ESSAY": {
        const g = typeof given === "string" ? given.trim().slice(0, 8000) : "";
        results.push({ id: it.id, kind: "ESSAY", skill: it.skill ?? "WRITING", points: 0, maxPoints: it.maxPoints, correct: null, given: g || null, expected: "", prompt: it.prompt });
        break;
      }
    }
  }
  const auto = results.filter((r) => r.kind !== "ESSAY");
  return {
    results,
    score: auto.reduce((n, r) => n + r.points, 0),
    maxScore: results.reduce((n, r) => n + r.maxPoints, 0),
    essayPending: results.some((r) => r.kind === "ESSAY" && r.given !== null),
  };
}

/** Kiểm tra bài nộp đủ điều kiện: tự luận đạt số từ tối thiểu nếu đã viết. Trả về thông báo lỗi theo mã câu. */
export function submissionProblems(content: LessonContent, answers: Answers): Record<string, string> {
  const out: Record<string, string> = {};
  for (const it of content.items) {
    if (it.kind !== "ESSAY" || !it.minWords) continue;
    const g = answers[it.id];
    if (typeof g === "string" && g.trim() && countWords(g) < it.minWords) out[it.id] = `Bài viết cần ít nhất ${it.minWords} từ (hiện có ${countWords(g)}).`;
  }
  return out;
}

/** Tổng điểm cuối = điểm tự động + điểm giáo viên chấm tự luận (nếu đã chấm). */
export function finalScore(score: number, essayPoints: number | null): number {
  return score + (essayPoints ?? 0);
}

/** Tỷ lệ điểm theo kỹ năng của một lượt làm (bỏ qua tự luận chưa chấm). */
export function skillBreakdown(results: ItemResult[]): Partial<Record<LessonSkill, { points: number; max: number }>> {
  const out: Partial<Record<LessonSkill, { points: number; max: number }>> = {};
  for (const r of results) {
    if (r.correct === null) continue;
    const cur = (out[r.skill] ??= { points: 0, max: 0 });
    cur.points += r.points;
    cur.max += r.maxPoints;
  }
  return out;
}

/** Mã câu mới cho trình soạn (ngắn, không trùng trong bài). */
export function newItemId(existing: Iterable<string>, prefix = "q"): string {
  const used = new Set(existing);
  for (let n = 1; ; n++) if (!used.has(`${prefix}${n}`)) return `${prefix}${n}`;
}

/** Tất cả mã câu (kể cả câu con đọc hiểu) – dùng khi tạo mã mới. */
export function allIds(content: LessonContent): string[] {
  return content.items.flatMap((it) => (it.kind === "READING" ? [it.id, ...it.questions.map((q) => q.id)] : [it.id]));
}
