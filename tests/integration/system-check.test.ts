import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { sql } from "drizzle-orm";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

/** v0.8.9 – trang quản trị kiểm tra cấu hình: trạng thái, số liệu, kiểm tra kết nối thật, KHÔNG lộ khóa. */
let db: DB;
let svc: typeof import("@/server/services/system-check.service");
const ids: Record<string, string> = {};
let dir = "";
const SECRET = "SECRET-KEY-should-never-appear-123";
const admin = () => ({ id: ids.admin, role: "ADMIN" as const });

beforeAll(async () => {
  db = await freshDatabase();
  dir = await mkdtemp(path.join(tmpdir(), "edulingua-sys-"));
  process.env.STORAGE_DIR = dir;
  svc = await import("@/server/services/system-check.service");
  for (const r of (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[]) ids[r.email.split("@")[0]] = r.id;
}, 120_000);
afterEach(() => {
  vi.unstubAllGlobals();
  for (const k of ["AI_SPEECH_PROVIDER", "AI_SPEECH_API_KEY", "AI_SPEECH_REGION", "AI_TRANSLATOR_PROVIDER", "AI_TRANSLATOR_API_KEY"]) delete process.env[k];
});
afterAll(async () => {
  await (await import("@/server/db/client")).closeDb();
  await rm(dir, { recursive: true, force: true });
});

describe("Kiểm tra cấu hình", () => {
  it("chưa cấu hình: báo từng mục + cách khắc phục; số liệu học liệu đúng", async () => {
    const o = await svc.systemOverview(db, admin());
    const byId = Object.fromEntries(o.items.map((i) => [i.id, i]));
    expect(byId.storage.ok).toBe(true); // ổ đĩa cục bộ khi không chạy Vercel
    expect(byId.speech).toMatchObject({ ok: false, detail: "Chưa đặt AI_SPEECH_PROVIDER." });
    expect(byId.speech.fix.join(" ")).toContain("AI_SPEECH_API_KEY");
    expect(byId.translator.ok).toBe(false);
    expect(byId.schema.ok).toBe(true);
    // v0.11.0: thêm 5 bài Khám phá Xứ Lạng (79 câu, bản dịch nháp)
    expect(o.counts).toMatchObject({ stories: 10, withAudio: 0, wordTimings: 0, sentences: 199, approved: 0, drafts: 199, needsReview: 0, missing: 0 });
    expect(o.settings.showDraftTranslations).toBe(false);
  });

  it("đã có khóa: KHÔNG bao giờ trả khóa ra ngoài (kể cả trong thông báo lỗi)", async () => {
    process.env.AI_SPEECH_PROVIDER = "azure";
    process.env.AI_SPEECH_API_KEY = SECRET;
    process.env.AI_SPEECH_REGION = "southeastasia";
    process.env.AI_TRANSLATOR_PROVIDER = "azure";
    process.env.AI_TRANSLATOR_API_KEY = SECRET;
    const o = await svc.systemOverview(db, admin());
    expect(JSON.stringify(o)).not.toContain(SECRET);
    expect(o.items.find((i) => i.id === "speech")).toMatchObject({ ok: true, detail: "Đã cấu hình (vùng southeastasia)." });
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 401 })));
    const r = await svc.liveCheck(db, admin(), "speech");
    expect(r).toEqual({ ok: false, message: "Khóa hoặc vùng Azure Speech không hợp lệ." });
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error(`boom key=${SECRET}`); }));
    const t = await svc.liveCheck(db, admin(), "translator");
    expect(t.ok).toBe(false);
    expect(t.message).not.toContain(SECRET);
    expect(t.message).toContain("***");
  });

  it("kiểm tra kết nối lưu trữ thật: ghi–đọc–xóa tệp thử, có ghi nhật ký", async () => {
    expect(await svc.liveCheck(db, admin(), "storage")).toEqual({ ok: true, message: "Ghi – đọc – xóa tệp thử thành công." });
    const n = ((await db.execute(sql`select count(*)::int n from audit_logs where action = 'system.check'`)).rows[0] as { n: number }).n;
    expect(n).toBeGreaterThan(0);
  });

  it("giáo viên/học sinh không xem được trang cấu hình", async () => {
    await expect(svc.systemOverview(db, { id: ids["gv.lananh"], role: "TEACHER" })).rejects.toMatchObject({ status: 403 });
    await expect(svc.liveCheck(db, { id: ids["hs.minhanh"], role: "STUDENT" }, "storage")).rejects.toMatchObject({ status: 403 });
  });
});
