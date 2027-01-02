/** Huy hiệu của học sinh: quy tắc ở lib/badges.ts, số liệu thật từ nhật ký học tập và trang Hành trình. */
import { and, desc, eq } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities } from "../db/schema";
import { buildBadges, longestStreak } from "@/lib/badges";
import type { Journey } from "@/lib/journey";
import { recordActivity } from "./activity.service";
import type { getJourneyData } from "./journey.service";

/** Mốc "đã lên đỉnh", ghi một lần: chặng 2 có thể mở lại khi em làm sai thêm, còn huy hiệu đã nhận thì giữ nguyên. */
export const SUMMIT_KIND = "journey.summit";

export async function getBadges(db: DB, userId: string, d: Awaited<ReturnType<typeof getJourneyData>>, journey: Journey) {
  const [dayRows, summit] = await Promise.all([
    // Mọi ngày từng học (không giới hạn 400 ngày như chuỗi ngày), để huy hiệu cũ không mất
    db.selectDistinct({ d: learningActivities.activityDate }).from(learningActivities).where(eq(learningActivities.userId, userId)).orderBy(desc(learningActivities.activityDate)),
    db.select({ id: learningActivities.id }).from(learningActivities).where(and(eq(learningActivities.userId, userId), eq(learningActivities.kind, SUMMIT_KIND))).limit(1),
  ]);
  const days = dayRows.map((r) => r.d);
  // Ghi vào ngày học gần nhất chứ không phải hôm nay: chỉ mở trang xem thì không được tính là một ngày học
  if (journey.doneCount === 4 && !summit.length && days.length) await recordActivity(db, userId, "HSG", SUMMIT_KIND, { at: new Date(`${days[0]}T12:00:00+07:00`) });
  return buildBadges({
    examsSubmitted: d.examsSubmitted,
    streakDays: d.streakDays,
    longestStreak: longestStreak(days),
    studyDays: days.length,
    reviewed: d.reviewed,
    skillsPractised: d.practised.length,
    stagesDone: journey.doneCount,
    reachedSummit: summit.length > 0,
  });
}
