import { and, count, eq, gt } from "drizzle-orm";
import type { DB } from "../db/client";
import { auditLogs } from "../db/schema";

export async function audit(
  db: DB,
  entry: { actorId?: string | null; action: string; subject?: string | null; meta?: Record<string, unknown>; ip?: string | null },
) {
  await db.insert(auditLogs).values({
    actorId: entry.actorId ?? null,
    action: entry.action,
    subject: entry.subject?.slice(0, 254) ?? null,
    meta: entry.meta ?? null,
    ip: entry.ip?.slice(0, 64) ?? null,
  });
}

export async function countRecent(db: DB, action: string, subject: string, sinceMs: number): Promise<number> {
  const [row] = await db
    .select({ n: count() })
    .from(auditLogs)
    .where(and(eq(auditLogs.action, action), eq(auditLogs.subject, subject), gt(auditLogs.createdAt, new Date(Date.now() - sinceMs))));
  return Number(row?.n ?? 0);
}

/** Đếm sự kiện gần đây theo địa chỉ IP (giới hạn tần suất đăng ký/đăng nhập theo IP). IP rỗng → 0. */
export async function countRecentByIp(db: DB, action: string, ip: string | null | undefined, sinceMs: number): Promise<number> {
  if (!ip) return 0;
  const [row] = await db
    .select({ n: count() })
    .from(auditLogs)
    .where(and(eq(auditLogs.action, action), eq(auditLogs.ip, ip), gt(auditLogs.createdAt, new Date(Date.now() - sinceMs))));
  return Number(row?.n ?? 0);
}
