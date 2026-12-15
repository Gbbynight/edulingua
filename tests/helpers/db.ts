import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { loadEnv } from "../../scripts/load-env";

loadEnv();
// Kiểm thử tích hợp LUÔN chạy trên CSDL riêng – không bao giờ đụng CSDL dev
const testUrl = process.env.TEST_DATABASE_URL;
if (!testUrl) throw new Error("Cần đặt TEST_DATABASE_URL để chạy kiểm thử tích hợp");
process.env.DATABASE_URL = testUrl;

export async function freshDatabase() {
  const { getDb } = await import("../../src/server/db/client");
  const { seedDatabase } = await import("../../src/server/db/seed");
  const db = getDb();
  await db.execute(sql`drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;`);
  await migrate(db, { migrationsFolder: "./drizzle" });
  await seedDatabase(db);
  return db;
}
