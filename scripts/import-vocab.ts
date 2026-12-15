/**
 * Nhập bảng từ vựng Excel vào từ điển.
 *   npm run vocab:import -- <file.xlsx> [--source oxford3000] [--save-seed]
 * Cột cần có (tên cột ở 1 dòng tiêu đề): Từ vựng | Phiên âm | Loại từ | Trình độ | Nghĩa tiếng Việt
 * --save-seed: ghi kết quả đã chuẩn hóa vào src/server/db/seed-data/<source>.json để cài đặt mới tự có.
 */
import { loadEnv } from "./load-env";
loadEnv();
import { writeFileSync } from "node:fs";
import ExcelJS from "exceljs";
import { normalizeRow, type VocabRow } from "../src/lib/vocab-import";
import { closeDb, getDb } from "../src/server/db/client";
import { importVocabulary } from "../src/server/db/vocab-import";

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--source");
const source = args.includes("--source") ? args[args.indexOf("--source") + 1] : "oxford3000";
if (!file || !/^[a-z0-9-]{2,40}$/.test(source)) {
  console.error("Cách dùng: npm run vocab:import -- <file.xlsx> [--source oxford3000] [--save-seed]");
  process.exit(1);
}

const HEADERS = { no: ["stt"], word: ["từ vựng", "word"], ipa: ["phiên âm", "ipa"], pos: ["loại từ", "pos"], level: ["trình độ", "cefr", "level"], meaning: ["nghĩa tiếng việt", "nghĩa", "meaning"] } as const;

async function main() {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(file!);
  const ws = wb.worksheets[0];
  let headerRow = 0;
  const col: Partial<Record<keyof typeof HEADERS, number>> = {};
  ws.eachRow((row, n) => {
    if (headerRow) return;
    const cells = (row.values as unknown[]).map((v) => String(v ?? "").trim().toLowerCase());
    const found = Object.entries(HEADERS).map(([k, names]) => [k, cells.findIndex((c) => (names as readonly string[]).includes(c))] as const);
    if (found.filter(([, i]) => i > 0).length >= 5) {
      headerRow = n;
      for (const [k, i] of found) if (i > 0) col[k as keyof typeof HEADERS] = i;
    }
  });
  if (!headerRow || !col.word || !col.ipa || !col.pos || !col.level || !col.meaning) throw new Error("Không tìm thấy dòng tiêu đề (Từ vựng, Phiên âm, Loại từ, Trình độ, Nghĩa tiếng Việt).");

  const rows: VocabRow[] = [];
  const skipped: string[] = [];
  const cell = (r: ExcelJS.Row, i?: number) => {
    if (!i) return null;
    const v = r.getCell(i).value as unknown;
    return v && typeof v === "object" && "richText" in (v as object) ? (v as { richText: { text: string }[] }).richText.map((t) => t.text).join("") : v;
  };
  ws.eachRow((r, n) => {
    if (n <= headerRow) return;
    const raw = { no: cell(r, col.no), word: cell(r, col.word), ipa: cell(r, col.ipa), pos: cell(r, col.pos), level: cell(r, col.level), meaning: cell(r, col.meaning) };
    if (!raw.word && !raw.ipa && !raw.meaning) return;
    const res = normalizeRow(raw);
    if (res.ok) rows.push(res.row);
    else skipped.push(`dòng ${n} (STT ${raw.no ?? "?"}, "${raw.word ?? ""}"): ${res.reason}`);
  });

  if (args.includes("--save-seed")) {
    writeFileSync(`src/server/db/seed-data/${source}.json`, JSON.stringify(rows, null, 0).replace(/},{/g, "},\n{") + "\n");
    console.log(`✔ Đã ghi src/server/db/seed-data/${source}.json (${rows.length} dòng)`);
  }
  const r = await importVocabulary(getDb(), rows, source);
  console.log(`✔ Đọc ${rows.length} dòng hợp lệ → ${r.total} mục (sau khi gộp trùng)`);
  console.log(`  + thêm mới ${r.inserted} • cập nhật ${r.updated} • bổ sung CEFR cho ${r.enriched} từ đã có sẵn`);
  if (skipped.length) {
    console.log(`⚠ Bỏ qua ${skipped.length} dòng lỗi dữ liệu:`);
    for (const s of skipped) console.log("   - " + s);
  }
}

main()
  .then(closeDb)
  .catch(async (e) => {
    console.error("✖", e instanceof Error ? e.message : e);
    await closeDb();
    process.exit(1);
  });
