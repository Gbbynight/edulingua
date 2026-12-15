import ExcelJS from "exceljs";
import { normalizeRow, posLabel, type VocabRow } from "../lib/vocab-import";

// Đường dẫn tương đối: dùng chung cho web (API) và script CLI.

export const VOCAB_COLUMNS = {
  no: ["stt"],
  word: ["từ vựng", "word", "headword"],
  ipa: ["phiên âm", "ipa", "ipa anh-anh", "ipa uk"],
  ipaUs: ["ipa anh-mỹ", "ipa us"],
  pos: ["loại từ", "pos"],
  level: ["trình độ", "cefr", "level"],
  meaning: ["nghĩa tiếng việt", "nghĩa", "meaning"],
  definitionEn: ["định nghĩa tiếng anh", "definition"],
  example: ["câu ví dụ", "example"],
  exampleVi: ["nghĩa câu ví dụ", "example vi"],
} as const;
type ColKey = keyof typeof VOCAB_COLUMNS;

export type SkippedRow = { line: number; no: string; word: string; ipa: string; pos: string; level: string; meaning: string; reason: string };

function cellText(v: unknown): string | null {
  if (v === null || v === undefined) return null;
  if (typeof v === "object") {
    const o = v as { richText?: { text: string }[]; text?: string; result?: unknown };
    if (o.richText) return o.richText.map((t) => t.text).join("");
    if (o.text !== undefined) return String(o.text);
    if (o.result !== undefined) return String(o.result);
  }
  return String(v);
}

export async function parseVocabWorkbook(data: ArrayBuffer | Buffer): Promise<{ rows: VocabRow[]; skipped: SkippedRow[] }> {
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(data as ArrayBuffer);
  const ws = wb.worksheets[0];
  if (!ws) throw new Error("File Excel không có trang tính nào.");
  let headerRow = 0;
  const col: Partial<Record<ColKey, number>> = {};
  ws.eachRow((row, n) => {
    if (headerRow) return;
    const cells = (row.values as unknown[]).map((v) => (cellText(v) ?? "").trim().toLowerCase());
    const found = (Object.keys(VOCAB_COLUMNS) as ColKey[]).map((k) => [k, cells.findIndex((c) => (VOCAB_COLUMNS[k] as readonly string[]).includes(c))] as const);
    if (["word", "ipa", "pos", "level", "meaning"].every((k) => (found.find(([x]) => x === k)?.[1] ?? -1) > 0)) {
      headerRow = n;
      for (const [k, i] of found) if (i > 0) col[k] = i;
    }
  });
  if (!headerRow) throw new Error("Không tìm thấy dòng tiêu đề (cần các cột: Từ vựng, Phiên âm, Loại từ, Trình độ, Nghĩa tiếng Việt).");
  const rows: VocabRow[] = [];
  const skipped: SkippedRow[] = [];
  ws.eachRow((r, n) => {
    if (n <= headerRow) return;
    const get = (k: ColKey) => (col[k] ? cellText(r.getCell(col[k]!).value) : null);
    const raw = { no: get("no"), word: get("word"), ipa: get("ipa"), pos: get("pos"), level: get("level"), meaning: get("meaning"), ipaUs: get("ipaUs"), definitionEn: get("definitionEn"), example: get("example"), exampleVi: get("exampleVi") };
    if (!raw.word && !raw.ipa && !raw.meaning) return;
    const res = normalizeRow(raw);
    if (res.ok) rows.push(res.row);
    else skipped.push({ line: n, no: raw.no ?? "", word: raw.word ?? "", ipa: raw.ipa ?? "", pos: raw.pos ?? "", level: raw.level ?? "", meaning: raw.meaning ?? "", reason: res.reason });
  });
  return { rows, skipped };
}

function styleHeader(ws: ExcelJS.Worksheet) {
  const h = ws.getRow(1);
  h.font = { bold: true, color: { argb: "FFFFFFFF" } };
  h.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1E40AF" } };
  ws.views = [{ state: "frozen", ySplit: 1 }];
  ws.autoFilter = { from: { row: 1, column: 1 }, to: { row: 1, column: ws.columnCount } };
}

export type ExportEntry = {
  headword: string; partOfSpeech: string; ipaUk: string; ipaUs: string | null; cefr: string | null; meaningVi: string;
  definitionEn: string | null; example: string | null; exampleVi: string | null; reviewed: boolean; source: string | null;
};

/** Xuất từ điển – cùng định dạng cột với file nhập để giáo viên sửa rồi nhập lại. */
export async function exportVocabWorkbook(entries: ExportEntry[]): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "EduLingua 6–9";
  const ws = wb.addWorksheet("Từ vựng");
  ws.columns = [
    { header: "STT", key: "no", width: 6 },
    { header: "Từ vựng", key: "headword", width: 18 },
    { header: "Phiên âm", key: "ipaUk", width: 22 },
    { header: "IPA Anh-Mỹ", key: "ipaUs", width: 22 },
    { header: "Loại từ", key: "partOfSpeech", width: 12 },
    { header: "Trình độ", key: "cefr", width: 9 },
    { header: "Nghĩa tiếng Việt", key: "meaningVi", width: 34 },
    { header: "Định nghĩa tiếng Anh", key: "definitionEn", width: 40 },
    { header: "Câu ví dụ", key: "example", width: 40 },
    { header: "Nghĩa câu ví dụ", key: "exampleVi", width: 40 },
    { header: "Đã duyệt", key: "reviewed", width: 9 },
    { header: "Nguồn", key: "source", width: 14 },
    { header: "Loại từ (tiếng Việt)", key: "posVi", width: 20 },
  ];
  entries.forEach((e, i) =>
    ws.addRow({ ...e, no: i + 1, reviewed: e.reviewed ? "Có" : "Chưa", source: e.source ?? "Biên soạn", posVi: posLabel(e.partOfSpeech), cefr: e.cefr ?? "" }),
  );
  styleHeader(ws);
  ws.getColumn("meaningVi").alignment = { wrapText: true, vertical: "top" };
  return Buffer.from(await wb.xlsx.writeBuffer());
}

/** Danh sách dòng lỗi để giáo viên sửa – giữ nguyên dữ liệu gốc, KHÔNG tự đoán phần thiếu. */
export async function exportSkippedWorkbook(skipped: SkippedRow[], sourceName: string): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet("Dòng lỗi cần sửa");
  ws.columns = [
    { header: "Dòng trong file", key: "line", width: 10 },
    { header: "STT", key: "no", width: 8 },
    { header: "Từ vựng", key: "word", width: 16 },
    { header: "Phiên âm", key: "ipa", width: 18 },
    { header: "Loại từ", key: "pos", width: 12 },
    { header: "Trình độ", key: "level", width: 28 },
    { header: "Nghĩa tiếng Việt", key: "meaning", width: 24 },
    { header: "Lý do bỏ qua", key: "reason", width: 26 },
    { header: "Giáo viên sửa: Từ vựng", key: "fixWord", width: 18 },
    { header: "Phiên âm", key: "fixIpa", width: 18 },
    { header: "Loại từ", key: "fixPos", width: 12 },
    { header: "Trình độ", key: "fixLevel", width: 10 },
    { header: "Nghĩa tiếng Việt", key: "fixMeaning", width: 24 },
  ];
  skipped.forEach((s) => ws.addRow(s));
  styleHeader(ws);
  const note = wb.addWorksheet("Hướng dẫn");
  note.addRow([`Các dòng dưới đây trong file "${sourceName}" bị bỏ qua khi nhập vì thiếu hoặc lệch dữ liệu.`]);
  note.addRow(["Hệ thống KHÔNG tự đoán phần thiếu. Thầy cô điền các cột 'Giáo viên sửa', rồi chép vào file gốc (hoặc thêm từ trên trang Quản lý từ vựng) và nhập lại."]);
  note.getColumn(1).width = 120;
  return Buffer.from(await wb.xlsx.writeBuffer());
}
