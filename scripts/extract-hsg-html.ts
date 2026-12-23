/**
 * Tách dữ liệu câu hỏi từ file HTML "Phòng luyện đề HSG" (dạng `const bank=[...]` trong thẻ <script>) ra JSON thô
 * để biên soạn lại. KHÔNG chạy mã trong file: chỉ đọc chuỗi JSON sau `const bank=` bằng JSON.parse.
 *
 *   npm run exam:extract -- <file1.html> [file2.html ...]
 *
 * Kết quả ghi vào content/raw/ (đã gitignore – nội dung gốc có thể có bản quyền, KHÔNG đưa lên GitHub):
 *   content/raw/<tên-file>.json   – mọi câu, kèm đề số, vị trí, phần, đáp án (tách theo "/"), lời giải ngắn
 *   content/raw/summary.json      – thống kê: tổng câu, số câu không trùng theo phần, khuôn lặp
 * Sửa lỗi đã biết của file gốc: các chỗ trống trong đoạn "Điền một từ" đều ghi "(56)" → đánh số lại theo thứ tự.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { normalizeForCompare, questionHash } from "../src/lib/exam-import";

type RawRow = [section: string, prompt: string, answer: string, explanation: string, options: string[], passage: string];

export function parseBank(html: string): { first: number; bank: RawRow[][] } {
  const start = html.indexOf("const bank=");
  if (start < 0) throw new Error("Không tìm thấy `const bank=` trong file");
  const text = html.slice(start + "const bank=".length);
  // Tìm điểm kết thúc của mảng JSON ngoài cùng (bỏ qua ngoặc nằm trong chuỗi)
  let depth = 0, inStr = false, esc = false, end = -1;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inStr) { if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inStr = false; continue; }
    if (c === '"') inStr = true;
    else if (c === "[") depth++;
    else if (c === "]" && --depth === 0) { end = i + 1; break; }
  }
  if (end < 0) throw new Error("Mảng bank không đóng ngoặc");
  const bank = JSON.parse(text.slice(0, end)) as RawRow[][];
  if (!Array.isArray(bank) || !bank.every((t) => Array.isArray(t) && t.every((r) => Array.isArray(r) && r.length === 6))) {
    throw new Error("Cấu trúc bank không đúng dạng [phần, đề bài, đáp án, lời giải, phương án[], đoạn văn]");
  }
  const first = Number(/first=(\d+)/.exec(html.slice(start + end))?.[1] ?? 0);
  return { first, bank };
}

/** Đánh số lại các chỗ trống "(n) ___" trong đoạn điền từ theo thứ tự xuất hiện, bắt đầu từ số câu đầu tiên. */
export function renumberBlanks(passage: string, startAt: number): string {
  let k = startAt;
  return passage.replace(/\(\d+\)\s*___/g, () => `(${k++}) ___`);
}

function main() {
  const files = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  if (!files.length) {
    console.error("Cách dùng: npm run exam:extract -- <file.html> [...]");
    process.exit(1);
  }
  const outDir = join(process.cwd(), "content", "raw");
  mkdirSync(outDir, { recursive: true });
  const seen = new Map<string, number>();
  const bySection = new Map<string, Set<string>>();
  let total = 0;
  for (const f of files) {
    const { first, bank } = parseBank(readFileSync(f, "utf8"));
    const tests = bank.map((rows, t) => {
      const clozeStart = new Map<string, number>();
      return {
        test: first + t + 1,
        questions: rows.map(([section, prompt, answer, explanation, options, passage], i) => {
          total++;
          let p = passage;
          if (/\(\d+\)\s*___/.test(passage)) {
            if (!clozeStart.has(passage)) clozeStart.set(passage, i + 1);
            p = renumberBlanks(passage, clozeStart.get(passage)!);
          }
          const hash = questionHash({ prompt: prompt + " " + normalizeForCompare(passage).slice(0, 300), options });
          seen.set(hash, (seen.get(hash) ?? 0) + 1);
          if (!bySection.has(section)) bySection.set(section, new Set());
          bySection.get(section)!.add(hash);
          return { position: i + 1, section, prompt, accepted: answer.split("/").map((s) => s.trim()).filter(Boolean), explanation, options, passage: p };
        }),
      };
    });
    const out = join(outDir, basename(f).replace(/\.html?$/i, ".json"));
    writeFileSync(out, JSON.stringify({ source: basename(f), tests }, null, 1));
    console.log(`✔ ${basename(f)}: ${tests.length} đề → ${out}`);
  }
  const summary = {
    total,
    unique: seen.size,
    bySection: Object.fromEntries([...bySection].map(([k, v]) => [k, v.size])),
    note: "Câu trùng được tính theo nội dung đã chuẩn hóa (đề bài + phương án + đoạn văn). Khuôn lặp (cùng câu hỏi, chỉ đổi tên/số) cần rà soát thủ công.",
  };
  writeFileSync(join(outDir, "summary.json"), JSON.stringify(summary, null, 1));
  console.log(`Tổng ${total} câu, ${seen.size} câu không trùng.`, summary.bySection);
}

if (process.argv[1]?.endsWith("extract-hsg-html.ts")) main();
