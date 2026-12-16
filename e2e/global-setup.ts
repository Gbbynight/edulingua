import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { loadEnv } from "../scripts/load-env";

export default async function globalSetup() {
  loadEnv();
  const { assertDisposableDatabase } = await import("../src/server/db/destructive-guard");
  await assertDisposableDatabase(process.env.TEST_DATABASE_URL ?? "", { purpose: "xóa CSDL kiểm thử E2E", mustDifferFrom: process.env.DATABASE_URL ?? null });
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
  const { getDb, closeDb } = await import("../src/server/db/client");
  const { seedDatabase } = await import("../src/server/db/seed");
  const db = getDb();
  await db.execute(sql`drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;`);
  await migrate(db, { migrationsFolder: "./drizzle" });
  await seedDatabase(db);
  await closeDb();
}
