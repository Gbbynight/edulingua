import { describe, expect, it } from "vitest";
import { lit, placementBankInsertSql } from "@/server/db/placement-bank-sql";
import { PLACEMENT_GROUPS, PLACEMENT_ITEMS } from "@/server/db/seed-data/placement-items";

describe("SQL nạp ngân hàng câu đầu vào cho Supabase", () => {
  it("chuỗi được thoát dấu nháy đúng chuẩn PostgreSQL", () => {
    expect(lit("Tom's book")).toBe("'Tom''s book'");
    expect(lit(null)).toBe("NULL");
    expect(() => lit("a\u0000b")).toThrow();
  });
  it("đủ 8 bài đọc/nghe và 72 câu, đều CHỜ DUYỆT, không ghi đè dữ liệu đã có", () => {
    const [g, i] = placementBankInsertSql();
    expect(g.split("\n").filter((l) => l.startsWith("  (")).length).toBe(PLACEMENT_GROUPS.length);
    expect(i.split("\n").filter((l) => l.startsWith("  (")).length).toBe(PLACEMENT_ITEMS.length);
    expect(PLACEMENT_ITEMS).toHaveLength(72);
    expect(i.match(/'IN_REVIEW', 'AI_DRAFT'\)/g)).toHaveLength(72);
    for (const s of [g, i]) {
      expect(s.trimEnd().endsWith("ON CONFLICT DO NOTHING;")).toBe(true);
      expect(s).not.toMatch(/\b(DELETE|UPDATE|DROP|TRUNCATE)\b/);
    }
  });
});
