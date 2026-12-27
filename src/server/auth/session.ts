import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt, lt } from "drizzle-orm";
import type { DB } from "../db/client";
import { sessions, users, type User } from "../db/schema";

export const SESSION_COOKIE = "el_session";

export function generateSessionToken(): string {
  return randomBytes(32).toString("base64url");
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export type SessionUser = Pick<User, "id" | "email" | "fullName" | "role" | "status" | "grade" | "level">;

export async function createSession(db: DB, userId: string, ttlHours: number, userAgent?: string | null) {
  const token = generateSessionToken();
  const expiresAt = new Date(Date.now() + ttlHours * 3_600_000);
  await db.insert(sessions).values({
    id: hashToken(token),
    userId,
    expiresAt,
    userAgent: userAgent?.slice(0, 300) ?? null,
  });
  return { token, expiresAt };
}

/** Trả về người dùng nếu phiên hợp lệ, tài khoản còn hoạt động. */
export async function validateSessionToken(db: DB, token: string | undefined | null): Promise<SessionUser | null> {
  if (!token || token.length < 20 || token.length > 100) return null;
  const rows = await db
    .select({
      id: users.id,
      email: users.email,
      fullName: users.fullName,
      role: users.role,
      status: users.status,
      grade: users.grade,
      level: users.level,
    })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.id, hashToken(token)), gt(sessions.expiresAt, new Date())))
    .limit(1);
  const user = rows[0];
  if (!user || user.status !== "ACTIVE") return null;
  return user;
}

export async function deleteSession(db: DB, token: string) {
  await db.delete(sessions).where(eq(sessions.id, hashToken(token)));
}

export async function deleteUserSessions(db: DB, userId: string) {
  await db.delete(sessions).where(eq(sessions.userId, userId));
}

export async function purgeExpiredSessions(db: DB) {
  await db.delete(sessions).where(lt(sessions.expiresAt, new Date()));
}

/**
 * Cookie phiên có cờ Secure khi COOKIE_SECURE=true HOẶC khi yêu cầu đến qua HTTPS (Vercel đặt x-forwarded-proto).
 * Như vậy dù quên đặt biến môi trường trên máy chủ thật, cookie vẫn chỉ đi qua HTTPS.
 * Chạy thử trên http://localhost (E2E) vẫn hoạt động vì yêu cầu không phải HTTPS.
 */
export function isSecureRequest(req: { headers: { get(name: string): string | null }; nextUrl?: { protocol: string } }): boolean {
  if (process.env.COOKIE_SECURE === "true") return true;
  const proto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  return proto === "https" || req.nextUrl?.protocol === "https:";
}

export function sessionCookieOptions(expiresAt: Date, secure: boolean) {
  return {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    expires: expiresAt,
  };
}
