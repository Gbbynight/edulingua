import { cache } from "react";
import { and, desc, eq, gte, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { learningActivities, type LearningModule } from "../db/schema";
import { localDate } from "@/lib/learning";

export async function recordActivity(
  db: DB,
  userId: string,
  module: LearningModule,
  kind: string,
  opts: { resourceRef?: string; durationSeconds?: number; at?: Date } = {},
) {
  await db.insert(learningActivities).values({
    userId,
    module,
    kind,
    resourceRef: opts.resourceRef ?? null,
    durationSeconds: Math.max(0, Math.round(opts.durationSeconds ?? 0)),
    activityDate: localDate(opts.at),
  });
}

/**
 * Các ngày có hoạt động trong 400 ngày gần nhất (để tính chuỗi ngày học).
 * Dùng React cache: layout và trang trong cùng một lượt tải chỉ truy vấn một lần.
 */
export const activityDays = cache(async (db: DB, userId: string): Promise<string[]> => {
  const since = localDate(new Date(Date.now() - 400 * 86_400_000));
  const rows = await db
    .selectDistinct({ d: learningActivities.activityDate })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), gte(learningActivities.activityDate, since)))
    .orderBy(desc(learningActivities.activityDate));
  return rows.map((r) => r.d);
});

export async function moduleActivityCounts(db: DB, userId: string) {
  const rows = await db
    .select({ module: learningActivities.module, n: sql<number>`count(*)::int`, secs: sql<number>`coalesce(sum(${learningActivities.durationSeconds}),0)::int` })
    .from(learningActivities)
    .where(eq(learningActivities.userId, userId))
    .groupBy(learningActivities.module);
  return Object.fromEntries(rows.map((r) => [r.module, { count: r.n, seconds: r.secs }])) as Partial<
    Record<LearningModule, { count: number; seconds: number }>
  >;
}

export async function todaySeconds(db: DB, userId: string) {
  const [row] = await db
    .select({ secs: sql<number>`coalesce(sum(${learningActivities.durationSeconds}),0)::int`, n: sql<number>`count(*)::int` })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.activityDate, localDate())));
  return { seconds: row?.secs ?? 0, count: row?.n ?? 0 };
}

export async function todayKinds(db: DB, userId: string): Promise<string[]> {
  const rows = await db
    .selectDistinct({ kind: learningActivities.kind })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.activityDate, localDate())));
  return rows.map((r) => r.kind);
}

export async function resourceActivityCounts(db: DB, userId: string, module: LearningModule) {
  const rows = await db
    .select({ ref: learningActivities.resourceRef, n: sql<number>`count(*)::int` })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.module, module)))
    .groupBy(learningActivities.resourceRef);
  return Object.fromEntries(rows.filter((r) => r.ref).map((r) => [r.ref as string, r.n])) as Record<string, number>;
}
