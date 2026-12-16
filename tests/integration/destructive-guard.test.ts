import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { Pool } from "pg";
import { loadEnv } from "../../scripts/load-env";
import { assertDisposableDatabase, UnsafeResetError } from "@/server/db/destructive-guard";
import { sameDatabase } from "@/server/db/db-identity";

/** Hồi quy v0.8.5: thao tác xóa sạch CSDL không chỉ dựa vào NODE_ENV; so sánh CSDL bằng định danh thật. */
loadEnv();
const base = new URL(process.env.TEST_DATABASE_URL!);
const urlFor = (db: string, host = base.hostname) => {
  const u = new URL(base.toString());
  u.hostname = host;
  u.pathname = "/" + db;
  return u.toString();
};
const REAL = "guard_has_real_users";
const DEMO = "guard_demo_only";
let admin: Pool;

beforeAll(async () => {
  admin = new Pool({ connectionString: process.env.TEST_DATABASE_URL, max: 1 });
  for (const db of [REAL, DEMO]) {
    await admin.query(`drop database if exists ${db}`);
    await admin.query(`create database ${db}`);
  }
  const mk = async (db: string, emails: string[]) => {
    const p = new Pool({ connectionString: urlFor(db), max: 1 });
    await p.query(`create table users (id serial primary key, email text not null)`);
    for (const e of emails) await p.query(`insert into users (email) values ($1)`, [e]);
    await p.end();
  };
  await mk(REAL, ["hs.minhanh@edulingua.local", "nguyen.van.a@gmail.com"]);
  await mk(DEMO, ["hs.minhanh@edulingua.local", "admin@EduLingua.local"]);
});
afterAll(async () => {
  for (const db of [REAL, DEMO]) await admin.query(`drop database if exists ${db}`);
  await admin.end();
});

const env = process.env as Record<string, string | undefined>;
async function withEnv<T>(vars: Record<string, string | undefined>, fn: () => Promise<T>) {
  const old = Object.fromEntries(Object.keys(vars).map((k) => [k, env[k]]));
  Object.assign(env, vars);
  for (const [k, v] of Object.entries(vars)) if (v === undefined) delete env[k];
  try {
    return await fn();
  } finally {
    for (const [k, v] of Object.entries(old)) {
      if (v === undefined) delete env[k];
      else env[k] = v;
    }
  }
}

describe("Rào chắn xóa CSDL (db:reset, kiểm thử)", () => {
  it("cho phép CSDL cục bộ chỉ có tài khoản thử nghiệm", async () => {
    await expect(assertDisposableDatabase(urlFor(DEMO), { purpose: "reset" })).resolves.toMatchObject({ database: DEMO });
  });

  it("từ chối khi CSDL có tài khoản thật – kể cả NODE_ENV không phải production", async () => {
    await withEnv({ NODE_ENV: "development" }, async () => {
      await expect(assertDisposableDatabase(urlFor(REAL), { purpose: "reset" })).rejects.toThrow(/1 tài khoản thật/);
    });
  });

  it("từ chối NODE_ENV=production và khi chạy trên Vercel", async () => {
    await withEnv({ NODE_ENV: "production" }, async () => {
      await expect(assertDisposableDatabase(urlFor(DEMO), { purpose: "reset" })).rejects.toBeInstanceOf(UnsafeResetError);
    });
    await withEnv({ VERCEL: "1" }, async () => {
      await expect(assertDisposableDatabase(urlFor(DEMO), { purpose: "reset" })).rejects.toThrow(/Vercel/);
    });
  });

  it("từ chối máy chủ Supabase/Neon/RDS ngay cả khi có xác nhận", async () => {
    await withEnv({ ALLOW_REMOTE_DB_RESET: "postgres" }, async () => {
      for (const h of ["db.abcd.supabase.co", "aws-0-ap-southeast-1.pooler.supabase.com", "ep-x.neon.tech", "x.rds.amazonaws.com"]) {
        await expect(assertDisposableDatabase(`postgres://u:p@${h}:5432/postgres`, { purpose: "reset" })).rejects.toThrow(/dịch vụ CSDL trực tuyến/);
      }
    });
  });

  it("từ chối CSDL kiểm thử trùng CSDL chính dù chuỗi kết nối viết khác (127.0.0.1 ↔ localhost, thêm tham số)", async () => {
    const a = urlFor(DEMO, "localhost");
    const b = urlFor(DEMO, "127.0.0.1") + "?application_name=khac";
    expect(a).not.toBe(b);
    await expect(assertDisposableDatabase(b, { purpose: "xóa CSDL kiểm thử", mustDifferFrom: a })).rejects.toThrow(/trùng với CSDL chính/);
    expect(await sameDatabase(a, b)).toBe(true);
    expect(await sameDatabase(urlFor(DEMO), urlFor(REAL))).toBe(false);
  });
  it("v0.8.7: từ chối khi KHÔNG kiểm tra được CSDL chính (máy chủ không kết nối được / sai mật khẩu)", async () => {
    const unreachable = "postgres://u:p@127.0.0.1:1/edulingua";
    await expect(assertDisposableDatabase(urlFor(DEMO), { purpose: "xóa CSDL kiểm thử", mustDifferFrom: unreachable })).rejects.toThrow(/không kiểm tra được CSDL chính/);
    const u = new URL(urlFor(DEMO));
    u.password = "sai-mat-khau-" + Date.now();
    await expect(assertDisposableDatabase(urlFor(DEMO), { purpose: "xóa CSDL kiểm thử", mustDifferFrom: u.toString() })).rejects.toThrow(/không kiểm tra được CSDL chính/);
  });

  it("v0.8.7: cho phép khi máy chủ khẳng định CSDL chính không tồn tại (3D000)", async () => {
    await expect(assertDisposableDatabase(urlFor(DEMO), { purpose: "xóa CSDL kiểm thử", mustDifferFrom: urlFor("khong_ton_tai_" + Date.now()) })).resolves.toBeTruthy();
  });
});
