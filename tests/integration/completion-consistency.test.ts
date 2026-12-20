import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import ExcelJS from "exceljs";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

/** Hồi quy v0.8.7: tiêu chí hoàn thành truyện GIỐNG NHAU ở học sinh, giáo viên, API và Excel. */
let db: DB;
let story: typeof import("@/server/services/story.service");
let ex: typeof import("@/server/services/story-exercise.service");
const ids: Record<string, string> = {};
let cls = "";
const STUDENT = "hs.minhanh";

async function views(slug: string) {
  const sid = ((await db.execute(sql`select id from stories where slug = ${slug}`)).rows[0] as { id: string }).id;
  const list = await story.listStoriesFor(db, { id: ids[STUDENT], role: "STUDENT" });
  const fromStudent = list.find((s) => s.slug === slug)!.progress?.completed ?? false;
  const fromDetail = (await ex.studentStoryDetail(db, ids["gv.lananh"], cls, ids[STUDENT], slug)).summary.completed;
  const rep = await ex.classStoryReport(db, ids["gv.lananh"], cls);
  const fromReport = rep.students.find((s) => s.id === ids[STUDENT])!.stories[sid].completed;
  const { buffer } = await ex.exportClassStoryReport(db, { id: ids["gv.lananh"], fullName: "GV" }, cls);
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.load(buffer as never);
  let fromExcel: boolean | null = null;
  wb.getWorksheet("Kết quả đọc truyện")!.eachRow((row, n) => {
    const v = row.values as unknown[];
    if (n > 4 && v[2] === list.find((s) => s.slug === slug)!.title) fromExcel = v[8] === "Có";
  });
  return { fromStudent, fromDetail, fromReport, fromExcel };
}
const completes = async (slug: string) =>
  ((await db.execute(sql`select count(*)::int n from learning_activities where user_id = ${ids[STUDENT]} and kind = 'story.complete' and resource_ref = ${slug}`)).rows[0] as { n: number }).n;
const setSeconds = (slug: string, sec: number) =>
  db.execute(sql`update story_progress p set seconds_spent = ${sec} from stories s where s.id = p.story_id and s.slug = ${slug} and p.user_id = ${ids[STUDENT]}`);

beforeAll(async () => {
  db = await freshDatabase();
  story = await import("@/server/services/story.service");
  ex = await import("@/server/services/story-exercise.service");
  for (const r of (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[]) ids[r.email.split("@")[0]] = r.id;
  cls = ((await db.execute(sql`select id from classes limit 1`)).rows[0] as { id: string }).id;
}, 120_000);
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Tiêu chí hoàn thành thống nhất", () => {
  it("truyện có bài tập: xem lướt → chưa; đủ thời gian nhưng chưa làm bài → chưa; nộp bài → hoàn thành (4 nơi giống nhau, ghi 'hoàn thành' 1 lần)", async () => {
    const slug = "the-clever-crow";
    const total = (await story.markSentenceRead(db, ids[STUDENT], slug, 0)).total;
    const r = await story.markSentences(db, ids[STUDENT], slug, Array.from({ length: total }, (_, i) => i), "view", 2);
    expect(r).toMatchObject({ viewedAll: true, completed: false });
    expect(await views(slug)).toEqual({ fromStudent: false, fromDetail: false, fromReport: false, fromExcel: false });
    await setSeconds(slug, 600);
    expect(await views(slug)).toEqual({ fromStudent: false, fromDetail: false, fromReport: false, fromExcel: false });
    const list = await story.listStoriesFor(db, { id: ids[STUDENT], role: "STUDENT" });
    expect(list.find((s) => s.slug === slug)!.progress!.missing).toEqual(["Làm và nộp bài tập"]);
    expect(await completes(slug)).toBe(0);
    await ex.submitStoryExercises(db, ids[STUDENT], slug, { answers: { c1: 1 }, retellText: "A thirsty crow found a pitcher and dropped small stones into it until the water came up and he could drink. He was clever and did not give up at all." });
    expect(await views(slug)).toEqual({ fromStudent: true, fromDetail: true, fromReport: true, fromExcel: true });
    expect(await completes(slug)).toBe(1);
    await ex.submitStoryExercises(db, ids[STUDENT], slug, { answers: { c1: 1 }, retellText: "A thirsty crow found a pitcher and dropped small stones into it until the water came up and he could drink. He was clever and did not give up at all." });
    expect(await completes(slug)).toBe(1); // không ghi lặp
  });

  it("truyện chưa có bài tập: nghe hết đọc mẫu → hoàn thành ở cả 4 nơi", async () => {
    const slug = "green-eco-market";
    await db.execute(sql`update stories set exercises = null where slug = ${slug}`);
    const total = (await story.markSentenceRead(db, ids[STUDENT], slug, 0)).total;
    expect(await views(slug)).toEqual({ fromStudent: false, fromDetail: false, fromReport: false, fromExcel: false });
    const r = await story.markSentences(db, ids[STUDENT], slug, Array.from({ length: total }, (_, i) => i), "listen", 2);
    expect(r.completed).toBe(true);
    expect(await views(slug)).toEqual({ fromStudent: true, fromDetail: true, fromReport: true, fromExcel: true });
    expect(await completes(slug)).toBe(1);
  });

  it("xem hết rồi đủ thời gian đọc (qua tín hiệu thời gian) → hoàn thành được ghi nhận ngay lúc đó", async () => {
    const slug = "the-windmill-dream";
    await db.execute(sql`update stories set exercises = null where slug = ${slug}`);
    const total = (await story.markSentenceRead(db, ids[STUDENT], slug, 0)).total;
    await story.markSentences(db, ids[STUDENT], slug, Array.from({ length: total }, (_, i) => i), "view", 2);
    expect(await completes(slug)).toBe(0);
    const d = await ex.studentStoryDetail(db, ids["gv.lananh"], cls, ids[STUDENT], slug);
    await setSeconds(slug, d.summary.stages.minReadingSeconds - 30);
    await db.execute(sql`update story_progress p set last_active_at = now() - interval '45 seconds' from stories s where s.id = p.story_id and s.slug = ${slug} and p.user_id = ${ids[STUDENT]}`);
    const t = await story.addReadingTime(db, ids[STUDENT], slug, 30);
    expect(t.completed).toBe(true);
    expect(await views(slug)).toEqual({ fromStudent: true, fromDetail: true, fromReport: true, fromExcel: true });
    expect(await completes(slug)).toBe(1);
  });
});

describe("Ghi 'hoàn thành' đồng thời", () => {
  it("5 yêu cầu song song khi đã đạt tiêu chí → chỉ 1 hoạt động story.complete", async () => {
    const slug = "the-windmill-dream";
    const sid = ((await db.execute(sql`select id from stories where slug = ${slug}`)).rows[0] as { id: string }).id;
    const other = ids["hs.baokhang"];
    await db.execute(sql`update stories set exercises = null where slug = ${slug}`);
    const total = (await story.markSentenceRead(db, other, slug, 0)).total;
    await story.markSentences(db, other, slug, Array.from({ length: total }, (_, i) => i), "listen", 2);
    await db.execute(sql`delete from learning_activities where user_id = ${other} and kind = 'story.complete'`);
    await Promise.all(Array.from({ length: 5 }, () => story.recordCompletionIfReached(db, other, sid, slug)));
    const n = ((await db.execute(sql`select count(*)::int n from learning_activities where user_id = ${other} and kind = 'story.complete' and resource_ref = ${slug}`)).rows[0] as { n: number }).n;
    expect(n).toBe(1);
  });
});
