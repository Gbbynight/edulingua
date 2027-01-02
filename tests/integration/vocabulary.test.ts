import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import ExcelJS from "exceljs";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import OXFORD from "@/server/db/seed-data/oxford3000.json";
import MIND_MAP_WORDS from "@/server/db/seed-data/mind-map-words.json";
import { DICTIONARY_SEED } from "@/server/db/seed-data/dictionary";

let db: DB;
let dict: typeof import("@/server/services/dictionary.service");
let admin: typeof import("@/server/services/vocab-admin.service");
const ids: Record<string, string> = {};
const T = () => ({ id: ids["gv.lananh"], role: "TEACHER" as const });
const A = () => ({ id: ids["admin"], role: "ADMIN" as const });
const S = () => ({ id: ids["hs.minhanh"], role: "STUDENT" as const });
const browse = (o: Record<string, unknown>) => dict.browseDictionary(db, { q: "", dir: "en", cefr: [], page: 1, pageSize: 20, ...o } as never);

beforeAll(async () => {
  db = await freshDatabase();
  dict = await import("@/server/services/dictionary.service");
  admin = await import("@/server/services/vocab-admin.service");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

describe("Đối soát dữ liệu bộ từ", () => {
  it("số mục: 125 biên soạn + 2.902 Oxford + từ của mind map; 2 dòng trùng hoàn toàn trong file được gộp", async () => {
    expect(OXFORD.length).toBe(2997);
    const keys = new Set(OXFORD.map((r) => `${r.headword.toLowerCase()}|${r.pos}`));
    expect(keys.size).toBe(2995); // modern (adj.) ×2, used (adj.) ×2
    const r = await db.execute(sql`select count(*) filter (where source is null)::int curated, count(*) filter (where source = 'oxford3000')::int ox, count(*) filter (where cefr is null)::int no_cefr from dictionary_entries`);
    expect(r.rows[0]).toEqual({ curated: DICTIONARY_SEED.length, ox: 2902, no_cefr: 12 + MIND_MAP_WORDS.length });
  });

  it("từ đã có trong bộ biên soạn nhưng Oxford có thêm từ loại/nghĩa → vẫn giữ cả hai (không mất nghĩa)", async () => {
    const patient = (await dict.searchDictionary(db, "patient")).filter((e) => e.headword === "patient");
    expect(patient.map((e) => e.partOfSpeech).sort()).toEqual(["adjective", "n., adj."]);
    expect(patient.find((e) => e.source === "oxford3000")?.meaningVi).toContain("bệnh nhân");
    const teacher = (await dict.searchDictionary(db, "teacher")).filter((e) => e.headword === "teacher");
    expect(teacher).toHaveLength(1); // trùng hoàn toàn từ loại → chỉ bổ sung CEFR
    expect(teacher[0]).toMatchObject({ source: null, cefr: "A1" });
    expect(teacher[0].example).toContain("patient");
  });

  it("nhập lại cùng dữ liệu: không thêm, không ghi đè; khác biệt được báo lại", async () => {
    const before = (await dict.dictionaryStats(db)).total;
    const r = await dict.importVocabulary(db, OXFORD as never, "oxford3000");
    expect(r).toMatchObject({ inserted: 0, filled: 0 });
    expect(r.conflicts).toEqual([{ headword: "three", pos: "number", field: "meaningVi", current: "số ba", incoming: "ba" }]);
    expect((await dict.dictionaryStats(db)).total).toBe(before);
    const [three] = (await dict.searchDictionary(db, "three")).filter((e) => e.headword === "three");
    expect(three.meaningVi).toBe("số ba");
  });
});

describe("Tra & duyệt từ điển", () => {
  it("lọc CEFR, từ loại, phân trang", async () => {
    const a1 = await browse({ cefr: ["A1"] });
    expect(a1.total).toBeGreaterThan(800);
    expect(a1.results).toHaveLength(20);
    expect(a1.hasMore).toBe(true);
    expect(a1.results.every((e) => e.cefr === "A1")).toBe(true);
    const p2 = await browse({ cefr: ["A1"], page: 2 });
    expect(p2.results[0].id).not.toBe(a1.results[0].id);
    const verbs = await browse({ pos: "v", q: "go" });
    expect(verbs.results.some((e) => e.headword === "go")).toBe(true);
    expect(verbs.results.every((e) => /v\.|verb/.test(e.partOfSpeech))).toBe(true);
    const nouns = await browse({ pos: "n", q: "number" });
    expect(nouns.results.every((e) => !/^number$/.test(e.partOfSpeech))).toBe(true);
  });
  it("Việt – Anh có dấu và không dấu", async () => {
    const r1 = await browse({ dir: "vi", q: "nhà bếp" });
    const r2 = await browse({ dir: "vi", q: "nha bep" });
    expect(r1.results.map((e) => e.headword)).toContain("kitchen");
    expect(r2.results.map((e) => e.headword)).toContain("kitchen");
  });
  it("gợi ý khi gõ: tối đa 8, ưu tiên khớp đúng", async () => {
    const s = await dict.suggestWords(db, "env");
    expect(s.length).toBeLessThanOrEqual(8);
    expect(s[0].headword.startsWith("env")).toBe(true);
    expect((await dict.suggestWords(db, "go"))[0].headword).toBe("go");
  });
});

describe("Tìm mục từ điển theo từ (trang bảng âm)", () => {
  it("khớp cả từ, ưu tiên mục do nhóm biên soạn, từ không có thì bỏ qua, danh sách rỗng không lỗi", async () => {
    const m = await dict.entriesByHeadword(db, ["fish", "teacher", "khong-co-tu-nay"]);
    expect([...m.keys()].sort()).toEqual(["fish", "teacher"]);
    expect(m.get("fish")!.headword).toBe("fish");
    // Bộ từ Oxford không có phiên âm Anh – Mỹ; có ipaUs nghĩa là lấy đúng mục của nhóm biên soạn
    expect(m.get("teacher")!.ipaUs).toBeTruthy();
    expect((await dict.entriesByHeadword(db, [])).size).toBe(0);
  });
});

describe("Quản lý học liệu", () => {
  it("phân quyền: học sinh không quản lý, giáo viên không duyệt", async () => {
    await expect(admin.listVocabulary(db, S(), { q: "", page: 1, pageSize: 10 } as never)).rejects.toMatchObject({ status: 403 });
    const [e] = await dict.searchDictionary(db, "kitchen");
    await expect(admin.reviewVocabEntry(db, T(), e.id, true)).rejects.toMatchObject({ status: 403 });
  });

  it("thêm từ, chống trùng, sửa, duyệt; GV sửa mục đã duyệt → về chờ duyệt; nhật ký ghi thay đổi", async () => {
    const e = await admin.createVocabEntry(db, T(), { headword: "homeroom", partOfSpeech: "n.", ipaUk: "/ˈhəʊmruːm/", ipaUs: null, meaningVi: "lớp sinh hoạt chủ nhiệm", definitionEn: null, example: null, exampleVi: null, cefr: null });
    expect(e).toMatchObject({ reviewed: false, source: "manual" });
    await expect(admin.createVocabEntry(db, T(), { headword: "Homeroom", partOfSpeech: "n.", ipaUk: "/x/", ipaUs: null, meaningVi: "x", definitionEn: null, example: null, exampleVi: null, cefr: null })).rejects.toMatchObject({ status: 409 });
    await admin.reviewVocabEntry(db, A(), e.id, true);
    const u = await admin.updateVocabEntry(db, T(), e.id, { example: "We meet in homeroom every Monday.", exampleVi: "Chúng em sinh hoạt lớp mỗi thứ Hai." });
    expect(u).toMatchObject({ reviewed: false, example: "We meet in homeroom every Monday." });
    const a = await admin.updateVocabEntry(db, A(), e.id, { cefr: "B1" });
    expect(a.reviewed).toBe(false);
    await admin.reviewVocabEntry(db, A(), e.id, true);
    const kept = await admin.updateVocabEntry(db, A(), e.id, { definitionEn: "a class where students meet their form teacher" });
    expect(kept.reviewed).toBe(true); // quản trị viên sửa không làm mất trạng thái duyệt
    const log = await db.execute(sql`select action, meta from audit_logs where subject like 'homeroom%' order by created_at`);
    expect(log.rows.map((x) => (x as { action: string }).action)).toEqual(["vocab.create", "vocab.approve", "vocab.update", "vocab.update", "vocab.approve", "vocab.update"]);
    expect(JSON.stringify((log.rows[2] as { meta: unknown }).meta)).toContain("reviewReset");
  });

  it("lọc thiếu dữ liệu / chưa duyệt & tỷ lệ hoàn thiện", async () => {
    const miss = await admin.listVocabulary(db, T(), { q: "", missing: "definition", page: 1, pageSize: 5 } as never);
    expect(miss.total).toBeGreaterThan(2800);
    const rev = await admin.listVocabulary(db, T(), { q: "", reviewed: "yes", page: 1, pageSize: 5 } as never);
    expect(rev.rows.map((r) => r.headword)).toContain("homeroom");
    const st = await admin.vocabularyStats(db);
    expect(st.total).toBe(3028 + MIND_MAP_WORDS.length);
    expect(st.counts.reviewed).toBe(1);
    expect(st.percent.cefr).toBeGreaterThan(85);
    expect(st.counts.cefr).toBe(st.total - 12 - MIND_MAP_WORDS.length); // 12 từ biên soạn và từ của mind map không thuộc Oxford 3000
  });

  it("xuất Excel rồi nhập lại: không trùng, không ghi đè; file có thêm định nghĩa → chỉ điền ô trống", async () => {
    const before = (await dict.dictionaryStats(db)).total;
    const { buffer, count } = await admin.exportVocabulary(db, T(), { q: "kitchen" } as never);
    expect(count).toBe(1);
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(buffer as never);
    const ws = wb.worksheets[0];
    expect(ws.getRow(1).getCell(8).value).toBe("Định nghĩa tiếng Anh");
    ws.getRow(2).getCell(8).value = "a room where food is cooked";
    ws.getRow(2).getCell(7).value = "phòng bếp (sửa thử)";
    const r = await admin.importVocabularyFile(db, T(), Buffer.from(await wb.xlsx.writeBuffer()));
    expect(r).toMatchObject({ inserted: 0, filled: 1, conflictCount: 1 });
    const [k] = (await dict.searchDictionary(db, "kitchen")).filter((e) => e.headword === "kitchen");
    expect(k).toMatchObject({ definitionEn: "a room where food is cooked", meaningVi: "nhà bếp" });
    expect((await dict.dictionaryStats(db)).total).toBe(before);
    await expect(admin.importVocabularyFile(db, T(), Buffer.from("not excel"))).rejects.toMatchObject({ status: 422 });
  });
});
