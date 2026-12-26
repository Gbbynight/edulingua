import { eq, or, sql } from "drizzle-orm";
import type { z } from "zod";
import type { DB } from "../db/client";
import { users } from "../db/schema";
import { hashPassword, verifyPassword, getDummyHash } from "../auth/password";
import { createSession } from "../auth/session";
import { ApiError } from "../http";
import { audit, countRecent, countRecentByIp } from "./audit";
import { joinClassByCode } from "./class.service";
import type { registerStudentSchema } from "@/lib/validation";

export const LOGIN_MAX_FAILURES = 5;
export const LOGIN_WINDOW_MS = 15 * 60_000;
/**
 * Giới hạn theo IP. Cả lớp học ở phòng máy thường dùng chung 1 IP, nên ngưỡng đủ rộng cho một lớp
 * (khoảng 45 em) nhưng chặn được việc tạo tài khoản hàng loạt hoặc dò mật khẩu nhiều tài khoản.
 */
export const REGISTER_MAX_PER_IP = 300;
export const REGISTER_IP_WINDOW_MS = 60 * 60_000;
/**
 * Đăng nhập sai nhiều từ một IP: KHÔNG khóa cả IP (cả trường dùng chung IP sẽ bị khóa oan, một em cũng có thể cố tình gây ra),
 * mà làm chậm mỗi lần thử thêm IP_SLOWDOWN_MS để việc dò mật khẩu hàng loạt mất rất nhiều thời gian.
 * Khóa 15 phút vẫn áp dụng cho từng tài khoản sau LOGIN_MAX_FAILURES lần sai.
 * Lưu ý: IP lấy từ x-forwarded-for do Vercel đặt; tự chạy máy chủ riêng thì cần proxy ghi đè header này.
 */
export const LOGIN_SLOWDOWN_AFTER_IP_FAILURES = 100;
export const IP_SLOWDOWN_MS = Number(process.env.LOGIN_IP_SLOWDOWN_MS ?? 2000);

export async function registerStudent(
  db: DB,
  input: z.infer<typeof registerStudentSchema>,
  meta: { ip?: string | null; userAgent?: string | null; ttlHours: number },
) {
  if ((await countRecentByIp(db, "auth.register", meta.ip, REGISTER_IP_WINDOW_MS)) >= REGISTER_MAX_PER_IP) {
    throw new ApiError(429, "TOO_MANY_REGISTRATIONS", "Có quá nhiều tài khoản được tạo từ mạng này. Vui lòng thử lại sau 1 giờ hoặc nhờ quản trị viên nhà trường tạo tài khoản.");
  }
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
  if ((await countRecentByIp(db, "auth.login_failed", meta.ip, LOGIN_WINDOW_MS)) >= LOGIN_SLOWDOWN_AFTER_IP_FAILURES && IP_SLOWDOWN_MS > 0) {
    await new Promise((r) => setTimeout(r, IP_SLOWDOWN_MS));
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
