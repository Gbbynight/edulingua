/**
 * Sao lưu / khôi phục file (audio truyện, bản ghi âm – vẫn mã hóa).
 *   npm run storage:backup -- <thư-mục-đích>
 *   npm run storage:restore -- <thư-mục-sao-lưu>
 * Dùng bộ lưu trữ đang cấu hình (STORAGE_DRIVER=local|s3). Nhớ sao lưu kèm CSDL và cất giữ RECORDING_ENCRYPTION_KEY.
 */
import { loadEnv } from "./load-env";
loadEnv();
import { closeDb, getDb } from "../src/server/db/client";
import { storage } from "../src/server/storage";
import { backupStorage, restoreStorage } from "../src/server/storage-backup";

const [mode, dir] = process.argv.slice(2);
if (!dir || !["backup", "restore"].includes(mode)) {
  console.error("Cách dùng: npm run storage:backup -- <thư-mục>  |  npm run storage:restore -- <thư-mục>");
  process.exit(1);
}

async function main() {
  if (mode === "backup") {
    const m = await backupStorage(getDb(), storage(), dir);
    console.log(`✔ Sao lưu ${m.files.length} file (${(m.files.reduce((n, f) => n + f.size, 0) / 1024 / 1024).toFixed(1)} MB) từ "${m.driver}" vào ${dir}`);
    if (m.missing.length) console.log(`⚠ ${m.missing.length} file được CSDL tham chiếu nhưng không tìm thấy: ${m.missing.slice(0, 5).join(", ")}…`);
  } else {
    const r = await restoreStorage(storage(), dir);
    console.log(`✔ Khôi phục ${r.restored} file.${r.corrupted.length ? ` ⚠ ${r.corrupted.length} file sai mã kiểm tra, bỏ qua.` : ""}`);
  }
}
main()
  .then(closeDb)
  .catch(async (e) => {
    console.error("✖", e instanceof Error ? e.message : e);
    await closeDb();
    process.exit(1);
  });
