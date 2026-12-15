import { loadEnv } from "./load-env";
loadEnv();
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { getDb, closeDb } from "../src/server/db/client";

async function main() {
  const db = getDb();
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("✔ Đã áp dụng migration cho", process.env.DATABASE_URL?.replace(/:[^:@/]+@/, ":***@"));
  await closeDb();
}
main().catch(async (e) => {
  console.error(e);
  await closeDb();
  process.exit(1);
});
