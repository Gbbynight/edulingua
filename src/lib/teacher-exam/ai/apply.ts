import { missingAnswer } from "../check-exam";
import { patchQuestion } from "../edit";
import { gradeQuestion } from "../grade-preview";
import { allQuestions, blankGroup, blankQuestion, examContentSchema, isChoice, LETTERS, type ExamContent, type Group, type Question } from "../model";
import { DIFFICULTY, hasText, isCopied, SOURCE_NOTE, SOURCE_PASSAGE_NOTE, type Difficulty, type Explain, type NewPart, type Solve, type Struct, type Suggestion } from "./model";
import { hashOf, newHash } from "./plan";

/** Đưa gợi ý vào đề – hàm thuần, chỉ chạy khi giáo viên bấm. Kết quả vẫn hoàn tác được như mọi lần sửa. */
type Ans = { correct: readonly number[]; accepted: readonly string[] };
export const hasAnswer = (q: Question, a: Ans) => (isChoice(q.type) ? a.correct.length > 0 : a.accepted.some(hasText));
export const answerText = (q: Question, a: Ans) => (isChoice(q.type) ? a.correct.map((i) => `${LETTERS[i]}. ${q.options[i] ?? ""}`).join("; ") : a.accepted.join(" / "));
export const teacherAnswer = (q: Question) => answerText(q, q);

/** Đáp án AI khác đáp án giáo viên. Câu điền chữ: trùng một cách viết là coi như khớp. */
export function differs(q: Question, a: Ans): boolean {
  if (missingAnswer(q) || !hasAnswer(q, a)) return false;
  if (isChoice(q.type)) return [...a.correct].sort().join() !== [...q.correct].sort().join();
  const probe = { ...q, accepted: [...a.accepted] };
  return !q.accepted.some((t) => gradeQuestion(probe, t));
}

/** Lời giải nói đáp án của giáo viên có thể sai. Câu điền chữ: AI được xem đáp án giáo viên nên theo nhận xét của AI, không so chữ. */
const disputes = (q: Question, p: Explain) => !missingAnswer(q) && (isChoice(q.type) ? differs(q, p) || (!p.agree && !hasAnswer(q, p)) : !p.agree);

export function locate(c: ExamContent, id: string): { q: Question; g: Group } | null {
  for (const g of c.groups) for (const q of g.questions) if (q.id === id) return { q, g };
  return null;
}
/** Câu đã bị sửa hoặc xóa sau khi AI trả lời → gợi ý không còn đúng với câu đang có. */
export function isStale(c: ExamContent, s: Suggestion): boolean {
  if (s.kind === "STRUCT") return false;
  const at = locate(c, s.target);
  if (!at) return true;
  if (s.kind === "NEW") return newHash(at.g, s.payload.questions.map((q) => q.id)) !== s.hash;
  if (hashOf(s.kind, at.q, at.g) === s.hash) return false;
  // Câu lúc hỏi còn trống, nay đã điền đúng đáp án mà lời giải này nói → lời giải vẫn dùng được
  return !(s.kind === "EXPLAIN" && !missingAnswer(at.q) && hasAnswer(at.q, s.payload) && !differs(at.q, s.payload) && hashOf(s.kind, { ...at.q, correct: [], accepted: [] }, at.g) === s.hash);
}

/**
 * Gợi ý có cần giáo viên xem không.
 * CONFLICT: AI nghĩ đáp án khác. DOUBT: câu có vấn đề. OFFER: có nội dung mới để nhận. null: khớp, không cần làm gì.
 */
export type Verdict = "CONFLICT" | "DOUBT" | "OFFER" | null;
export function verdict(c: ExamContent, s: Suggestion): Verdict {
  if (s.kind === "STRUCT") return null;
  if (s.kind === "NEW") return "OFFER";
  const at = locate(c, s.target);
  if (!at) return null;
  const { q } = at;
  if (s.kind === "OPEN") return (s.payload.sample && s.payload.sample !== q.sample) || (s.payload.rubric && s.payload.rubric !== q.rubric) || (s.payload.guide && !q.explanation) ? "OFFER" : null;
  if (s.kind === "EXPLAIN") return disputes(q, s.payload) ? "CONFLICT" : s.payload.issue !== "NONE" ? "DOUBT" : s.payload.text !== q.explanation || missingAnswer(q) ? "OFFER" : null;
  if (differs(q, s.payload)) return "CONFLICT";
  if (s.payload.issue !== "NONE") return "DOUBT";
  return missingAnswer(q) ? (hasAnswer(q, s.payload) ? "OFFER" : "DOUBT") : null;
}
/** Nhận hàng loạt: chỉ điền chỗ đang TRỐNG, AI chắc chắn và không mâu thuẫn với giáo viên. Chữ giáo viên đã viết không bị thay. */
export function bulkSafe(c: ExamContent, s: Suggestion): boolean {
  const q = locate(c, s.target)?.q;
  if (!q || verdict(c, s) !== "OFFER" || isStale(c, s)) return false;
  if (s.kind === "SOLVE") return s.payload.confident;
  if (s.kind === "EXPLAIN") return s.payload.confident && !q.explanation.trim() && (!missingAnswer(q) || hasAnswer(q, s.payload));
  return s.kind === "OPEN" && ![q.sample, q.rubric, q.explanation].some(hasText);
}
/** Các gợi ý nhận hàng loạt được. Cùng một câu mà có gợi ý khác nói đáp án khác, hoặc báo câu có vấn đề, thì để giáo viên tự xem. */
export function bulkList(c: ExamContent, list: readonly Suggestion[]): Suggestion[] {
  const fresh = list.filter((s) => s.state === "PENDING" && !isStale(c, s));
  return fresh.filter((s) => {
    if (!bulkSafe(c, s)) return false;
    if (s.kind !== "SOLVE" && s.kind !== "EXPLAIN") return true;
    const q = locate(c, s.target)!.q;
    return !fresh.some((o) => o !== s && o.target === s.target && (o.kind === "SOLVE" || o.kind === "EXPLAIN") && (o.payload.issue !== "NONE" || (missingAnswer(q) && differs(withAnswer(q, o.payload), s.payload))));
  });
}
/** Áp lần lượt, xét lại sau mỗi bước. Lời giải đi trước, vì nó đã kèm đáp án của chính nó. */
export function applyBulk(c: ExamContent, list: readonly Suggestion[]): { content: ExamContent; used: Suggestion[] } {
  const used: Suggestion[] = [];
  let content = c;
  for (const s of [...list].sort((a, b) => Number(b.kind === "EXPLAIN") - Number(a.kind === "EXPLAIN"))) {
    if (!bulkSafe(content, s)) continue;
    content = applySuggestion(content, s);
    used.push(s);
  }
  return { content, used };
}

const withAnswer = (q: Question, a: Ans): Question => (isChoice(q.type) ? { ...q, correct: [...a.correct] } : { ...q, accepted: [...a.accepted] });
export function applySuggestion(c: ExamContent, s: Suggestion): ExamContent {
  if (s.kind === "STRUCT") return c;
  if (s.kind === "NEW") return applyNew(c, s.payload);
  return patchQuestion(c, s.target, (q) => {
    if (s.kind === "SOLVE") return hasAnswer(q, s.payload) ? withAnswer(q, s.payload) : q;
    if (s.kind === "OPEN") return { ...q, sample: s.payload.sample || q.sample, rubric: s.payload.rubric || q.rubric, explanation: s.payload.guide || q.explanation };
    return applyExplain(q, s.payload);
  });
}
function applyExplain(q: Question, p: Explain): Question {
  const key = hasAnswer(q, p) && (missingAnswer(q) || disputes(q, p)) ? withAnswer(q, p) : q;
  return { ...key, explanation: p.text || q.explanation, translation: q.translation || p.translation };
}

/** Thay câu cũ bằng câu AI soạn; giữ mã câu, số câu, dạng câu, điểm. Hình và bài nghe cũ không dùng lại. */
function applyNew(c: ExamContent, p: NewPart): ExamContent {
  const by = new Map(p.questions.map((q) => [q.id, q]));
  return {
    ...c,
    groups: c.groups.map((g) => {
      if (!g.questions.some((q) => by.has(q.id))) return g;
      const kept = p.passage === null && p.transcript === null && (g.passage.length > 0 || hasText(g.transcript));
      return {
        ...g,
        instructions: p.instructions ?? g.instructions,
        ...(p.passage === null ? {} : { passage: p.passage.trim() ? [{ kind: "text" as const, text: p.passage }] : [] }),
        ...(p.transcript === null ? {} : { transcript: p.transcript, audioId: null, audioUrl: null }),
        questions: g.questions.map((q) => {
          const n = by.get(q.id);
          return n ? { ...q, prompt: n.prompt, options: n.options, correct: n.correct, accepted: n.accepted, explanation: n.explanation, sample: n.sample, rubric: n.rubric, translation: "", imageIds: [], audioId: null, notes: kept && isCopied(q) ? [SOURCE_PASSAGE_NOTE, ...n.notes] : n.notes, src: undefined } : q;
        }),
      };
    }),
  };
}

/** Ghép các khúc AI nhận diện thành một đề. Giữ điểm theo số câu nếu đề cũ đã có. */
export function contentFromStruct(parts: readonly Struct[], old: ExamContent): ExamContent {
  const points = new Map(allQuestions(old).map((q) => [q.number, q.points]));
  const groups: Group[] = [];
  for (const part of parts)
    part.groups.forEach((g, i) => {
      const questions = g.questions.map((q) => blankQuestion(q.type, q.number, { prompt: q.prompt, options: q.options, correct: q.correct, accepted: q.accepted, notes: q.notes, points: points.get(q.number) ?? null }));
      const last = groups.at(-1);
      if (i === 0 && g.continues && last) {
        last.questions.push(...questions);
        if (g.passage.trim()) last.passage.push({ kind: "text", text: g.passage });
      } else groups.push(blankGroup(g.part, { section: g.section, title: g.title, instructions: g.instructions, passage: g.passage.trim() ? [{ kind: "text", text: g.passage }] : [], questions }));
    });
  return examContentSchema.parse({ groups, notes: ["Cấu trúc đề do AI nhận diện. Hãy đối chiếu từng câu với bản gốc trước khi dùng."] });
}

/** Bản nháp để tạo đề tương tự: giữ khung (phần, số câu, dạng, điểm), bỏ hình và bài nghe, đánh dấu mọi câu là còn nguyên văn. */
export function similarShell(c: ExamContent): ExamContent {
  return {
    notes: [],
    groups: c.groups.map((g) => ({
      ...g,
      audioId: null,
      audioUrl: null,
      src: undefined,
      passage: g.passage.filter((p) => p.kind !== "image"),
      questions: g.questions.map((q) => ({ ...q, imageIds: [], audioId: null, src: undefined, notes: [SOURCE_NOTE] })),
    })),
  };
}

export type Matrix = { total: number; levels: [Difficulty, number][]; topics: [string, number][] };
/** Bảng độ khó, chủ điểm dựng từ kết quả AI kiểm tra đề. */
export function matrixOf(c: ExamContent, list: readonly Suggestion[]): Matrix {
  const solved = list.filter((s) => s.kind === "SOLVE" && !isStale(c, s)).map((s) => s.payload as Solve);
  const topics = new Map<string, number>();
  for (const s of solved) if (s.topic) topics.set(s.topic, (topics.get(s.topic) ?? 0) + 1);
  return { total: solved.length, levels: DIFFICULTY.map((d) => [d, solved.filter((s) => s.level === d).length] as [Difficulty, number]).filter(([, n]) => n), topics: [...topics].sort((a, b) => b[1] - a[1]) };
}
