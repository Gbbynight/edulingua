import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import MIND_MAP_WORDS from "@/server/db/seed-data/mind-map-words.json";
import type { VocabRow } from "@/lib/vocab-import";
import { importVocabulary } from "@/server/db/vocab-import";

let db: DB;
beforeAll(async () => { db = await freshDatabase(); });
afterAll(async () => { await (await import("@/server/db/client")).closeDb(); });

describe("từ của mind map trong Từ điển", () => {
  it("giáo viên đổi từ loại hoặc đã tự thêm từ đó: nhập lại không tạo mục thứ hai", async () => {
    await db.execute(sql`update dictionary_entries set part_of_speech = 'v., n.', edited_at = now() where headword = 'bully'`);
    await db.execute(sql`update dictionary_entries set part_of_speech = 'noun', source = 'manual', meaning_vi = 'bãi rác lớn' where headword = 'landfill'`);
    const r = await importVocabulary(db, MIND_MAP_WORDS as VocabRow[], "mind-map", { skipStaffEdited: true, skipCovered: true });
    expect([r.inserted, r.filled]).toEqual([0, 0]);
    const rows = (await db.execute(sql`select headword, meaning_vi from dictionary_entries where headword in ('bully', 'landfill') order by 1`)).rows;
    expect(rows).toHaveLength(2);
    expect(rows[1]).toMatchObject({ meaning_vi: "bãi rác lớn" });
  });
});
