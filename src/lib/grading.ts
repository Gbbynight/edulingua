/**
 * Chấm tự động câu hỏi khách quan (thuần – có unit test).
 * Câu tự luận Viết/Nói KHÔNG chấm ở đây (cần AI + giáo viên duyệt).
 */
export type GradableQuestion = {
  id: string;
  type: "MCQ" | "TEXT";
  points: number;
  answer: { correctIndex?: number; accepted?: string[] };
};
export type GivenAnswer = string | number | null | undefined;

/** Chuẩn hóa câu trả lời điền từ: bỏ khoảng trắng thừa, chữ thường, thống nhất dấu nháy. */
export function normalizeText(v: string): string {
  return v
    .normalize("NFC")
    .replace(/[‘’ʼ`]/g, "'")
    .replace(/[“”]/g, '"')
    .trim()
    .replace(/[.!?]+$/, "")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export function isCorrect(q: GradableQuestion, given: GivenAnswer): boolean {
  if (given === null || given === undefined || given === "") return false;
  if (q.type === "MCQ") {
    const idx = typeof given === "number" ? given : Number(given);
    return Number.isInteger(idx) && idx === q.answer.correctIndex;
  }
  const g = normalizeText(String(given));
  return (q.answer.accepted ?? []).some((a) => normalizeText(a) === g);
}

export function gradeAttempt(questions: GradableQuestion[], answers: Record<string, GivenAnswer>) {
  const results = questions.map((q) => {
    const given = answers[q.id] ?? null;
    const correct = isCorrect(q, given);
    return { questionId: q.id, correct, given: given === undefined ? null : given, points: correct ? q.points : 0 };
  });
  const score = results.reduce((s, r) => s + r.points, 0);
  const maxScore = questions.reduce((s, q) => s + q.points, 0);
  return { results, score, maxScore };
}

/** Điểm hệ 10, làm tròn 0,25 như cách chấm thi phổ thông. */
export function toTenScale(score: number, max: number): number {
  if (max <= 0) return 0;
  return Math.round(((score / max) * 10) / 0.25) * 0.25;
}

/** Thời gian còn lại (giây), không âm. */
export function secondsLeft(deadline: Date, now: number = Date.now()): number {
  return Math.max(0, Math.floor((deadline.getTime() - now) / 1000));
}

/** Cho phép trễ vài giây do mạng khi nộp/lưu sát giờ. */
export const SUBMIT_GRACE_MS = 30_000;
