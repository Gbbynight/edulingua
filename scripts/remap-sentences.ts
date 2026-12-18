import { loadEnv } from "./load-env";
loadEnv();
import { remapSentences } from "../src/server/db/remap-sentences";
import { closeDb, getDb } from "../src/server/db/client";

// npm run db:remap-sentences:dry   → chỉ XEM TRƯỚC, không ghi gì
// npm run db:remap-sentences       → chuyển bản dịch/tiến độ/bản ghi sang chỉ số câu mới (v0.8.11)
// Chạy NGAY SAU khi bản v0.8.11 trên Vercel báo Ready. Sao lưu trước: docs/BACKUP-RESTORE.md.
const dryRun = process.argv.includes("--dry-run");
let host = "(chưa đặt DATABASE_URL)";
try {
  const u = new URL(process.env.DATABASE_URL ?? "");
  host = `${u.username}@${u.hostname}${u.port ? ":" + u.port : ""}${u.pathname}`;
} catch {}
console.log(`Cơ sở dữ liệu: ${host}`);
console.log(dryRun ? "Chế độ: XEM TRƯỚC (dry-run)\n" : "Chế độ: CHUYỂN THẬT\n");

remapSentences(getDb(), { dryRun, log: console.log })
  .then(async (r) => {
    if (!r.alreadyDone && !r.stories.length) console.log("Không có truyện nào cần chuyển chỉ số câu.");
    if (dryRun && !r.alreadyDone) console.log("\nĐể áp dụng: chạy lại lệnh KHÔNG có --dry-run.");
    await closeDb();
  })
  .catch(async (e) => {
    console.error("Lỗi – không có thay đổi nào được ghi (giao dịch đã hủy):", e instanceof Error ? e.message : e);
    await closeDb();
    process.exit(1);
  });
