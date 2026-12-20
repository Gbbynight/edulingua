/**
 * Câu lệnh SQL nạp ngân hàng câu kiểm tra đầu vào (v0.10.1) cho Supabase SQL Editor.
 * Giống hệt `update-content` (thêm mới, trạng thái CHỜ DUYỆT, ON CONFLICT DO NOTHING – không ghi đè, không xóa).
 * Chỉ đọc dữ liệu mẫu trong mã nguồn; không kết nối CSDL.
 */
import { PLACEMENT_GROUPS, PLACEMENT_ITEMS } from "./seed-data/placement-items";

/** Chuỗi SQL an toàn (standard_conforming_strings = on – mặc định của PostgreSQL). */
export function lit(v: string | null | undefined): string {
  if (v === null || v === undefined) return "NULL";
  if (v.includes("\u0000")) throw new Error("Ký tự NUL không hợp lệ trong dữ liệu");
  return `'${v.replace(/'/g, "''")}'`;
}
const json = (v: unknown) => (v === null || v === undefined ? "NULL" : `${lit(JSON.stringify(v))}::jsonb`);
const int = (n: number) => {
  if (!Number.isInteger(n)) throw new Error(`Không phải số nguyên: ${n}`);
  return String(n);
};

export function placementBankInsertSql(): string[] {
  const out: string[] = [];
  out.push(
    `INSERT INTO "placement_bank_groups" ("key", "grade", "skill", "difficulty", "title", "instructions", "passage", "transcript") VALUES\n` +
      PLACEMENT_GROUPS.map((g) => `  (${lit(g.key)}, ${int(g.grade)}, ${lit(g.skill)}, ${int(g.difficulty)}, ${lit(g.title)}, ${lit(g.instructions)}, ${lit(g.passage)}, ${lit(g.transcript)})`).join(",\n") +
      `\nON CONFLICT DO NOTHING;`,
  );
  out.push(
    `INSERT INTO "placement_bank_items" ("code", "grade", "skill", "difficulty", "kind", "prompt", "options", "answer", "explanation_vi", "group_key", "status", "source") VALUES\n` +
      PLACEMENT_ITEMS.map(
        (i) =>
          `  (${lit(i.code)}, ${int(i.grade)}, ${lit(i.skill)}, ${int(i.difficulty)}, ${lit(i.kind)}, ${lit(i.prompt)}, ${json(i.options ?? null)}, ${json(i.answer)}, ${lit(i.explanationVi)}, ${lit(i.groupKey)}, 'IN_REVIEW', 'AI_DRAFT')`,
      ).join(",\n") +
      `\nON CONFLICT DO NOTHING;`,
  );
  return out;
}
