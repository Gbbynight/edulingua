import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { NextRequest } from "next/server";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

/** v0.8.11 – lịch xóa bản ghi quá hạn trên Vercel: chỉ chạy khi đúng khóa CRON_SECRET; chưa đặt khóa → không xóa gì. */
let db: DB;
let GET: typeof import("@/app/api/v1/cron/purge-recordings/route").GET;
const call = (auth?: string) => GET(new NextRequest("http://localhost/api/v1/cron/purge-recordings", { headers: auth ? { authorization: auth } : {} }));
const count = async () => ((await db.execute(sql`select count(*)::int n from story_recordings`)).rows[0] as { n: number }).n;

beforeAll(async () => {
  db = await freshDatabase();
  process.env.STORAGE_DIR = `${(await import("node:os")).tmpdir()}/edulingua-cron-${Date.now()}`;
  GET = (await import("@/app/api/v1/cron/purge-recordings/route")).GET;
  const [s] = (await db.execute(sql`select id from stories limit 1`)).rows as { id: string }[];
  const [u] = (await db.execute(sql`select id from users where role = 'STUDENT' limit 1`)).rows as { id: string }[];
  // Dòng bản ghi cũ 400 ngày (file không tồn tại – xóa file thiếu không được làm hỏng lịch chạy) và một bản ghi mới
  await db.execute(sql`insert into story_recordings (user_id, story_id, sentence_index, target_text, file_path, size_bytes, created_at)
    values (${u.id}, ${s.id}, 0, 'x', 'recordings/old.bin', 1, now() - interval '400 days'), (${u.id}, ${s.id}, 0, 'x', 'recordings/new.bin', 1, now())`);
}, 120_000);
afterAll(async () => {
  delete process.env.CRON_SECRET;
  await (await import("@/server/db/client")).closeDb();
});

describe("GET /api/v1/cron/purge-recordings", () => {
  it("chưa đặt CRON_SECRET → 503, không xóa gì", async () => {
    delete process.env.CRON_SECRET;
    expect((await call("Bearer x")).status).toBe(503);
    expect(await count()).toBe(2);
  });
  it("sai khóa hoặc thiếu khóa → 401, không xóa gì", async () => {
    process.env.CRON_SECRET = "a-long-random-secret";
    expect((await call()).status).toBe(401);
    expect((await call("Bearer wrong")).status).toBe(401);
    expect(await count()).toBe(2);
  });
  it("đúng khóa → xóa bản ghi quá hạn, giữ bản ghi mới, ghi nhật ký", async () => {
    const res = await call("Bearer a-long-random-secret");
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ ok: true, story: 1, days: 180 });
    expect(await count()).toBe(1);
    const n = ((await db.execute(sql`select count(*)::int n from audit_logs where action = 'recordings.purge'`)).rows[0] as { n: number }).n;
    expect(n).toBe(1);
  });
});
