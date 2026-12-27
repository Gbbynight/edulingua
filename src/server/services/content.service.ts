import { asc, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { examSets, speakingTopicLevels, speakingTopics, stories } from "../db/schema";

const VISIBLE = ["PUBLISHED", "IN_REVIEW", "DRAFT"] as const;

export async function listSpeakingTopics(db: DB) {
  const topics = await db
    .select()
    .from(speakingTopics)
    .where(inArray(speakingTopics.status, [...VISIBLE]))
    .orderBy(asc(speakingTopics.sortOrder));
  const levels = await db.select().from(speakingTopicLevels);
  return topics.map((t) => ({
    ...t,
    levels: levels
      .filter((l) => l.topicId === t.id)
      .sort((a, b) => a.band.localeCompare(b.band)),
  }));
}

export async function getSpeakingTopic(db: DB, slug: string) {
  const [topic] = await db.select().from(speakingTopics).where(eq(speakingTopics.slug, slug)).limit(1);
  if (!topic) return null;
  const levels = await db
    .select()
    .from(speakingTopicLevels)
    .where(eq(speakingTopicLevels.topicId, topic.id))
    .orderBy(asc(speakingTopicLevels.band));
  return { ...topic, levels };
}

/**
 * v0.12.1: số truyện theo trạng thái (trang chủ, trang Luyện, Thư viện chỉ cần con số) – không tải nội dung truyện,
 * bản dịch, mốc thời gian karaoke của mọi truyện như listStories.
 */
export async function storyStatusCounts(db: DB): Promise<Record<string, number>> {
  const rows = await db.select({ status: stories.status, n: sql<number>`count(*)::int` }).from(stories).groupBy(stories.status);
  return Object.fromEntries(rows.map((r) => [r.status, r.n]));
}

export async function listStories(db: DB) {
  return db.select().from(stories).orderBy(asc(stories.readingLevel), asc(stories.title));
}

export async function listExamSets(db: DB, filter: { grade?: number } = {}) {
  const q = db.select().from(examSets);
  const rows = filter.grade ? await q.where(eq(examSets.grade, filter.grade)).orderBy(asc(examSets.code)) : await q.orderBy(asc(examSets.code));
  return rows;
}

export const CONTENT_STATUS_VI: Record<string, string> = {
  DRAFT: "Đang biên soạn",
  IN_REVIEW: "Chờ rà soát chuyên môn",
  PUBLISHED: "Đã xuất bản",
  ARCHIVED: "Lưu trữ",
};
