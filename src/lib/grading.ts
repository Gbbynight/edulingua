/**
 * Chấm tự động câu hỏi khách quan (thuần – có unit test).
 * Câu tự luận Viết/Nói KHÔNG chấm ở đây (cần AI + giáo viên duyệt).
 */
export type GradableQuestion = {
  id: string;
  type: "MCQ" | "TEXT" | "ESSAY";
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
    .replace(/\s+([,.!?;:])/g, "$1") // "is ?" / "you , i" → "is?" / "you, i"
    .replace(/,(?=\p{L})/gu, ", ") // "2015,we" → "2015, we"; không đụng "1,000"
    .replace(/[.!?]+$/, "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export function isCorrect(q: GradableQuestion, given: GivenAnswer): boolean {
  if (given === null || given === undefined || given === "") return false;
  if (q.type === "ESSAY") return false; // tự luận: giáo viên chấm
  if (q.type === "MCQ") {
    const idx = typeof given === "number" ? given : Number(given);
    return Number.isInteger(idx) && idx === q.answer.correctIndex;
  }
  const g = normalizeText(String(given));
  const accepted = (q.answer.accepted ?? []).map(normalizeText);
  if (accepted.includes(g)) return true;
  // Bài sửa lỗi: học sinh quen viết "từ sai → từ đúng" – chấm phần sau mũi tên
  const fixed = g.match(/^.+?(?:→|⇒|[-–—=]+>)\s*(.+)$/)?.[1];
  return fixed !== undefined && accepted.includes(normalizeText(fixed));
}

/**
 * Chấm tự động. Câu tự luận (ESSAY) có bài làm → `pending: true` (chờ giáo viên),
 * bỏ trống → 0 điểm. `score` chỉ gồm phần chấm tự động.
 */
export function gradeAttempt(questions: GradableQuestion[], answers: Record<string, GivenAnswer>) {
  const results = questions.map((q) => {
    const given = answers[q.id] ?? null;
    if (q.type === "ESSAY") {
      const written = typeof given === "string" && given.trim().length > 0;
      return { questionId: q.id, correct: false, given, points: 0, pending: written };
    }
    const correct = isCorrect(q, given);
    return { questionId: q.id, correct, given: given === undefined ? null : given, points: correct ? q.points : 0 };
  });
  const score = results.reduce((s, r) => s + r.points, 0);
  const maxScore = questions.reduce((s, q) => s + q.points, 0);
  const pendingCount = results.filter((r) => "pending" in r && r.pending).length;
  return { results, score, maxScore, pendingCount };
}

/** Tổng điểm = điểm tự động + điểm giáo viên chấm cho câu tự luận. */
export function composeScore(
  results: { questionId: string; points: number; pending?: boolean }[],
  manual: Record<string, { score: number }>,
): { score: number; pending: number } {
  let score = 0;
  let pending = 0;
  for (const r of results) {
    if (r.pending) {
      if (manual[r.questionId]) score += manual[r.questionId].score;
      else pending++;
    } else score += r.points;
  }
  return { score: Math.round(score * 100) / 100, pending };
}

/** Đếm số từ của bài viết (tách theo khoảng trắng). */
export function wordCount(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}

/** Điểm hệ 10, làm tròn 0,25 như cách chấm thi phổ thông. */
export function toTenScale(score: number, max: number): number {
  // điểm thô có thể lẻ (giáo viên chấm 0,25) → làm tròn 0,25 trên thang 10
  if (max <= 0) return 0;
  return Math.round(((score / max) * 10) / 0.25) * 0.25;
}

/** Thời gian còn lại (giây), không âm. */
export function secondsLeft(deadline: Date, now: number = Date.now()): number {
  return Math.max(0, Math.floor((deadline.getTime() - now) / 1000));
}

/** Cho phép trễ vài giây do mạng khi nộp/lưu sát giờ. */
export const SUBMIT_GRACE_MS = 30_000;
