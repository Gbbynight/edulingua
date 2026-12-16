// Xóa toàn bộ schema public rồi migrate + seed lại. Chỉ dùng cho dev/test.
import { loadEnv } from "./load-env";
loadEnv();
import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { closeDb, getDb } from "../src/server/db/client";
import { seedDatabase } from "../src/server/db/seed";
import { assertDisposableDatabase } from "../src/server/db/destructive-guard";

async function main() {
  // Không chỉ dựa vào NODE_ENV: kiểm tra máy chủ cục bộ + chỉ có dữ liệu thử nghiệm (xem destructive-guard.ts)
  const id = await assertDisposableDatabase(process.env.DATABASE_URL ?? "", { purpose: "reset CSDL" });
  console.log(`Reset CSDL thử nghiệm "${id.database}"…`);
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
