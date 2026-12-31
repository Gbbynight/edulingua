import { and, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities } from "../db/schema";
import { ApiError } from "../http";
import { recordActivity } from "./activity.service";
import { bestScores, gradeQuestion, scoreRef, testVerdict, type GrammarBook, type GrammarPart, type GrammarQuestion, type LevelBest, type QuestionResult, type TestVerdict } from "@/lib/grammar";
import grade6 from "../../../content/grammar/grade6.json";
import grade7 from "../../../content/grammar/grade7.json";
import grade8 from "../../../content/grammar/grade8.json";
import grade9 from "../../../content/grammar/grade9.json";

const KIND = "grammar.check";
const BOOKS = [grade6, grade7, grade8, grade9] as unknown as GrammarBook[];
export const GRAMMAR_GRADES = BOOKS.map((b) => b.grade);
export const GRAMMAR_TOPIC_COUNT = BOOKS.reduce((n, b) => n + b.topics.length, 0);

export const grammarBook = (grade: number) => BOOKS.find((b) => b.grade === grade) ?? null;

/** Chuyên đề kèm số thứ tự trong khối, chuyên đề liền trước và liền sau. */
export function grammarTopic(grade: number, slug: string) {
  const book = grammarBook(grade);
  const i = book?.topics.findIndex((t) => t.slug === slug) ?? -1;
  if (!book || i < 0) return null;
  return { topic: book.topics[i], position: i + 1, prev: book.topics[i - 1] ?? null, next: book.topics[i + 1] ?? null };
}

/** Bài ôn tập cuối chặng. */
export function grammarReview(grade: number, slug: string) {
  const book = grammarBook(grade);
  const i = book?.stages.findIndex((s) => s.review.slug === slug) ?? -1;
  if (!book || i < 0) return null;
  const next = book.stages[i + 1];
  return { stage: book.stages[i], number: i + 1, questions: book.stages[i].review.questions, next: next ? book.topics.find((t) => t.slug === next.topics[0])! : null };
}

/** Kết quả tốt nhất của học sinh, theo "g6/slug". */
export async function grammarProgress(db: DB, userId: string, grade: number): Promise<Record<string, LevelBest>> {
  const rows = await db
    .selectDistinct({ ref: learningActivities.resourceRef })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.module, "UTILITIES"), eq(learningActivities.kind, KIND)));
  const prefix = `g${grade}-`;
  const all = bestScores(rows.map((r) => r.ref));
  return Object.fromEntries(Object.entries(all).filter(([k]) => k.startsWith(prefix)).map(([k, v]) => [k.slice(prefix.length), v]));
}

export type GrammarCheck = { correct: number; total: number; results: QuestionResult[]; verdict?: TestVerdict };

/** Chấm một mức hoặc bài kiểm tra của chuyên đề, hoặc bài ôn tập cuối chặng ở máy chủ rồi ghi kết quả thật vào nhật ký học tập. */
export async function checkGrammar(db: DB, userId: string, grade: number, slug: string, level: GrammarPart, answers: Record<string, string>): Promise<GrammarCheck> {
  const all: GrammarQuestion[] | undefined = level === "review" ? grammarReview(grade, slug)?.questions : grammarTopic(grade, slug)?.topic.questions;
  if (!all) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy chuyên đề ngữ pháp.");
  const questions = all.filter((q) => q.level === level);
  if (questions.length === 0) throw new ApiError(404, "NOT_FOUND", "Chuyên đề này không có phần bài tập đó.");
  if (!questions.some((q) => answers[q.id]?.trim())) throw new ApiError(422, "EMPTY", "Em chưa làm câu nào. Hãy trả lời ít nhất một câu rồi nộp.");
  const results = questions.map((q): QuestionResult => {
    const r = gradeQuestion(q, answers[q.id]);
    const source = q.topic ? grammarTopic(grade, q.topic)?.topic : undefined;
    return source ? { ...r, review: { slug: source.slug, title: source.titleVi } } : r;
  });
  const correct = results.filter((r) => r.correct).length;
  await recordActivity(db, userId, "UTILITIES", KIND, { resourceRef: scoreRef(`g${grade}-${slug}`, level, correct, results.length) });
  return { correct, total: results.length, results, ...(level === "test" ? { verdict: testVerdict(questions.map((q, i) => ({ of: q.of, correct: results[i].correct }))) } : {}) };
}
