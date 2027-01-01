import { and, asc, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities } from "../db/schema";
import { ApiError } from "../http";
import { recordActivity } from "./activity.service";
import { mark, type VocabCheck } from "./vocab-topics.service";
import { mapRef, parseMapRef, type VocabMap } from "@/lib/vocab-maps";
import { vocabSchedule, type VocabSchedule, type WriteAttempt } from "@/lib/vocab-topics";
import family from "../../../content/vocab/maps/family.json";

const KIND = "vocab.map";
/** Xếp sẵn từ dễ đến khó. */
export const VOCAB_MAPS = family as unknown as VocabMap[];
export const VOCAB_MAP_WORD_COUNT = VOCAB_MAPS.reduce((n, m) => n + m.words.length + 1, 0);
export const vocabMap = (slug: string) => VOCAB_MAPS.find((m) => m.slug === slug) ?? null;

/** Lịch ôn từng sơ đồ của học sinh, khóa là slug. */
export async function mapProgress(db: DB, userId: string): Promise<Record<string, VocabSchedule>> {
  const rows = await db
    .select({ ref: learningActivities.resourceRef, date: learningActivities.activityDate })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.module, "UTILITIES"), eq(learningActivities.kind, KIND)))
    .orderBy(asc(learningActivities.createdAt));
  const attempts: Record<string, WriteAttempt[]> = {};
  for (const r of rows) {
    const p = parseMapRef(r.ref);
    if (p) (attempts[p.slug] ??= []).push({ date: r.date, correct: p.correct, total: p.total });
  }
  return Object.fromEntries(Object.entries(attempts).map(([slug, a]) => [slug, vocabSchedule(a)!]));
}

/** Các sơ đồ đến hạn ôn, sơ đồ trễ lâu nhất đứng trước. */
export const dueMaps = (progress: Record<string, VocabSchedule>, today: string) =>
  VOCAB_MAPS.filter((m) => { const due = progress[m.slug]?.due; return due != null && due <= today; }).sort((a, b) => progress[a.slug].due!.localeCompare(progress[b.slug].due!));

/** Chấm bước Đặt vào câu ở máy chủ, ghi kết quả thật rồi trả lịch ôn mới. */
export async function checkMap(db: DB, userId: string, slug: string, answers: Record<string, string>, at?: Date): Promise<VocabCheck> {
  const map = vocabMap(slug);
  if (!map) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy sơ đồ này.");
  const r = mark(map.words, answers);
  await recordActivity(db, userId, "UTILITIES", KIND, { resourceRef: mapRef(slug, r.correct, r.total), at });
  return { ...r, schedule: (await mapProgress(db, userId))[slug] };
}
