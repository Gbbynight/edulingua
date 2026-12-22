/**
 * Nhập 1 bộ đề Ôn luyện HSG từ file JSON (khuôn: docs/HSG-IMPORT-FORMAT.md).
 *   npm run exam:import -- <de.json>            → chỉ xem trước (không ghi)
 *   npm run exam:import -- <de.json> --commit   → nhập vào CSDL đang cấu hình (trạng thái Bản nháp)
 * Trên production nên dùng trang Quản trị › Đề HSG (có kiểm tra quyền và ghi nhật ký người nhập).
 */
import { loadEnv } from "./load-env";
loadEnv();
import { readFileSync } from "node:fs";
import { eq } from "drizzle-orm";
import { closeDb, getDb } from "../src/server/db/client";
import { users } from "../src/server/db/schema";
import { importExam, previewImport } from "../src/server/services/exam-import.service";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
if (!file) {
  console.error("Cách dùng: npm run exam:import -- <de.json> [--commit]");
  process.exit(1);
}

async function main() {
  const db = getDb();
  const raw = JSON.parse(readFileSync(file!, "utf8"));
  const p = await previewImport(db, raw);
  if (!p.ok) {
    console.error("✘ File chưa đúng khuôn:\n  - " + p.errors.join("\n  - "));
    process.exitCode = 1;
    return;
  }
  console.log(`${p.exam.code} – ${p.exam.title}: ${p.total} câu, nhập được ${p.kept}, trùng ${p.duplicates.length}${p.codeExists ? " • MÃ ĐỀ ĐÃ CÓ" : ""}`);
  for (const d of p.duplicates) console.log(`  · câu ${d.position} trùng ${d.otherRef}: ${d.prompt}`);
  if (!args.includes("--commit")) return console.log("(xem trước – chưa ghi gì; thêm --commit để nhập)");
  const [admin] = await db.select({ id: users.id }).from(users).where(eq(users.role, "ADMIN")).limit(1);
  if (!admin) throw new Error("Cần ít nhất 1 tài khoản quản trị để ghi nhật ký người nhập.");
  const r = await importExam(db, raw, admin.id, "cli");
  console.log(`✔ Đã nhập ${r.imported} câu vào ${r.code} (Bản nháp).`);
}

main()
  .catch((e) => {
    console.error("✘", e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(closeDb);
