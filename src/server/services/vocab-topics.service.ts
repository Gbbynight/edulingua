import { and, asc, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities } from "../db/schema";
import { ApiError } from "../http";
import { recordActivity } from "./activity.service";
import { isRightWord, parseWriteRef, vocabSchedule, writeRef, type VocabBook, type VocabSchedule, type WriteAttempt, type WriteResult } from "@/lib/vocab-topics";
import grade6 from "../../../content/vocab/grade6.json";

const KIND = "vocab.write";
const BOOKS = [grade6] as unknown as VocabBook[];
export const VOCAB_GRADES = BOOKS.map((b) => b.grade);
export const VOCAB_WORD_COUNT = BOOKS.flatMap((b) => b.topics.flatMap((t) => t.groups.flatMap((g) => g.words))).length;

export const vocabBook = (grade: number) => BOOKS.find((b) => b.grade === grade) ?? null;
export const vocabTopic = (grade: number, slug: string) => vocabBook(grade)?.topics.find((t) => t.slug === slug) ?? null;

/** Lịch ôn từng nhóm của học sinh, khóa "slug/số nhóm". */
export async function vocabProgress(db: DB, userId: string, grade: number): Promise<Record<string, VocabSchedule>> {
  const rows = await db
    .select({ ref: learningActivities.resourceRef, date: learningActivities.activityDate })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.module, "UTILITIES"), eq(learningActivities.kind, KIND)))
    .orderBy(asc(learningActivities.createdAt));
  const attempts: Record<string, WriteAttempt[]> = {};
  for (const r of rows) {
    const p = parseWriteRef(r.ref);
    if (p?.grade === grade) (attempts[p.key] ??= []).push({ date: r.date, correct: p.correct, total: p.total });
  }
  return Object.fromEntries(Object.entries(attempts).map(([k, a]) => [k, vocabSchedule(a)!]));
}

export type VocabCheck = { correct: number; total: number; results: WriteResult[]; schedule: VocabSchedule };

/** Chấm bước Tự viết ở máy chủ, ghi kết quả thật rồi trả lịch ôn mới. */
export async function checkVocab(db: DB, userId: string, grade: number, slug: string, group: number, answers: Record<string, string>, at?: Date): Promise<VocabCheck> {
  const words = vocabTopic(grade, slug)?.groups[group - 1]?.words;
  if (!words) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy nhóm từ này.");
  if (!words.some((w) => answers[w.word]?.trim())) throw new ApiError(422, "EMPTY", "Em chưa viết từ nào. Hãy viết ít nhất một từ rồi nộp.");
  const results = words.map((w): WriteResult => ({ word: w.word, given: answers[w.word]?.trim() ?? "", correct: isRightWord(w, answers[w.word]) }));
  const correct = results.filter((r) => r.correct).length;
  await recordActivity(db, userId, "UTILITIES", KIND, { resourceRef: writeRef(grade, slug, group, correct, results.length), at });
  return { correct, total: results.length, results, schedule: (await vocabProgress(db, userId, grade))[`${slug}/${group}`] };
}
