import { allQuestions, blankGroup, blankQuestion, isChoice, newId, type ExamContent, type Group, type Part, type QType, type Question } from "./model";

/** Các thao tác sửa đề – hàm thuần: nhận nội dung cũ, trả nội dung mới (để hoàn tác được). */
type Fix<T> = (x: T) => T;
export const patchGroup = (c: ExamContent, id: string, f: Fix<Group>): ExamContent => ({ ...c, groups: c.groups.map((g) => (g.id === id ? f(g) : g)) });
export const patchQuestion = (c: ExamContent, id: string, f: Fix<Question>): ExamContent => ({
  ...c,
  groups: c.groups.map((g) => (g.questions.some((q) => q.id === id) ? { ...g, questions: g.questions.map((q) => (q.id === id ? f(q) : q)) } : g)),
});
const inGroup = (c: ExamContent, id: string, f: (qs: Question[], i: number) => Question[]): ExamContent => ({
  ...c,
  groups: c.groups.map((g) => {
    const i = g.questions.findIndex((q) => q.id === id);
    return i < 0 ? g : { ...g, questions: f(g.questions, i) };
  }),
});
export const removeQuestion = (c: ExamContent, id: string) => inGroup(c, id, (qs) => qs.filter((q) => q.id !== id));

/** Số câu tiếp theo: lớn hơn số đang dùng. */
export const nextNumber = (c: ExamContent) => String(Math.max(0, ...allQuestions(c).map((q) => parseInt(q.number, 10) || 0)) + 1);

export function duplicateQuestion(c: ExamContent, id: string): { content: ExamContent; id: string } {
  const copy = newId("q");
  const number = nextNumber(c);
  return { id: copy, content: inGroup(c, id, (qs, i) => [...qs.slice(0, i + 1), { ...qs[i], id: copy, number, src: undefined }, ...qs.slice(i + 1)]) };
}

/** Đưa câu lên / xuống; ở đầu hoặc cuối phần thì sang phần bên cạnh. */
export function moveQuestion(c: ExamContent, id: string, dir: -1 | 1): ExamContent {
  const gi = c.groups.findIndex((g) => g.questions.some((q) => q.id === id));
  if (gi < 0) return c;
  const qs = c.groups[gi].questions;
  const i = qs.findIndex((q) => q.id === id);
  const to = i + dir;
  if (to >= 0 && to < qs.length)
    return inGroup(c, id, (list) => {
      const out = [...list];
      [out[i], out[to]] = [out[to], out[i]];
      return out;
    });
  const target = c.groups[gi + dir];
  return target ? moveToGroup(c, id, target.id, dir === 1 ? "start" : "end") : c;
}
export function moveToGroup(c: ExamContent, id: string, groupId: string, at: "start" | "end" = "end"): ExamContent {
  const q = allQuestions(c).find((x) => x.id === id);
  if (!q || !c.groups.some((g) => g.id === groupId)) return c;
  return { ...c, groups: c.groups.map((g) => ({ ...g, questions: g.id === groupId ? (at === "start" ? [q, ...g.questions.filter((x) => x !== q)] : [...g.questions.filter((x) => x !== q), q]) : g.questions.filter((x) => x !== q) })) };
}

/** Gộp câu với câu đứng ngay trên trong cùng phần. */
export function mergeWithPrevious(c: ExamContent, id: string): ExamContent {
  return inGroup(c, id, (qs, i) => {
    if (!i) return qs;
    const a = qs[i - 1], b = qs[i];
    const type = !isChoice(a.type) && isChoice(b.type) ? b.type : a.type;
    const shift = isChoice(a.type) || !isChoice(b.type) ? a.options.length : 0;
    const options = (shift ? [...a.options, ...b.options] : isChoice(b.type) ? b.options : a.options).slice(0, 12);
    const correct = [...new Set([...a.correct, ...b.correct.map((x) => x + shift)])].filter((x) => x < options.length);
    const text = (x: string, y: string) => [x, y].filter((t) => t.trim()).join("\n");
    const merged: Question = {
      ...a,
      type: type === "MCQ" && correct.length > 1 ? "MULTI" : type,
      prompt: text(a.prompt, b.prompt).slice(0, 6000),
      options,
      correct,
      accepted: [...new Set([...a.accepted, ...b.accepted])].slice(0, 40),
      explanation: text(a.explanation, b.explanation).slice(0, 6000),
      translation: text(a.translation, b.translation).slice(0, 3000),
      points: a.points === null && b.points === null ? null : (a.points ?? 0) + (b.points ?? 0),
      imageIds: [...new Set([...a.imageIds, ...b.imageIds])].slice(0, 6),
      audioId: a.audioId ?? b.audioId,
      notes: [...new Set([...a.notes, ...b.notes])].slice(0, 10),
      src: a.src && b.src ? [Math.min(a.src[0], b.src[0]), Math.max(a.src[1], b.src[1])] : (a.src ?? b.src),
    };
    return [...qs.slice(0, i - 1), merged, ...qs.slice(i + 1)];
  });
}

export type SplitLine = { kind: "text" | "option"; text: string };
/** Các dòng của câu để giáo viên chọn chỗ bắt đầu câu mới. */
export function splitLines(q: Question): SplitLine[] {
  const out: SplitLine[] = q.prompt.split("\n").map((text) => ({ kind: "text", text }));
  if (isChoice(q.type))
    for (const o of q.options) {
      const [first, ...rest] = o.split("\n");
      out.push({ kind: "option", text: first }, ...rest.map((text) => ({ kind: "text" as const, text })));
    }
  return out.filter((l) => l.text.trim());
}
/** Tách câu: từ dòng `at` trở đi thành câu mới. Đáp án phần đầu giữ nguyên nếu còn phương án đó. */
export function splitQuestion(c: ExamContent, id: string, at: number): { content: ExamContent; id: string } | null {
  const q = allQuestions(c).find((x) => x.id === id);
  if (!q) return null;
  const lines = splitLines(q);
  if (at < 1 || at >= lines.length) return null;
  const make = (ls: SplitLine[]) => ({ prompt: ls.filter((l) => l.kind === "text").map((l) => l.text).join("\n"), options: ls.filter((l) => l.kind === "option").map((l) => l.text) });
  const a = make(lines.slice(0, at)), b = make(lines.slice(at));
  const num = /^(\d{1,3})\s*[.)/:]\s*/.exec(b.prompt);
  const fresh = newId("q");
  const choice = isChoice(q.type);
  const type = (o: string[]): QType => (choice && !o.length ? "TEXT" : q.type);
  const half = q.points === null ? null : q.points;
  const first: Question = { ...q, ...a, type: type(a.options), options: choice ? a.options : q.options, correct: q.correct.filter((i) => i < a.options.length) };
  const second: Question = blankQuestion(type(b.options), num ? num[1] : nextNumber(c), { id: fresh, prompt: num ? b.prompt.slice(num[0].length) : b.prompt, options: b.options, points: half, src: q.src });
  return { id: fresh, content: inGroup(c, id, (qs, i) => [...qs.slice(0, i), first, second, ...qs.slice(i + 1)]) };
}

/** Đổi dạng câu mà không làm mất nội dung đã có. */
export function changeType(q: Question, type: QType): Question {
  const next: Question = { ...q, type };
  if (isChoice(type)) {
    if (!q.options.length) next.options = ["", "", "", ""];
    if (type === "MCQ") next.correct = q.correct.slice(0, 1);
  } else if (type === "TEXT" && !q.accepted.length && isChoice(q.type)) next.accepted = q.correct.map((i) => q.options[i] ?? "").filter(Boolean);
  if ((type === "ESSAY" || type === "SPEAKING") && !q.sample && q.type === "TEXT") next.sample = q.accepted.join("\n");
  return next;
}

export function removeOption(q: Question, i: number): Question {
  return { ...q, options: q.options.filter((_, k) => k !== i), correct: q.correct.filter((k) => k !== i).map((k) => (k > i ? k - 1 : k)) };
}
export function toggleCorrect(q: Question, i: number): Question {
  if (q.type === "MCQ") return { ...q, correct: [i] };
  return { ...q, correct: (q.correct.includes(i) ? q.correct.filter((k) => k !== i) : [...q.correct, i]).sort((a, b) => a - b) };
}

export function addQuestion(c: ExamContent, groupId: string, type: QType): { content: ExamContent; id: string } {
  const last = c.groups.find((g) => g.id === groupId)?.questions.at(-1);
  const q = blankQuestion(type, nextNumber(c), { points: last?.points ?? null });
  return { id: q.id, content: patchGroup(c, groupId, (g) => ({ ...g, questions: [...g.questions, q] })) };
}
export function addGroup(c: ExamContent, part: Part): { content: ExamContent; id: string } {
  const g = blankGroup(part, { title: `Phần ${c.groups.length + 1}` });
  return { id: g.id, content: { ...c, groups: [...c.groups, g] } };
}
export const removeGroup = (c: ExamContent, id: string): ExamContent => ({ ...c, groups: c.groups.filter((g) => g.id !== id) });
export function moveGroup(c: ExamContent, id: string, dir: -1 | 1): ExamContent {
  const i = c.groups.findIndex((g) => g.id === id);
  const to = i + dir;
  if (i < 0 || to < 0 || to >= c.groups.length) return c;
  const groups = [...c.groups];
  [groups[i], groups[to]] = [groups[to], groups[i]];
  return { ...c, groups };
}
/** Đánh lại số câu 1, 2, 3… từ đầu đến cuối đề. */
export function renumber(c: ExamContent): ExamContent {
  let n = 0;
  return { ...c, groups: c.groups.map((g) => ({ ...g, questions: g.questions.map((q) => ({ ...q, number: String(++n) })) })) };
}

/** So sánh hai bản nội dung, không phụ thuộc thứ tự khóa (CSDL sắp xếp lại khóa). */
export function sameJson(a: unknown, b: unknown): boolean {
  return stable(a) === stable(b);
}
const stable = (v: unknown): string =>
  JSON.stringify(v, (_, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x as object).filter(([, y]) => y !== undefined).sort(([p], [q]) => (p < q ? -1 : 1))) : x));
