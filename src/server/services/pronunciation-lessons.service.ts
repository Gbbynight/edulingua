import { and, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities } from "../db/schema";
import { ApiError } from "../http";
import { recordActivity } from "./activity.service";
import { bestLessonScores, gradeLesson, lessonRef, type LessonQuestionResult, type LessonScore, type PronunciationStage } from "@/lib/pronunciation-lessons";
import data from "../../../content/pronunciation/lessons.json";

const KIND = "pronunciation.lesson";
export const PRONUNCIATION_STAGES = data as unknown as PronunciationStage[];
const LESSONS = PRONUNCIATION_STAGES.flatMap((s) => s.lessons);
export const PRONUNCIATION_LESSON_COUNT = LESSONS.length;

/** Bài học kèm số thứ tự và bài kế tiếp. */
export function pronunciationLesson(slug: string) {
  const i = LESSONS.findIndex((l) => l.slug === slug);
  return i < 0 ? null : { lesson: LESSONS[i], position: i + 1, next: LESSONS[i + 1] ?? null };
}

/** Kết quả tốt nhất từng bài của học sinh. */
export async function pronunciationProgress(db: DB, userId: string): Promise<Record<string, LessonScore>> {
  const rows = await db
    .selectDistinct({ ref: learningActivities.resourceRef })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.module, "UTILITIES"), eq(learningActivities.kind, KIND)));
  return bestLessonScores(rows.map((r) => r.ref));
}

export type LessonCheck = LessonScore & { results: LessonQuestionResult[] };

/** Chấm bài tập cuối bài ở máy chủ rồi ghi kết quả thật vào nhật ký học tập. */
export async function checkPronunciation(db: DB, userId: string, slug: string, answers: Record<string, number>): Promise<LessonCheck> {
  const found = pronunciationLesson(slug);
  if (!found) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài phát âm này.");
  const results = gradeLesson(found.lesson, answers);
  if (results.every((r) => r.given === null)) throw new ApiError(422, "EMPTY", "Em chưa làm câu nào. Hãy trả lời ít nhất một câu rồi nộp.");
  const score = { correct: results.filter((r) => r.correct).length, total: results.length };
  await recordActivity(db, userId, "UTILITIES", KIND, { resourceRef: lessonRef(slug, score) });
  return { ...score, results };
}
