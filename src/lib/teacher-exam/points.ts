import { round, type ExamContent, type Question } from "./model";

const mapQuestions = (c: ExamContent, f: (q: Question) => Question): ExamContent => ({ ...c, groups: c.groups.map((g) => ({ ...g, questions: g.questions.map(f) })) });
const all = (c: ExamContent) => c.groups.flatMap((g) => g.questions);

/** Chia đều thang điểm cho mọi câu. */
export function spreadAll(c: ExamContent, scale: number): ExamContent {
  const n = all(c).length;
  return n ? mapQuestions(c, (q) => ({ ...q, points: round(scale / n) })) : c;
}
/** Chia phần điểm còn lại cho các câu chưa có điểm. Trả về null nếu không còn điểm để chia. */
export function spreadMissing(c: ExamContent, scale: number): ExamContent | null {
  const qs = all(c);
  const empty = qs.filter((q) => q.points === null).length;
  const left = scale - qs.reduce((s, q) => s + (q.points ?? 0), 0);
  if (!empty || left <= 0.0001) return null;
  return mapQuestions(c, (q) => (q.points === null ? { ...q, points: round(left / empty) } : q));
}
/** Nhân mọi điểm theo cùng tỉ lệ để tổng bằng thang điểm. */
export function rescale(c: ExamContent, scale: number): ExamContent | null {
  const sum = all(c).reduce((s, q) => s + (q.points ?? 0), 0);
  return sum > 0 ? mapQuestions(c, (q) => (q.points === null ? q : { ...q, points: round((q.points * scale) / sum) })) : null;
}

/**
 * Điểm trong file ghi thiếu hoặc không ghi: điền sẵn để thầy cô đỡ phải nhập, và nói rõ đã làm gì.
 * Điểm đã ghi trong file không bao giờ bị thay đổi ở đây.
 */
export function fillPoints(c: ExamContent, scale: number): ExamContent {
  const qs = all(c);
  const empty = qs.filter((q) => q.points === null).length;
  if (!empty) return c;
  const next = empty === qs.length ? spreadAll(c, scale) : spreadMissing(c, scale);
  if (!next) return c;
  const note = empty === qs.length ? `File không ghi điểm từng câu. Hệ thống đã chia đều ${String(scale).replace(".", ",")} điểm cho ${qs.length} câu.` : `Có ${empty} câu không ghi điểm. Hệ thống đã chia phần điểm còn lại cho các câu này.`;
  return { ...next, notes: [...next.notes, note].slice(0, 40) };
}
