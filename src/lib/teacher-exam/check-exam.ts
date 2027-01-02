import { allQuestions, fmtPoints, isChoice, totalPoints, type ExamContent, type Group, type Question } from "./model";
import { key } from "./parse-answers";

/** Soát đề: chạy lại sau mỗi lần sửa, cả trên trình duyệt lẫn máy chủ. */
export type Issue = { code: string; text: string; level: "error" | "warn" };

const gradable = (q: Question) => q.type !== "ESSAY" && q.type !== "SPEAKING";
export const missingAnswer = (q: Question) => (isChoice(q.type) ? !q.correct.length : q.type === "TEXT" ? !q.accepted.some((a) => a.trim()) : false);

export function questionIssues(q: Question, g: Group): Issue[] {
  const out: Issue[] = [];
  const err = (code: string, text: string) => out.push({ code, text, level: "error" });
  const warn = (code: string, text: string) => out.push({ code, text, level: "warn" });
  if (isChoice(q.type)) {
    if (q.options.length < 2) err("OPTIONS", "Cần ít nhất 2 phương án.");
    else if (q.options.some((o) => !o.trim())) err("EMPTY_OPTION", "Có phương án để trống.");
    const keys = q.options.map((o) => o.trim().toLowerCase()).filter(Boolean);
    if (new Set(keys).size !== keys.length) warn("SAME_OPTIONS", "Có hai phương án giống nhau.");
    if (q.correct.some((i) => i >= q.options.length)) err("BAD_ANSWER", "Đáp án không trỏ tới phương án nào.");
    if (q.type === "MCQ" && q.correct.length > 1) err("MANY", "Câu chọn một đáp án nhưng đang có nhiều đáp án đúng.");
  }
  if (missingAnswer(q)) err("NO_ANSWER", "Thiếu đáp án.");
  // Câu không có lời dẫn riêng vẫn hợp lệ khi nằm trong đoạn văn hoặc là câu ngữ âm
  const context = g.passage.length > 0 || g.instructions.trim() || g.audioId || g.audioUrl;
  if (!q.prompt.trim() && !q.imageIds.length && !(context && (isChoice(q.type) || g.passage.length))) err("NO_PROMPT", "Chưa có nội dung câu hỏi.");
  if (q.minWords && q.maxWords && q.minWords > q.maxWords) err("WORDS", "Số từ ít nhất đang lớn hơn số từ nhiều nhất.");
  for (const n of q.notes) warn("NOTE", n);
  return out;
}

export type ExamReport = {
  total: number;
  ok: number;
  missing: number;
  review: number;
  issues: Map<string, Issue[]>;
  general: string[];
  audioGroups: number;
  passages: number;
  points: number;
  noPoints: number;
};

export function checkExam(c: ExamContent, scale: number): ExamReport {
  const issues = new Map<string, Issue[]>();
  const qs = allQuestions(c);
  const byPrompt = new Map<string, Question>();
  for (const g of c.groups) {
    const numbers = new Map<string, Question>();
    for (const q of g.questions) {
      const list = questionIssues(q, g);
      const twin = q.number && numbers.get(q.number);
      if (twin) {
        list.push({ code: "SAME_NUMBER", text: `Trùng số với một câu khác (cùng là câu ${q.number}).`, level: "warn" });
        const other = issues.get(twin.id)!;
        if (!other.some((i) => i.code === "SAME_NUMBER")) other.push({ code: "SAME_NUMBER", text: `Trùng số với một câu khác (cùng là câu ${q.number}).`, level: "warn" });
      }
      numbers.set(q.number, q);
      const k = `${key(q.prompt)}|${q.options.map(key).sort().join("|")}`;
      if (key(q.prompt).length >= 8) {
        const same = byPrompt.get(k);
        if (same) list.push({ code: "DUPLICATE", text: `Nội dung giống hệt câu ${same.number || "khác"}.`, level: "warn" });
        else byPrompt.set(k, q);
      }
      issues.set(q.id, list);
    }
  }
  const missing = qs.filter((q) => missingAnswer(q)).length;
  const review = qs.filter((q) => !missingAnswer(q) && issues.get(q.id)!.length).length;
  const points = totalPoints(c);
  const noPoints = qs.filter((q) => q.points === null).length;
  const general: string[] = [];
  if (qs.length && !noPoints && Math.abs(points - scale) > 0.011) general.push(`Tổng điểm các câu là ${fmtPoints(points)}, khác thang điểm ${fmtPoints(scale)}.`);
  const silent = c.groups.filter((g) => g.part === "LISTENING" && g.questions.length && !g.audioId && !g.audioUrl && !g.questions.some((q) => q.audioId)).length;
  if (silent) general.push(`Có ${silent} phần nghe chưa có file nghe.`);
  const empty = c.groups.filter((g) => !g.questions.length).length;
  if (empty) general.push(`Có ${empty} phần chưa có câu hỏi.`);
  return {
    total: qs.length,
    ok: qs.length - missing - review,
    missing,
    review,
    issues,
    general,
    audioGroups: new Set(c.groups.map((g) => g.audioId ?? g.audioUrl).filter(Boolean)).size,
    passages: c.groups.filter((g) => g.part === "READING" && g.passage.some((p) => p.kind === "text" && p.text.length > 150)).length,
    points,
    noPoints,
  };
}

export const autoGraded = (c: ExamContent) => allQuestions(c).filter(gradable).length;
