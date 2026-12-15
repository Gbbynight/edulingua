import { eq, or, sql } from "drizzle-orm";
import type { z } from "zod";
import type { DB } from "../db/client";
import { users } from "../db/schema";
import { hashPassword, verifyPassword, getDummyHash } from "../auth/password";
import { createSession } from "../auth/session";
import { ApiError } from "../http";
import { audit, countRecent } from "./audit";
import { joinClassByCode } from "./class.service";
import type { registerStudentSchema } from "@/lib/validation";

export const LOGIN_MAX_FAILURES = 5;
export const LOGIN_WINDOW_MS = 15 * 60_000;

export async function registerStudent(
  db: DB,
  input: z.infer<typeof registerStudentSchema>,
  meta: { ip?: string | null; userAgent?: string | null; ttlHours: number },
) {
  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(sql`lower(${users.email}) = ${input.email.toLowerCase()}`)
    .limit(1);
  if (existing.length) {
    throw new ApiError(409, "EMAIL_TAKEN", "Email này đã được đăng ký.", { email: "Email này đã được đăng ký" });
  }
  const passwordHash = await hashPassword(input.password);
  const [user] = await db
    .insert(users)
    .values({
      email: input.email,
      passwordHash,
      fullName: input.fullName,
      role: "STUDENT",
      grade: input.grade,
      level: input.level ?? null,
      guardianEmail: input.guardianEmail ?? null,
      consentAcceptedAt: new Date(),
    })
    .returning({ id: users.id, role: users.role });

  await audit(db, { actorId: user.id, action: "auth.register", subject: user.id, ip: meta.ip });

  let joinedClass: string | null = null;
  if (input.classCode) {
    try {
      const joined = await joinClassByCode(db, user.id, input.classCode);
      joinedClass = joined.className;
    } catch {
      // Mã lớp sai không chặn việc tạo tài khoản; học sinh có thể nhập lại sau.
      joinedClass = null;
    }
  }
  const session = await createSession(db, user.id, meta.ttlHours, meta.userAgent);
  return { userId: user.id, role: user.role, session, joinedClass, classCodeRejected: Boolean(input.classCode) && !joinedClass };
}

export async function login(
  db: DB,
  identifier: string,
  password: string,
  meta: { ip?: string | null; userAgent?: string | null; ttlHours: number },
) {
  const key = identifier.trim().toLowerCase();
  const failures = await countRecent(db, "auth.login_failed", key, LOGIN_WINDOW_MS);
  if (failures >= LOGIN_MAX_FAILURES) {
    throw new ApiError(429, "TOO_MANY_ATTEMPTS", "Bạn đã nhập sai quá nhiều lần. Vui lòng thử lại sau 15 phút.");
  }

  const [user] = await db
    .select()
    .from(users)
    .where(or(sql`lower(${users.email}) = ${key}`, sql`lower(${users.username}) = ${key}`))
    .limit(1);

  const ok = user ? await verifyPassword(user.passwordHash, password) : (await verifyPassword(await getDummyHash(), password), false);

  if (!user || !ok) {
    await audit(db, { action: "auth.login_failed", subject: key, ip: meta.ip });
    throw new ApiError(401, "INVALID_CREDENTIALS", "Email/tên đăng nhập hoặc mật khẩu không đúng.");
  }
  if (user.status !== "ACTIVE") {
    await audit(db, { actorId: user.id, action: "auth.login_locked", subject: key, ip: meta.ip });
    throw new ApiError(403, "ACCOUNT_LOCKED", "Tài khoản đang bị khóa. Vui lòng liên hệ giáo viên hoặc quản trị viên.");
  }

  const session = await createSession(db, user.id, meta.ttlHours, meta.userAgent);
  await db.update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, user.id));
  await audit(db, { actorId: user.id, action: "auth.login", subject: user.id, ip: meta.ip });
  return { userId: user.id, role: user.role, fullName: user.fullName, session };
}
