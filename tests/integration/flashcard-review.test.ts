import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

/** Hồi quy v0.8.7: ghi kết quả ôn flashcard an toàn khi gửi trùng, gửi muộn (ngoại tuyến) và đồng thời. */
let db: DB;
let dict: typeof import("@/server/services/dictionary.service");
let uid = "";
const entries: string[] = [];
const state = async (entryId: string) =>
  (await db.execute(sql`select stage, last_reviewed_at from notebook_entries where user_id = ${uid} and entry_id = ${entryId}`)).rows[0] as { stage: number; last_reviewed_at: Date | null };
const acts = async () => ((await db.execute(sql`select count(*)::int n from learning_activities where user_id = ${uid} and kind like 'flashcard.%'`)).rows[0] as { n: number }).n;

beforeAll(async () => {
  db = await freshDatabase();
  dict = await import("@/server/services/dictionary.service");
  uid = ((await db.execute(sql`select id from users where email = 'hs.baokhang@edulingua.local'`)).rows[0] as { id: string }).id;
  for (const r of (await db.execute(sql`select id from dictionary_entries order by headword limit 4`)).rows as { id: string }[]) {
    entries.push(r.id);
    await dict.saveToNotebook(db, uid, r.id);
  }
}, 120_000);
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Ôn flashcard – ghi kết quả", () => {
  it("gửi lại cùng một kết quả (mạng chập chờn) → chỉ áp dụng 1 lần", async () => {
    const e = entries[0];
    const at = new Date(Date.now() - 60_000);
    const before = await acts();
    const a = await dict.reviewNotebookEntry(db, uid, e, true, at);
    const b = await dict.reviewNotebookEntry(db, uid, e, true, at);
    expect(a.applied).toBe(true);
    expect(b.applied).toBe(false);
    expect((await state(e)).stage).toBe(1);
    expect((await acts()) - before).toBe(1);
  });

  it("kết quả cũ (lưu tạm ngoại tuyến) đến SAU kết quả mới hơn → không ghi đè", async () => {
    const e = entries[1];
    const newer = new Date(Date.now() - 10_000);
    const older = new Date(Date.now() - 600_000);
    await dict.reviewNotebookEntry(db, uid, e, true, newer);
    const r = await dict.reviewNotebookEntry(db, uid, e, false, older);
    expect(r.applied).toBe(false);
    const s = await state(e);
    expect(s.stage).toBe(1); // không bị đặt lại về 0 bởi kết quả cũ "chưa nhớ"
    expect(new Date(s.last_reviewed_at!).getTime()).toBe(newer.getTime());
  });

  it("lịch ôn tính từ thời điểm ôn thật (ngoại tuyến), không muộn hơn hiện tại", async () => {
    const e = entries[2];
    const at = new Date(Date.now() - 2 * 86_400_000);
    const r = await dict.reviewNotebookEntry(db, uid, e, true, at);
    expect(r.nextReviewAt.getTime()).toBe(at.getTime() + 3 * 86_400_000); // bậc 1 = 3 ngày
    const future = await dict.reviewNotebookEntry(db, uid, entries[3], true, new Date(Date.now() + 3600_000));
    expect(future.nextReviewAt.getTime()).toBeLessThanOrEqual(Date.now() + 3 * 86_400_000 + 1000);
  });

  it("hai yêu cầu cùng thẻ, cùng thời điểm gửi đồng thời → bậc chỉ tăng 1", async () => {
    const e = entries[0];
    const before = (await state(e)).stage;
    const at = new Date(Date.now() - 1000);
    const rs = await Promise.all([dict.reviewNotebookEntry(db, uid, e, true, at), dict.reviewNotebookEntry(db, uid, e, true, at), dict.reviewNotebookEntry(db, uid, e, true, at)]);
    expect(rs.filter((r) => r.applied)).toHaveLength(1);
    expect((await state(e)).stage).toBe(before + 1);
  });
});
