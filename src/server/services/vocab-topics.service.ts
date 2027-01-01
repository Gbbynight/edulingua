import { and, asc, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities } from "../db/schema";
import { ApiError } from "../http";
import { recordActivity } from "./activity.service";
import { isRightWord, parseTestRef, parseWriteRef, pickTest, testRef, vocabSchedule, writeRef, type VocabBook, type VocabSchedule, type VocabWord, type WriteAttempt, type WriteResult } from "@/lib/vocab-topics";
import grade6 from "../../../content/vocab/grade6.json";
import grade7 from "../../../content/vocab/grade7.json";
import grade8 from "../../../content/vocab/grade8.json";
import grade9 from "../../../content/vocab/grade9.json";

const KIND = "vocab.write";
const TEST_KIND = "vocab.test";
const BOOKS = [grade6, grade7, grade8, grade9] as unknown as VocabBook[];
export const VOCAB_GRADES = BOOKS.map((b) => b.grade);
export const VOCAB_WORD_COUNT = BOOKS.flatMap((b) => b.topics.flatMap((t) => t.groups.flatMap((g) => g.words))).length;

export const vocabBook = (grade: number) => BOOKS.find((b) => b.grade === grade) ?? null;
export const vocabTopic = (grade: number, slug: string) => vocabBook(grade)?.topics.find((t) => t.slug === slug) ?? null;

type Progress = Record<string, VocabSchedule>;
/** Lịch ôn từng nhóm của học sinh theo khối, khóa "slug/số nhóm". */
export async function vocabProgressAll(db: DB, userId: string): Promise<Record<number, Progress>> {
  const rows = await db
    .select({ ref: learningActivities.resourceRef, date: learningActivities.activityDate })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.module, "UTILITIES"), eq(learningActivities.kind, KIND)))
    .orderBy(asc(learningActivities.createdAt));
  const attempts: Record<number, Record<string, WriteAttempt[]>> = {};
  for (const r of rows) {
    const p = parseWriteRef(r.ref);
    if (p) ((attempts[p.grade] ??= {})[p.key] ??= []).push({ date: r.date, correct: p.correct, total: p.total });
  }
  return Object.fromEntries(Object.entries(attempts).map(([g, byKey]) => [g, Object.fromEntries(Object.entries(byKey).map(([k, a]) => [k, vocabSchedule(a)!]))]));
}
export const vocabProgress = async (db: DB, userId: string, grade: number): Promise<Progress> => (await vocabProgressAll(db, userId))[grade] ?? {};

type Score = { correct: number; total: number };
/** Điểm kiểm tra cao nhất của từng chủ đề. */
export async function vocabTests(db: DB, userId: string, grade: number): Promise<Record<string, Score>> {
  const rows = await db
    .selectDistinct({ ref: learningActivities.resourceRef })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.module, "UTILITIES"), eq(learningActivities.kind, TEST_KIND)));
  const best: Record<string, Score> = {};
  for (const r of rows) {
    const p = parseTestRef(r.ref);
    if (p?.grade === grade && (!best[p.slug] || p.correct / p.total > best[p.slug].correct / best[p.slug].total)) best[p.slug] = { correct: p.correct, total: p.total };
  }
  return best;
}

export function mark(words: VocabWord[], answers: Record<string, string>) {
  if (!words.some((w) => answers[w.word]?.trim())) throw new ApiError(422, "EMPTY", "Em chưa viết từ nào. Hãy viết ít nhất một từ rồi nộp.");
  const results = words.map((w): WriteResult => ({ word: w.word, given: answers[w.word]?.trim() ?? "", correct: isRightWord(w, answers[w.word]) }));
  return { correct: results.filter((r) => r.correct).length, total: results.length, results };
}

export type VocabCheck = Score & { results: WriteResult[]; schedule: VocabSchedule };
export type VocabTestCheck = Score & { results: WriteResult[]; best: Score };

/** Chấm bước Tự viết ở máy chủ, ghi kết quả thật rồi trả lịch ôn mới. */
export async function checkVocab(db: DB, userId: string, grade: number, slug: string, group: number, answers: Record<string, string>, at?: Date): Promise<VocabCheck> {
  const words = vocabTopic(grade, slug)?.groups[group - 1]?.words;
  if (!words) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy nhóm từ này.");
  const r = mark(words, answers);
  await recordActivity(db, userId, "UTILITIES", KIND, { resourceRef: writeRef(grade, slug, group, r.correct, r.total), at });
  return { ...r, schedule: (await vocabProgress(db, userId, grade))[`${slug}/${group}`] };
}

/** Chấm bài kiểm tra cuối chủ đề: dựng lại đề theo `seed`, câu bỏ trống tính sai. */
export async function checkVocabTest(db: DB, userId: string, grade: number, slug: string, seed: number, answers: Record<string, string>): Promise<VocabTestCheck> {
  const topic = vocabTopic(grade, slug);
  if (!topic) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy chủ đề này.");
  const r = mark(pickTest(topic, seed).map((q) => q.word), answers);
  await recordActivity(db, userId, "UTILITIES", TEST_KIND, { resourceRef: testRef(grade, slug, r.correct, r.total) });
  return { ...r, best: (await vocabTests(db, userId, grade))[slug] };
}
