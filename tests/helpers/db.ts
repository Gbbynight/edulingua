import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { loadEnv } from "../../scripts/load-env";

loadEnv();
// Kiểm thử tích hợp LUÔN chạy trên CSDL riêng – không bao giờ đụng CSDL dev
const testUrl = process.env.TEST_DATABASE_URL;
if (!testUrl) throw new Error("Cần đặt TEST_DATABASE_URL để chạy kiểm thử tích hợp");
const mainUrl = process.env.DATABASE_URL ?? null;
process.env.DATABASE_URL = testUrl;
let guarded: Promise<unknown> | null = null;

export async function freshDatabase() {
  // Rào chắn: CSDL kiểm thử phải là máy cục bộ, khác CSDL chính và chỉ có dữ liệu thử nghiệm
  const { assertDisposableDatabase } = await import("../../src/server/db/destructive-guard");
  await (guarded ??= assertDisposableDatabase(testUrl!, { purpose: "xóa CSDL kiểm thử", mustDifferFrom: mainUrl }));
  const { getDb } = await import("../../src/server/db/client");
  const { seedDatabase } = await import("../../src/server/db/seed");
  const db = getDb();
  await db.execute(sql`drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;`);
  await migrate(db, { migrationsFolder: "./drizzle" });
  await seedDatabase(db);
  return db;
}
