import { loadEnv } from "./load-env";
loadEnv();
import { seedDatabase, seedDemoAccounts } from "../src/server/db/seed";
import { closeDb, getDb } from "../src/server/db/client";

// npm run db:seed            → tài khoản mẫu (chỉ thêm) + học liệu (cập nhật an toàn) – dùng cho máy dev
// npm run db:seed:accounts   → chỉ tài khoản & lớp mẫu
const accountsOnly = process.argv.includes("--accounts-only");
(accountsOnly ? seedDemoAccounts(getDb(), { log: console.log }) : seedDatabase(getDb(), { log: console.log }))
  .then(closeDb)
  .catch(async (e) => {
    console.error(e instanceof Error ? e.message : e);
    await closeDb();
    process.exit(1);
  });
