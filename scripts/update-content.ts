import { loadEnv } from "./load-env";
loadEnv();
import { updateContent } from "../src/server/db/update-content";
import { closeDb, getDb } from "../src/server/db/client";

// npm run db:update-content -- --dry-run   → chỉ XEM TRƯỚC, không ghi gì
// npm run db:update-content                → cập nhật học liệu (không đụng tài khoản, lớp, điểm, tiến độ, bản ghi âm)
const dryRun = process.argv.includes("--dry-run");
const url = process.env.DATABASE_URL ?? "";
let host = "(chưa đặt DATABASE_URL)";
try {
  const u = new URL(url);
  host = `${u.hostname}${u.port ? ":" + u.port : ""}${u.pathname}`;
} catch {}
console.log(`Cơ sở dữ liệu: ${host}`);
console.log(dryRun ? "Chế độ: XEM TRƯỚC (dry-run)\n" : "Chế độ: CẬP NHẬT THẬT\n");

updateContent(getDb(), { dryRun, log: console.log })
  .then(async () => {
    if (dryRun) console.log("\nĐể áp dụng: chạy lại lệnh KHÔNG có --dry-run (nhớ sao lưu trước – docs/BACKUP-RESTORE.md).");
    await closeDb();
  })
  .catch(async (e) => {
    console.error("Lỗi – không có thay đổi nào được ghi (giao dịch đã hủy):", e instanceof Error ? e.message : e);
    await closeDb();
    process.exit(1);
  });
