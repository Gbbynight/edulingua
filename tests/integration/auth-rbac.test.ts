import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

let db: DB;
let svc: typeof import("@/server/services/auth.service");
let cls: typeof import("@/server/services/class.service");
let admin: typeof import("@/server/services/admin.service");
let session: typeof import("@/server/auth/session");
let dict: typeof import("@/server/services/dictionary.service");
let student: typeof import("@/server/services/student.service");
let seed: typeof import("@/server/db/seed");

const PW = "EduLingua@2026";
const meta = { ip: "127.0.0.1", userAgent: "vitest", ttlHours: 1 };

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/auth.service");
  cls = await import("@/server/services/class.service");
  admin = await import("@/server/services/admin.service");
  session = await import("@/server/auth/session");
  dict = await import("@/server/services/dictionary.service");
  student = await import("@/server/services/student.service");
  seed = await import("@/server/db/seed");
});

afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

describe("Xác thực", () => {
  it("đăng nhập đúng tạo phiên hợp lệ, chỉ lưu hash token", async () => {
    const r = await svc.login(db, "HS.MinhAnh@edulingua.local", PW, meta);
    expect(r.role).toBe("STUDENT");
    const u = await session.validateSessionToken(db, r.session.token);
    expect(u?.email).toBe("hs.minhanh@edulingua.local");
    const raw = await db.execute(sql`select count(*)::int as n from sessions where id = ${r.session.token}`);
    expect((raw.rows[0] as { n: number }).n).toBe(0);
  });

  it("sai mật khẩu → 401, khóa tạm sau 5 lần sai", async () => {
    for (let i = 0; i < 5; i++) {
      await expect(svc.login(db, "gv.quanghuy@edulingua.local", "sai-mat-khau1", meta)).rejects.toMatchObject({ status: 401 });
    }
    await expect(svc.login(db, "gv.quanghuy@edulingua.local", PW, meta)).rejects.toMatchObject({ status: 429 });
  });

  it("tài khoản không tồn tại trả cùng thông báo với sai mật khẩu", async () => {
    await expect(svc.login(db, "khong-ton-tai@x.vn", PW, meta)).rejects.toMatchObject({ status: 401, code: "INVALID_CREDENTIALS" });
  });

  it("đăng ký học sinh: vai trò luôn là STUDENT, ghi nhận đồng ý, email trùng bị chặn", async () => {
    const r = await svc.registerStudent(db, { fullName: "Hồ Thu Trang", email: "thutrang@edulingua.local", password: "matkhau123", grade: 7, consent: true, classCode: seed.DEMO_CLASS_CODE }, meta);
    expect(r.role).toBe("STUDENT");
    expect(r.joinedClass).toContain("8A1");
    const row = await db.execute(sql`select role, consent_accepted_at from users where email = 'thutrang@edulingua.local'`);
    expect((row.rows[0] as { role: string }).role).toBe("STUDENT");
    expect((row.rows[0] as { consent_accepted_at: Date | null }).consent_accepted_at).not.toBeNull();
    await expect(
      svc.registerStudent(db, { fullName: "X", email: "THUTRANG@EduLingua.local", password: "matkhau123", grade: 7, consent: true }, meta),
    ).rejects.toMatchObject({ status: 409 });
  });

  it("v0.12: giới hạn đăng ký theo IP (chống tạo tài khoản hàng loạt), IP khác vẫn đăng ký được", async () => {
    const { auditLogs } = await import("@/server/db/schema");
    const ip = "203.0.113.7";
    await db.insert(auditLogs).values(Array.from({ length: svc.REGISTER_MAX_PER_IP }, (_, i) => ({ action: "auth.register", subject: `fake-${i}`, ip })));
    await expect(
      svc.registerStudent(db, { fullName: "Spam", email: "spam1@edulingua.local", password: "matkhau123", grade: 6, consent: true }, { ...meta, ip }),
    ).rejects.toMatchObject({ status: 429, code: "TOO_MANY_REGISTRATIONS" });
    const ok = await svc.registerStudent(db, { fullName: "Lê An", email: "lean@edulingua.local", password: "matkhau123", grade: 6, consent: true }, { ...meta, ip: "198.51.100.2" });
    expect(ok.role).toBe("STUDENT");
  });

  it("v0.12: nhiều lần sai từ một IP chỉ làm chậm, không khóa người nhập đúng mật khẩu (cả trường dùng chung IP)", async () => {
    const { auditLogs } = await import("@/server/db/schema");
    const ip = "203.0.113.9";
    await db.insert(auditLogs).values(Array.from({ length: svc.LOGIN_SLOWDOWN_AFTER_IP_FAILURES }, (_, i) => ({ action: "auth.login_failed", subject: `u${i}@x.vn`, ip })));
    const t0 = Date.now();
    const r = await svc.login(db, "hs.minhanh@edulingua.local", PW, { ...meta, ip });
    expect(r.role).toBe("STUDENT");
    expect(Date.now() - t0).toBeGreaterThanOrEqual(svc.IP_SLOWDOWN_MS - 50);
  });

  it("mã lớp sai không chặn tạo tài khoản", async () => {
    const r = await svc.registerStudent(db, { fullName: "Ngô Gia Bảo", email: "giabao@edulingua.local", password: "matkhau123", grade: 6, consent: true, classCode: "ZZZZZZZZ" }, meta);
    expect(r.classCodeRejected).toBe(true);
  });
});

describe("Phạm vi dữ liệu giáo viên", () => {
  it("giáo viên chỉ xem được lớp của mình (lớp khác → 404)", async () => {
    const ids = await db.execute(sql`select id, email from users where email in ('gv.lananh@edulingua.local','gv.quanghuy@edulingua.local')`);
    const byEmail = Object.fromEntries((ids.rows as { id: string; email: string }[]).map((r) => [r.email, r.id]));
    const [own] = await cls.listTeacherClasses(db, byEmail["gv.lananh@edulingua.local"]);
    expect(own).toBeDefined();
    const ok = await cls.getTeacherClass(db, byEmail["gv.lananh@edulingua.local"], own.id);
    expect(ok.members.length).toBeGreaterThan(0);
    await expect(cls.getTeacherClass(db, byEmail["gv.quanghuy@edulingua.local"], own.id)).rejects.toMatchObject({ status: 404 });
    await expect(
      cls.createAssignment(db, byEmail["gv.quanghuy@edulingua.local"], own.id, { title: "Lén giao bài", module: "HSG", dueAt: new Date(Date.now() + 86_400_000) }),
    ).rejects.toMatchObject({ status: 404 });
  });

  it("tạo lớp sinh mã tham gia duy nhất; học sinh tham gia và thấy bài được giao", async () => {
    const t = await db.execute(sql`select id from users where email = 'gv.quanghuy@edulingua.local'`);
    const s = await db.execute(sql`select id from users where email = 'hs.baokhang@edulingua.local'`);
    const teacherId = (t.rows[0] as { id: string }).id;
    const studentId = (s.rows[0] as { id: string }).id;
    const c = await cls.createClass(db, teacherId, { name: "6B – Lớp thường", grade: 6, type: "REGULAR", schoolYear: "2026-2027" });
    expect(c.joinCode).toMatch(/^[A-Z2-9]{8}$/);
    await cls.joinClassByCode(db, studentId, c.joinCode.toLowerCase());
    await cls.joinClassByCode(db, studentId, c.joinCode); // lặp lại không lỗi
    await cls.createAssignment(db, teacherId, c.id, { title: "Tra 5 từ chủ đề môi trường", module: "DICTIONARY", dueAt: new Date(Date.now() + 2 * 86_400_000) });
    const list = await cls.listStudentAssignments(db, studentId);
    expect(list.map((a) => a.title)).toContain("Tra 5 từ chủ đề môi trường");
    // Số liệu thẻ lớp của giáo viên (hồi quy lỗi tham chiếu cột trong truy vấn con)
    const mine = (await cls.listTeacherClasses(db, teacherId)).find((x) => x.id === c.id);
    expect(mine).toMatchObject({ memberCount: 1, openAssignments: 1 });
  });
});

describe("Quản trị tài khoản", () => {
  it("không cho admin tự khóa / tự hạ quyền; khóa tài khoản thu hồi phiên", async () => {
    const a = await db.execute(sql`select id from users where email = 'admin@edulingua.local'`);
    const adminId = (a.rows[0] as { id: string }).id;
    await expect(admin.adminUpdateUser(db, adminId, adminId, { status: "LOCKED" })).rejects.toMatchObject({ status: 409 });
    await expect(admin.adminUpdateUser(db, adminId, adminId, { role: "TEACHER" })).rejects.toMatchObject({ status: 409 });

    const login = await svc.login(db, "hs.baokhang@edulingua.local", PW, meta);
    expect(await session.validateSessionToken(db, login.session.token)).not.toBeNull();
    await admin.adminUpdateUser(db, adminId, login.userId, { status: "LOCKED" });
    expect(await session.validateSessionToken(db, login.session.token)).toBeNull();
    await expect(svc.login(db, "hs.baokhang@edulingua.local", PW, meta)).rejects.toMatchObject({ status: 403 });
    await admin.adminUpdateUser(db, adminId, login.userId, { status: "ACTIVE" });
  });
});

describe("Học sinh: sổ tay & trang chủ", () => {
  it("lưu từ, chống trùng, cập nhật trang chủ từ dữ liệu thật", async () => {
    const s = await db.execute(sql`select id from users where email = 'hs.minhanh@edulingua.local'`);
    const studentId = (s.rows[0] as { id: string }).id;
    const before = await student.getStudentDashboard(db, studentId);
    expect(before.notebook.total).toBe(0);
    expect(before.streakDays).toBe(0);
    const [entry] = await dict.searchDictionary(db, "environment");
    expect(entry.headword).toBe("environment");
    expect((await dict.saveToNotebook(db, studentId, entry.id)).alreadySaved).toBe(false);
    expect((await dict.saveToNotebook(db, studentId, entry.id)).alreadySaved).toBe(true);
    const after = await student.getStudentDashboard(db, studentId);
    expect(after.notebook.total).toBe(1);
    expect(after.notebook.due).toBe(0); // ôn lần đầu sau 1 ngày
    expect(after.streakDays).toBe(1);
    expect(after.todayKinds).toContain("notebook.save");
  });

  it("tìm kiếm từ điển an toàn với ký tự đặc biệt và tiếng Việt", async () => {
    expect(await dict.searchDictionary(db, "%")).toEqual([]);
    const vi = await dict.searchDictionary(db, "môi trường");
    expect(vi.some((e) => e.headword === "environment")).toBe(true);
  });
});
