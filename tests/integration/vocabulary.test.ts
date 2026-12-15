import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import OXFORD from "@/server/db/seed-data/oxford3000.json";

let db: DB;
let dict: typeof import("@/server/services/dictionary.service");

beforeAll(async () => {
  db = await freshDatabase();
  dict = await import("@/server/services/dictionary.service");
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

describe("Từ điển – bộ Oxford 3000", () => {
  it("đã nạp ~3.000 từ, mọi mục có CEFR, chờ rà soát", async () => {
    expect(OXFORD.length).toBe(2997);
    const { total } = await dict.dictionaryStats(db);
    expect(total).toBeGreaterThanOrEqual(2990);
    const r = await db.execute(sql`select count(*)::int n, count(*) filter (where cefr is null)::int no_cefr, count(*) filter (where source = 'oxford3000' and reviewed)::int reviewed from dictionary_entries where source = 'oxford3000'`);
    expect(r.rows[0]).toMatchObject({ no_cefr: 0, reviewed: 0 });
  });

  it("tra từ: dữ liệu Oxford hiển thị IPA, loại từ, CEFR, nghĩa", async () => {
    const [kitchen] = await dict.searchDictionary(db, "kitchen");
    expect(kitchen).toMatchObject({ headword: "kitchen", ipaUk: "/ˈkɪtʃ.ən/", ipaUs: null, partOfSpeech: "n.", cefr: "A1", meaningVi: "nhà bếp", definitionEn: null });
    const last = await dict.searchDictionary(db, "last");
    expect(last.some((e) => e.headword === "last")).toBe(true); // last1 → last
  });

  it("từ đã có trong bộ biên soạn: giữ định nghĩa & ví dụ, chỉ bổ sung CEFR, không tạo trùng", async () => {
    const rows = (await dict.searchDictionary(db, "teacher")).filter((e) => e.headword === "teacher");
    expect(rows).toHaveLength(1);
    expect(rows[0].source).toBeNull();
    expect(rows[0].example).toContain("patient");
    expect(rows[0].cefr).toBe("A1");
  });

  it("nhập lại cùng file: không tạo bản trùng (cập nhật)", async () => {
    const before = (await dict.dictionaryStats(db)).total;
    const r = await dict.importVocabulary(db, OXFORD as never, "oxford3000");
    expect(r.inserted).toBe(0);
    expect(r.updated).toBeGreaterThan(2800);
    expect((await dict.dictionaryStats(db)).total).toBe(before);
  });
});
