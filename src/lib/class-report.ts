import { toTenScale } from "./grading";

export type StudentAttemptRow = {
  studentId: string;
  fullName: string;
  email: string;
  attempts: number;
  bestScore: number | null;
  /** Điểm tối đa của lượt cao nhất (bỏ trống = maxScore). */
  bestMaxScore?: number;
  latestScore: number | null;
  maxScore: number;
  latestAttemptId: string | null;
  latestSubmittedAt: Date | null;
  latestMinutes: number | null;
  latestAuto: boolean;
  latestResults: { questionId: string; correct: boolean; pending?: boolean }[] | null;
  latestPending?: boolean;
};

export const SCORE_BANDS = [
  { key: "lt5", label: "Dưới 5", min: 0, max: 5 },
  { key: "5to6.5", label: "5 – dưới 6,5", min: 5, max: 6.5 },
  { key: "6.5to8", label: "6,5 – dưới 8", min: 6.5, max: 8 },
  { key: "gte8", label: "Từ 8 trở lên", min: 8, max: Infinity },
] as const;

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

/**
 * Tổng hợp kết quả lớp (thuần – có unit test):
 * – tỷ lệ hoàn thành = HS đã nộp ≥ 1 lượt / sĩ số;
 * – điểm TB tính trên điểm cao nhất của HS đã nộp (hệ 10);
 * – tỷ lệ đúng từng câu dựa trên lượt nộp GẦN NHẤT của mỗi HS.
 */
export function summarizeClassResults(rows: StudentAttemptRow[], questionIds: string[]) {
  const done = rows.filter((r) => r.attempts > 0);
  const bestTens = done.map((r) => toTenScale(r.bestScore ?? 0, r.bestMaxScore ?? r.maxScore));
  const latestTens = done.map((r) => toTenScale(r.latestScore ?? 0, r.maxScore));
  const avg = (xs: number[]) => (xs.length ? round2(xs.reduce((a, b) => a + b, 0) / xs.length) : null);

  const questionStats = questionIds.map((qid, i) => {
    let answered = 0;
    let correct = 0;
    for (const r of done) {
      const res = r.latestResults?.find((x) => x.questionId === qid);
      if (!res) continue;
      answered++;
      if (res.correct) correct++;
    }
    return { questionId: qid, position: i + 1, answered, correct, rate: answered ? round2(correct / answered) : null };
  });

  const bands = SCORE_BANDS.map((b) => ({ ...b, count: bestTens.filter((t) => t >= b.min && t < b.max).length }));

  return {
    students: rows.length,
    submitted: done.length,
    completionRate: rows.length ? round2(done.length / rows.length) : 0,
    avgBestTen: avg(bestTens),
    avgLatestTen: avg(latestTens),
    notSubmitted: rows.filter((r) => r.attempts === 0).map((r) => r.fullName),
    pendingGrading: rows.filter((r) => r.latestPending).length,
    questionStats,
    hardestQuestions: questionStats
      .filter((q) => q.rate !== null)
      .sort((a, b) => (a.rate ?? 1) - (b.rate ?? 1))
      .slice(0, 3),
    bands,
  };
}
