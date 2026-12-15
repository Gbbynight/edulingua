import { and, count, desc, eq, ilike, or, sql } from "drizzle-orm";
import type { z } from "zod";
import type { DB } from "../db/client";
import { auditLogs, users } from "../db/schema";
import { hashPassword } from "../auth/password";
import { deleteUserSessions } from "../auth/session";
import { ApiError } from "../http";
import { audit } from "./audit";
import type { adminCreateUserSchema, adminUpdateUserSchema } from "@/lib/validation";
import type { Role } from "@/lib/rbac";

export async function listUsers(db: DB, opts: { role?: Role; q?: string; limit?: number; offset?: number } = {}) {
  const conds = [];
  if (opts.role) conds.push(eq(users.role, opts.role));
  if (opts.q) conds.push(or(ilike(users.email, `%${opts.q}%`), ilike(users.fullName, `%${opts.q}%`)));
  const where = conds.length ? and(...conds) : undefined;
  const rows = await db
    .select({
      id: users.id,
      email: users.email,
      fullName: users.fullName,
      role: users.role,
      status: users.status,
      grade: users.grade,
      level: users.level,
      lastLoginAt: users.lastLoginAt,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(where)
    .orderBy(users.role, users.fullName)
    .limit(opts.limit ?? 50)
    .offset(opts.offset ?? 0);
  const [total] = await db.select({ n: count() }).from(users).where(where);
  return { rows, total: Number(total?.n ?? 0) };
}

export async function roleCounts(db: DB) {
  const rows = await db.select({ role: users.role, n: sql<number>`count(*)::int` }).from(users).groupBy(users.role);
  return Object.fromEntries(rows.map((r) => [r.role, r.n])) as Partial<Record<Role, number>>;
}

export async function adminCreateUser(db: DB, actorId: string, input: z.infer<typeof adminCreateUserSchema>) {
  const exists = await db.select({ id: users.id }).from(users).where(sql`lower(${users.email}) = ${input.email}`).limit(1);
  if (exists.length) throw new ApiError(409, "EMAIL_TAKEN", "Email đã tồn tại.", { email: "Email đã tồn tại" });
  const [row] = await db
    .insert(users)
    .values({
      email: input.email,
      fullName: input.fullName,
      passwordHash: await hashPassword(input.password),
      role: input.role,
      grade: input.role === "STUDENT" ? (input.grade ?? null) : null,
      // Tài khoản do nhà trường cấp: việc đồng ý xử lý dữ liệu do nhà trường thu thập (ghi nhận ở meta audit)
      consentAcceptedAt: null,
    })
    .returning({ id: users.id, email: users.email, role: users.role });
  await audit(db, { actorId, action: "admin.user_create", subject: row.id, meta: { role: row.role } });
  return row;
}

async function activeAdminCount(db: DB) {
  const [r] = await db.select({ n: count() }).from(users).where(and(eq(users.role, "ADMIN"), eq(users.status, "ACTIVE")));
  return Number(r?.n ?? 0);
}

export async function adminUpdateUser(db: DB, actorId: string, userId: string, input: z.infer<typeof adminUpdateUserSchema>) {
  if (!/^[0-9a-f-]{36}$/i.test(userId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy tài khoản.");
  const [target] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  if (!target) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy tài khoản.");
  if (userId === actorId && (input.status === "LOCKED" || (input.role && input.role !== "ADMIN"))) {
    throw new ApiError(409, "SELF_LOCKOUT", "Không thể tự khóa hoặc tự hạ quyền tài khoản quản trị đang dùng.");
  }
  const losingAdmin = target.role === "ADMIN" && target.status === "ACTIVE" && ((input.role && input.role !== "ADMIN") || input.status === "LOCKED");
  if (losingAdmin && (await activeAdminCount(db)) <= 1) {
    throw new ApiError(409, "LAST_ADMIN", "Hệ thống cần ít nhất 1 quản trị viên đang hoạt động.");
  }
  const [row] = await db
    .update(users)
    .set({ ...input, updatedAt: new Date() })
    .where(eq(users.id, userId))
    .returning({ id: users.id, role: users.role, status: users.status });
  // Đổi vai trò hoặc khóa tài khoản: thu hồi mọi phiên đăng nhập hiện có
  if ((input.role && input.role !== target.role) || input.status === "LOCKED") await deleteUserSessions(db, userId);
  await audit(db, { actorId, action: "admin.user_update", subject: userId, meta: { from: { role: target.role, status: target.status }, to: input } });
  return row;
}

export async function listAuditLogs(db: DB, limit = 100) {
  return db
    .select({
      id: auditLogs.id,
      action: auditLogs.action,
      subject: auditLogs.subject,
      meta: auditLogs.meta,
      createdAt: auditLogs.createdAt,
      actorName: users.fullName,
      actorEmail: users.email,
    })
    .from(auditLogs)
    .leftJoin(users, eq(users.id, auditLogs.actorId))
    .orderBy(desc(auditLogs.createdAt))
    .limit(limit);
}
