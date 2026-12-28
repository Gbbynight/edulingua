/**
 * CI: đưa một CSDL TRỐNG lên đúng N migration đầu (vd 16 = tới 0015_hsg_explanation_detail) – dựng CSDL mẫu giống production
 * trước v0.13 để diễn tập file nâng cấp. Chỉ dùng cho CSDL kiểm thử cục bộ/CI.
 *   MIGRATE_URL=postgres://… npx tsx scripts/ci/migrate-to.ts 16
 */
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";

const url = process.env.MIGRATE_URL;
const n = Number(process.argv[2]);
if (!url || !Number.isInteger(n) || n < 1) {
  console.error("Cách dùng: MIGRATE_URL=… npx tsx scripts/ci/migrate-to.ts <số migration>");
  process.exit(1);
}
const host = new URL(url).hostname;
if (!["localhost", "127.0.0.1", "::1"].includes(host)) {
  console.error("Chỉ chạy trên CSDL cục bộ.");
  process.exit(1);
}
const dir = mkdtempSync(path.join(tmpdir(), "edulingua-mig-"));
cpSync("drizzle", path.join(dir, "drizzle"), { recursive: true });
const jf = path.join(dir, "drizzle", "meta", "_journal.json");
const j = JSON.parse(readFileSync(jf, "utf8")) as { entries: unknown[] };
j.entries = j.entries.slice(0, n);
writeFileSync(jf, JSON.stringify(j));
async function main() {
  const pool = new Pool({ connectionString: url });
  await migrate(drizzle(pool), { migrationsFolder: path.join(dir, "drizzle") });
  await pool.end();
  rmSync(dir, { recursive: true, force: true });
  console.log(`Đã chạy ${n} migration đầu.`);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
