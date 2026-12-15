// Xóa toàn bộ schema public rồi migrate + seed lại. Chỉ dùng cho dev/test.
import { loadEnv } from "./load-env";
loadEnv();
import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { closeDb, getDb } from "../src/server/db/client";
import { seedDatabase } from "../src/server/db/seed";

async function main() {
  if (process.env.NODE_ENV === "production") throw new Error("Không được reset CSDL ở môi trường production");
  const db = getDb();
  await db.execute(sql`drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;`);
  await migrate(db, { migrationsFolder: "./drizzle" });
  await seedDatabase(db, { log: console.log });
  await closeDb();
}
main().catch(async (e) => {
  console.error(e);
  await closeDb();
  process.exit(1);
});
