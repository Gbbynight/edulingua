/**
 * Nhập bảng từ vựng Excel vào từ điển (BẢO TOÀN dữ liệu: chỉ điền ô trống, không ghi đè).
 *   npm run vocab:import -- <file.xlsx> [--source oxford3000] [--save-seed] [--errors-out loi.xlsx]
 */
import { loadEnv } from "./load-env";
loadEnv();
import { readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";
import { closeDb, getDb } from "../src/server/db/client";
import { importVocabulary } from "../src/server/db/vocab-import";
import { exportSkippedWorkbook, parseVocabWorkbook } from "../src/server/vocab-excel";

const args = process.argv.slice(2);
const opt = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const valued = new Set(["--source", "--errors-out"].map((n) => opt(n)).filter(Boolean));
const file = args.find((a) => !a.startsWith("--") && !valued.has(a));
const source = opt("--source") ?? "oxford3000";
if (!file || !/^[a-z0-9-]{2,40}$/.test(source)) {
  console.error("Cách dùng: npm run vocab:import -- <file.xlsx> [--source oxford3000] [--save-seed] [--errors-out loi.xlsx]");
  process.exit(1);
}

async function main() {
  const { rows, skipped } = await parseVocabWorkbook(readFileSync(file!));
  if (args.includes("--save-seed")) {
    writeFileSync(`src/server/db/seed-data/${source}.json`, JSON.stringify(rows, null, 0).replace(/},{/g, "},\n{") + "\n");
    console.log(`✔ Đã ghi src/server/db/seed-data/${source}.json (${rows.length} dòng)`);
  }
  const r = await importVocabulary(getDb(), rows, source);
  console.log(`✔ Đọc ${rows.length} dòng hợp lệ → ${r.total} mục (sau khi gộp dòng trùng hoàn toàn trong file)`);
  console.log(`  + thêm mới ${r.inserted} • điền ô trống ${r.filled} • bổ sung CEFR ${r.enriched} • giữ nguyên ${r.unchanged}`);
  if (r.conflicts.length) {
    console.log(`ℹ ${r.conflicts.length} ô khác với dữ liệu đang có – KHÔNG ghi đè (xem trên trang Quản lý từ vựng). Ví dụ:`);
    for (const c of r.conflicts.slice(0, 10)) console.log(`   - ${c.headword} (${c.pos}) ${c.field}: đang có "${c.current}" | file: "${c.incoming}"`);
  }
  if (skipped.length) {
    console.log(`⚠ Bỏ qua ${skipped.length} dòng lỗi dữ liệu:`);
    for (const s of skipped) console.log(`   - dòng ${s.line} (STT ${s.no}, "${s.word}"): ${s.reason}`);
    const out = opt("--errors-out");
    if (out) {
      writeFileSync(out, await exportSkippedWorkbook(skipped, basename(file!)));
      console.log(`✔ Đã xuất danh sách dòng lỗi: ${out}`);
    }
  }
}

main()
  .then(closeDb)
  .catch(async (e) => {
    console.error("✖", e instanceof Error ? e.message : e);
    await closeDb();
    process.exit(1);
  });
