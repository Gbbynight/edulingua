/** Huy hiệu của học sinh: quy tắc ở lib/badges.ts, số liệu thật từ nhật ký học tập và trang Hành trình. */
import { cache } from "react";
import { and, desc, eq, notInArray, notLike, like } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities } from "../db/schema";
import { buildBadges, longestStreak, type Badge } from "@/lib/badges";
import type { Journey } from "@/lib/journey";
import { computeStreak, localDate } from "@/lib/learning";
import { recordActivity } from "./activity.service";
import type { getJourneyData } from "./journey.service";

/** Mốc "đã nhận huy hiệu", mỗi huy hiệu một dòng: về sau số liệu có đổi (làm sai thêm, thầy cô đổi loại bài học) thì huy hiệu vẫn còn. */
const EARNED = "badge.";
/** Chỉ mở xem hoặc tra từ, chưa làm bài: không tính là ngày học để nhận huy hiệu. */
const VIEW_ONLY = ["speaking.topic_view", "dictionary.lookup", "story.start"];

/** Mọi ngày em có làm bài thật, mới nhất trước (không giới hạn 400 ngày như chuỗi ngày ở đầu trang). */
export const studyDays = cache(async (db: DB, userId: string): Promise<string[]> => {
  const rows = await db
    .selectDistinct({ d: learningActivities.activityDate })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), notInArray(learningActivities.kind, VIEW_ONLY), notLike(learningActivities.kind, `${EARNED}%`)))
    .orderBy(desc(learningActivities.activityDate));
  return rows.map((r) => r.d);
});

export async function getBadges(db: DB, userId: string, d: Awaited<ReturnType<typeof getJourneyData>>, journey: Journey): Promise<Badge[]> {
  const [days, kept] = await Promise.all([
    studyDays(db, userId),
    db.selectDistinct({ kind: learningActivities.kind }).from(learningActivities).where(and(eq(learningActivities.userId, userId), like(learningActivities.kind, `${EARNED}%`))),
  ]);
  const before = new Set(kept.map((k) => k.kind.slice(EARNED.length)));
  const badges = buildBadges({
    examsSubmitted: d.examsSubmitted,
    streakDays: computeStreak(days, localDate()),
    longestStreak: longestStreak(days),
    studyDays: days.length,
    reviewed: d.reviewed,
    skillsPractised: d.practised.length,
    stagesDone: journey.doneCount,
    kept: [...before],
  });
  // Ghi vào ngày học gần nhất chứ không phải hôm nay: chỉ mở trang xem thì không được tính là một ngày học
  const fresh = days.length ? badges.filter((b) => b.earned && !before.has(b.id)) : [];
  for (const b of fresh) await recordActivity(db, userId, "HSG", EARNED + b.id, { at: new Date(`${days[0]}T12:00:00+07:00`) });
  return badges;
}
