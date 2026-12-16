import { eq, sql } from "drizzle-orm";
import type { DB } from "./client";
import { assignments, classes, classMembers, users } from "./schema";
import { hashPassword } from "../auth/password";
import { currentSchoolYear } from "../../lib/learning";
import { updateContent, type ContentReport } from "./update-content";

export const DEFAULT_DEMO_PASSWORD = "EduLingua@2026";

/** Tài khoản thử nghiệm – dữ liệu giả lập, KHÔNG phải học sinh thật. */
export const DEMO_ACCOUNTS = [
  { email: "admin@edulingua.local", fullName: "Quản trị Hệ thống", role: "ADMIN" as const },
  { email: "gv.lananh@edulingua.local", fullName: "Nguyễn Lan Anh", role: "TEACHER" as const },
  { email: "gv.quanghuy@edulingua.local", fullName: "Trần Quang Huy", role: "TEACHER" as const },
  { email: "hs.minhanh@edulingua.local", fullName: "Lê Minh Anh", role: "STUDENT" as const, grade: 8, level: "B1" as const },
  { email: "hs.baokhang@edulingua.local", fullName: "Phạm Bảo Khang", role: "STUDENT" as const, grade: 6, level: "A1" as const },
];

export const DEMO_CLASS_CODE = "HSG8A1EL";

/**
 * Tài khoản & lớp mẫu cho môi trường dev/test.
 * CHỈ THÊM khi chưa có – tài khoản/lớp đã tồn tại được giữ nguyên hoàn toàn
 * (mật khẩu, vai trò, trạng thái, họ tên, đồng ý điều khoản, giáo viên phụ trách, lưu trữ lớp…).
 */
export async function seedDemoAccounts(db: DB, opts: { log?: (...a: unknown[]) => void } = {}) {
  const log = opts.log ?? (() => {});
  if (process.env.NODE_ENV === "production" && !process.env.SEED_DEMO_PASSWORD) {
    throw new Error("Production: không tạo tài khoản thử nghiệm. Chỉ cập nhật học liệu bằng: npm run db:update-content");
  }
  let passwordHash: string | null = null;
  const ids: Record<string, string> = {};
  let created = 0;
  for (const a of DEMO_ACCOUNTS) {
    const [found] = await db.select({ id: users.id }).from(users).where(sql`lower(${users.email}) = ${a.email}`).limit(1);
    if (found) {
      ids[a.email] = found.id;
      continue;
    }
    passwordHash ??= await hashPassword(process.env.SEED_DEMO_PASSWORD || DEFAULT_DEMO_PASSWORD);
    const [row] = await db
      .insert(users)
      .values({
        email: a.email,
        fullName: a.fullName,
        role: a.role,
        passwordHash,
        status: "ACTIVE",
        grade: "grade" in a ? a.grade : null,
        level: "level" in a ? a.level : null,
        consentAcceptedAt: a.role === "STUDENT" ? new Date() : null,
      })
      .onConflictDoNothing()
      .returning({ id: users.id });
    if (row) {
      ids[a.email] = row.id;
      created++;
    }
  }
  log(`✔ Tài khoản thử nghiệm: tạo mới ${created}, giữ nguyên ${DEMO_ACCOUNTS.length - created}`);

  const teacherId = ids["gv.lananh@edulingua.local"];
  let [cls] = await db.select({ id: classes.id }).from(classes).where(eq(classes.joinCode, DEMO_CLASS_CODE)).limit(1);
  if (!cls && teacherId) {
    [cls] = await db
      .insert(classes)
      .values({ name: "8A1 – Đội tuyển HSG", grade: 8, type: "HSG_TEAM", schoolYear: currentSchoolYear(), joinCode: DEMO_CLASS_CODE, teacherId })
      .returning({ id: classes.id });
    const student = ids["hs.minhanh@edulingua.local"];
    if (student) await db.insert(classMembers).values({ classId: cls.id, studentId: student }).onConflictDoNothing();
    await db.insert(assignments).values({
      classId: cls.id,
      createdBy: teacherId,
      title: "Chuẩn bị từ vựng chủ đề Technology & Study Habits",
      instructions: "Học 9 từ/cụm từ của chủ đề, lưu các từ mới vào Sổ tay từ vựng.",
      module: "SPEAKING",
      resourceRef: "technology-study-habits",
      dueAt: new Date(Date.now() + 5 * 86_400_000),
    });
    log("✔ Tạo lớp mẫu 8A1 (mã lớp " + DEMO_CLASS_CODE + ")");
  } else log("✔ Lớp mẫu 8A1 đã có – giữ nguyên");
  return ids;
}

/** Khởi tạo môi trường dev/test: tài khoản mẫu (chỉ thêm) + học liệu (cập nhật an toàn). */
export async function seedDatabase(db: DB, opts: { log?: (...a: unknown[]) => void } = {}): Promise<ContentReport> {
  await seedDemoAccounts(db, opts);
  return updateContent(db, { log: opts.log });
}
