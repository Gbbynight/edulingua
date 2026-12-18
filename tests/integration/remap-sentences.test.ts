import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import { buildSentenceRemap } from "@/lib/sentence-remap";
import { remapSentences, readSplitVersion, SPLIT_VERSION_KEY } from "@/server/db/remap-sentences";

/**
 * v0.8.11 – đổi quy tắc tách câu (gộp lời dẫn thoại) KHÔNG làm lệch hay mất bản dịch, tiến độ, bản ghi đã có.
 * Dữ liệu "cũ" được dựng đúng như production trước v0.8.11: chỉ số theo quy tắc tách câu v1.
 */
let db: DB;
let green = "";
let lighthouse = "";
let student = "";
let teacher = "";
const q = async <T,>(s: ReturnType<typeof sql>) => (await db.execute(s)).rows as T[];

async function makeV1Data() {
  await db.execute(sql`delete from story_translations`);
  await db.execute(sql`delete from app_settings where key = ${SPLIT_VERSION_KEY}`);
  for (const [id, slug] of [[green, "green-eco-market"], [lighthouse, "the-secret-of-the-lighthouse"]] as const) {
    const body = (await q<{ body: string }>(sql`select body from stories where slug = ${slug}`))[0].body;
    const m = buildSentenceRemap(body);
    for (const [i, text] of m.oldTexts.entries()) {
      await db.execute(sql`insert into story_translations (story_id, sentence_index, source_text, text_vi, status, origin, approved_by, approved_at)
        values (${id}, ${i}, ${text}, ${`vi-${i}`}, 'APPROVED', 'seed', ${teacher}, now())`);
    }
  }
  const gm = buildSentenceRemap((await q<{ body: string }>(sql`select body from stories where slug = 'green-eco-market'`))[0].body);
  // Học sinh đã xem mọi câu trừ câu cũ 16 (lời dẫn "he shouted…"), đã nghe 0–5
  const read = gm.oldTexts.map((_, i) => i).filter((i) => i !== 16);
  await db.execute(sql`insert into story_progress (user_id, story_id, sentences_read, sentences_listened, total_sentences, opened_at, seconds_spent)
    values (${student}, ${green}, ${`{${read.join(",")}}`}::integer[], '{0,1,2,3,4,5}'::integer[], ${gm.oldCount}, now(), 300)
    on conflict (user_id, story_id) do update set sentences_read = excluded.sentences_read, sentences_listened = excluded.sentences_listened, total_sentences = excluded.total_sentences`);
  await db.execute(sql`delete from story_recordings`);
  await db.execute(sql`insert into story_recordings (user_id, story_id, sentence_index, target_text, file_path, size_bytes)
    values (${student}, ${green}, 20, ${gm.oldTexts[20]}, 'recordings/x.bin', 10), (${student}, ${green}, 3, ${gm.oldTexts[3]}, 'recordings/y.bin', 10)`);
}

beforeAll(async () => {
  db = await freshDatabase();
  green = (await q<{ id: string }>(sql`select id from stories where slug = 'green-eco-market'`))[0].id;
  lighthouse = (await q<{ id: string }>(sql`select id from stories where slug = 'the-secret-of-the-lighthouse'`))[0].id;
  student = (await q<{ id: string }>(sql`select id from users where role = 'STUDENT' order by email limit 1`))[0].id;
  teacher = (await q<{ id: string }>(sql`select id from users where role = 'TEACHER' order by email limit 1`))[0].id;
}, 120_000);
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Chuyển chỉ số câu sang quy tắc tách câu v2", () => {
  it("CSDL mới nạp học liệu mẫu đã theo chỉ số mới → không động vào bản dịch", async () => {
    const before = await q<{ i: number; t: string }>(sql`select sentence_index i, text_vi t from story_translations where story_id = ${green} order by 1`);
    expect(before).toHaveLength(21);
    const r = await remapSentences(db);
    expect(r.stories.find((s) => s.slug === "green-eco-market")!.skipped).toBeTruthy();
    expect(await q(sql`select sentence_index i, text_vi t from story_translations where story_id = ${green} order by 1`)).toEqual(before);
    expect(await readSplitVersion(db)).toBe(2);
  });

  it("xem trước (dry-run) báo đúng mà KHÔNG ghi gì", async () => {
    await makeV1Data();
    const snap = async () => q(sql`select (select md5(string_agg(t::text, '|' order by t::text)) from story_translations t) a,
      (select md5(string_agg(p::text, '|' order by p::text)) from story_progress p) b, (select md5(string_agg(r::text, '|' order by r::text)) from story_recordings r) c,
      (select count(*) from app_settings where key = ${SPLIT_VERSION_KEY}) d, (select count(*) from audit_logs where action = 'content.sentence_remap') e`);
    const before = await snap();
    const r = await remapSentences(db, { dryRun: true });
    expect(r.stories.map((s) => [s.slug, s.oldCount, s.newCount])).toEqual([["green-eco-market", 22, 21], ["the-secret-of-the-lighthouse", 27, 26]]);
    expect(r.stories[0].translations).toEqual({ merged: 1, shifted: 5, keptApproved: 1, needsReview: 0 });
    expect(await snap()).toEqual(before);
  });

  it("chuyển thật: gộp bản dịch, lùi chỉ số, giữ trạng thái duyệt; tiến độ & bản ghi theo câu mới", async () => {
    const r = await remapSentences(db);
    expect(r.alreadyDone).toBe(false);
    const tr = await q<{ i: number; t: string; s: string; src: string }>(sql`select sentence_index i, text_vi t, status s, source_text src from story_translations where story_id = ${green} order by 1`);
    expect(tr).toHaveLength(21);
    expect(tr[14]).toMatchObject({ i: 14, t: "vi-14" });
    expect(tr[15]).toMatchObject({ i: 15, t: "vi-15 vi-16", s: "APPROVED", src: '"Reduce, reuse, recycle!" he shouted with a big smile.' });
    expect(tr[20]).toMatchObject({ i: 20, t: "vi-21", s: "APPROVED" });
    const lh = await q<{ i: number; t: string; src: string }>(sql`select sentence_index i, text_vi t, source_text src from story_translations where story_id = ${lighthouse} order by 1`);
    expect(lh).toHaveLength(26);
    expect(lh[5]).toMatchObject({ t: "vi-5 vi-6", src: '"Should we go inside?" Tuan asked nervously.' });
    // Tiến độ: câu mới 15 = câu cũ 15+16; câu cũ 16 chưa xem → câu mới 15 chưa tính là đã xem
    const [p] = await q<{ read: number[]; listened: number[]; total: number; secs: number }>(
      sql`select sentences_read read, sentences_listened listened, total_sentences total, seconds_spent secs from story_progress where user_id = ${student} and story_id = ${green}`,
    );
    expect(p.total).toBe(21);
    expect(p.read).toEqual([...Array(21).keys()].filter((i) => i !== 15));
    expect(p.listened).toEqual([0, 1, 2, 3, 4, 5]);
    expect(p.secs).toBe(300);
    const recs = await q<{ i: number; f: string }>(sql`select sentence_index i, file_path f from story_recordings order by file_path`);
    expect(recs).toEqual([{ i: 19, f: "recordings/x.bin" }, { i: 3, f: "recordings/y.bin" }]);
    expect(await readSplitVersion(db)).toBe(2);
    // 1 dòng của lần chạy trên CSDL mới (ca đầu) + 1 dòng lần chuyển thật này
    expect(await q(sql`select count(*)::int n from audit_logs where action = 'content.sentence_remap'`)).toEqual([{ n: 2 }]);
    // Học sinh thấy bản dịch câu gộp đúng chỗ
    const story = await import("@/server/services/story.service");
    const reader = await story.getStoryForReader(db, { id: student, role: "STUDENT" }, "green-eco-market");
    expect(reader.translations.find((t) => t.index === 15)?.textVi).toBe("vi-15 vi-16");
  });

  it("chạy lại → không làm gì (đã chuyển)", async () => {
    const before = await q(sql`select md5(string_agg(t::text, '|' order by t::text)) h from story_translations t`);
    const r = await remapSentences(db);
    expect(r.alreadyDone).toBe(true);
    expect(await q(sql`select md5(string_agg(t::text, '|' order by t::text)) h from story_translations t`)).toEqual(before);
  });

  it("một phần chưa duyệt, hoặc câu gốc đã bị sửa → bản gộp phải DUYỆT LẠI", async () => {
    await makeV1Data();
    await db.execute(sql`update story_translations set status = 'DRAFT', approved_by = null, approved_at = null where story_id = ${green} and sentence_index = 16`);
    await db.execute(sql`update story_translations set source_text = 'Should we go?' where story_id = ${lighthouse} and sentence_index = 5`);
    const r = await remapSentences(db);
    expect(r.stories.map((s) => s.translations.needsReview)).toEqual([1, 1]);
    const [g] = await q<{ s: string }>(sql`select status s from story_translations where story_id = ${green} and sentence_index = 15`);
    expect(g.s).toBe("DRAFT");
    const sync = await import("@/server/services/story-sync.service");
    const { parseStory } = await import("@/lib/story-text");
    const body = (await q<{ body: string }>(sql`select body from stories where id = ${lighthouse}`))[0].body;
    const t = (await sync.getTranslations(db, lighthouse, parseStory(body).sentences)).find((x) => x.index === 5)!;
    expect(t.stale).toBe(true);
  });
});
