import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

/** Hồi quy v0.8.5: tiến độ đọc khi có yêu cầu đồng thời, nhiều tab, truyện không bài tập. */
let db: DB;
const ids: Record<string, string> = {};
let story: typeof import("@/server/services/story.service");
let ex: typeof import("@/server/services/story-exercise.service");
const SLUG = "the-clever-crow";
const progress = async (uid: string, slug = SLUG) =>
  (await db.execute(sql`select p.* from story_progress p join stories s on s.id = p.story_id where p.user_id = ${uid} and s.slug = ${slug}`)).rows[0] as {
    sentences_read: number[]; seconds_spent: number; completed_at: Date | null; total_sentences: number;
  };
const acts = async (uid: string, action: string) =>
  ((await db.execute(sql`select count(*)::int n from learning_activities where user_id = ${uid} and kind = ${action} and resource_ref = ${SLUG}`)).rows[0] as { n: number }).n;

const sentences = async (uid: string, slug: string) => (await story.markSentenceRead(db, uid, slug, 0)).total;

beforeAll(async () => {
  db = await freshDatabase();
  story = await import("@/server/services/story.service");
  ex = await import("@/server/services/story-exercise.service");
  for (const r of (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[]) ids[r.email.split("@")[0]] = r.id;
}, 120_000);
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Tiến độ đọc – đồng thời & nhiều tab", () => {
  it("nhiều câu được ghi nhận đồng thời: không mất câu nào, ghi 'bắt đầu'/'hoàn thành' đúng 1 lần", async () => {
    const uid = ids["hs.minhanh"];
    const total = await sentences(uid, SLUG);
    await Promise.all(Array.from({ length: total }, (_, i) => story.markSentenceRead(db, uid, SLUG, i)));
    const p = await progress(uid);
    expect(p.sentences_read).toEqual(Array.from({ length: total }, (_, i) => i));
    expect(p.completed_at).not.toBeNull();
    expect(await acts(uid, "story.start")).toBe(1);
    expect(await acts(uid, "story.viewed_all")).toBe(1);
    // v0.8.7: xem hết ≠ hoàn thành → chưa ghi "story.complete"
    expect(await acts(uid, "story.complete")).toBe(0);
  });

  it("hai tab gửi thời gian đọc cùng lúc: chỉ cộng một lần", async () => {
    const uid = ids["hs.baokhang"];
    const t0 = new Date("2026-12-16T08:00:00Z");
    await story.addReadingTime(db, uid, SLUG, 30, t0);
    const base = (await progress(uid)).seconds_spent;
    const t1 = new Date(t0.getTime() + 30_000);
    await Promise.all([story.addReadingTime(db, uid, SLUG, 30, t1), story.addReadingTime(db, uid, SLUG, 30, t1), story.addReadingTime(db, uid, SLUG, 30, t1)]);
    expect((await progress(uid)).seconds_spent - base).toBe(30);
  });

  it("hai tab gửi xen kẽ (lệch 10 giây) trong 60 giây: tổng không vượt quá thời gian thực", async () => {
    const uid = ids["hs.baokhang"];
    const slug = "green-eco-market";
    const t0 = new Date("2026-12-16T09:00:00Z");
    await story.addReadingTime(db, uid, slug, 30, t0);
    const base = (await progress(uid, slug)).seconds_spent;
    for (const off of [10, 30, 40, 60]) await story.addReadingTime(db, uid, slug, 30, new Date(t0.getTime() + off * 1000));
    expect((await progress(uid, slug)).seconds_spent - base).toBe(60);
  });
});

describe("Truyện chưa có bài tập", () => {
  it("đọc hết truyện không có bài tập → được tính hoàn thành", async () => {
    const uid = ids["hs.minhanh"];
    const sid = ((await db.execute(sql`select id from stories where slug = 'green-eco-market'`)).rows[0] as { id: string }).id;
    await db.execute(sql`update stories set exercises = null where id = ${sid}`);
    const total = await sentences(uid, "green-eco-market");
    await story.markSentences(db, uid, "green-eco-market", Array.from({ length: total }, (_, i) => i), "listen", 2);
    const cls = ((await db.execute(sql`select id from classes limit 1`)).rows[0] as { id: string }).id;
    const d = await ex.studentStoryDetail(db, ids["gv.lananh"], cls, uid, "green-eco-market");
    expect(d.summary.completed).toBe(true);
    const rep = await ex.classStoryReport(db, ids["gv.lananh"], cls);
    const st = rep.stories.find((s: { slug: string }) => s.slug === "green-eco-market")!;
    expect(st.completionRate).toBeGreaterThan(0);
  });

  it("chỉ xem lướt hết các câu (không đủ thời gian đọc) → CHƯA tính hoàn thành; đủ thời gian → hoàn thành", async () => {
    const uid = ids["hs.baokhang"];
    const slug = "green-eco-market";
    const cls = ((await db.execute(sql`select id from classes limit 1`)).rows[0] as { id: string }).id;
    // hs.baokhang chưa thuộc lớp mẫu → thêm vào lớp để giáo viên xem
    await db.execute(sql`insert into class_members (class_id, student_id) values (${cls}, ${uid}) on conflict do nothing`);
    const total = await sentences(uid, slug);
    await story.markSentences(db, uid, slug, Array.from({ length: total }, (_, i) => i), "view", 2);
    await db.execute(sql`update story_progress p set seconds_spent = 5 from stories s where s.id = p.story_id and s.slug = ${slug} and p.user_id = ${uid}`);
    let d = await ex.studentStoryDetail(db, ids["gv.lananh"], cls, uid, slug);
    expect(d.summary.stages.viewed.all).toBe(true);
    expect(d.summary.stages.viewedTooFast).toBe(true);
    expect(d.summary.completed).toBe(false);
    await db.execute(sql`update story_progress p set seconds_spent = ${d.summary.stages.minReadingSeconds} from stories s where s.id = p.story_id and s.slug = ${slug} and p.user_id = ${uid}`);
    d = await ex.studentStoryDetail(db, ids["gv.lananh"], cls, uid, slug);
    expect(d.summary.completed).toBe(true);
    expect(d.summary.stages.listened.count).toBe(0);
    expect(d.summary.stages.exercises.available).toBe(false);
  });

  it("5 trạng thái tách riêng: xem, nghe, luyện đọc, bài tập độc lập nhau", async () => {
    const uid = ids["hs.minhanh"];
    const slug = "the-clever-crow";
    const cls = ((await db.execute(sql`select id from classes limit 1`)).rows[0] as { id: string }).id;
    await story.markSentences(db, uid, slug, [0, 1], "listen", 2);
    const d = await ex.studentStoryDetail(db, ids["gv.lananh"], cls, uid, slug);
    expect(d.summary.stages.opened).toBe(true);
    expect(d.summary.stages.viewed.count).toBe(d.summary.stages.viewed.total); // từ test đầu
    expect(d.summary.stages.listened.count).toBe(2);
    expect(d.summary.stages.practiced.sentences).toBe(0);
    expect(d.summary.stages.exercises).toEqual({ available: true, done: false });
    expect(d.summary.completed).toBe(false); // có bài tập nhưng chưa nộp
  });
});

describe("Người dùng không hoạt động / tín hiệu lưu tạm", () => {
  it("tín hiệu lưu tạm khi mất mạng được tính theo thời điểm xảy ra; gửi lại lần 2 không cộng thêm", async () => {
    const uid = ids["hs.minhanh"];
    const slug = "the-gift-of-the-magi";
    const now = new Date("2026-12-16T10:10:00Z");
    // 3 tín hiệu offline lúc 10:00:30, 10:01:00, 10:01:30 – gửi khi có mạng lúc 10:10
    const ages = [570_000, 540_000, 510_000];
    for (const a of ages) await story.addReadingTime(db, uid, slug, 30, now, a);
    const once = (await progress(uid, slug)).seconds_spent;
    for (const a of ages) await story.addReadingTime(db, uid, slug, 30, now, a); // gửi lại (mạng chập chờn)
    expect((await progress(uid, slug)).seconds_spent).toBe(once);
    expect(once).toBe(30 + 30 + 30);
  });

  it("tín hiệu quá 72 giờ bị bỏ qua", async () => {
    const r = await story.addReadingTime(db, ids["hs.minhanh"], "the-gift-of-the-magi", 30, new Date(), 73 * 3600 * 1000);
    expect(r).toMatchObject({ added: 0, ignored: true });
  });
});

describe("Báo cáo lớp tổng hợp trong SQL = tổng hợp trong JS", () => {
  it("cùng kết quả với dữ liệu khó: trùng thời điểm, trùng điểm tốt nhất, câu bỏ trống", async () => {
    const uid = ids["hs.minhanh"];
    const slug = "the-secret-of-the-lighthouse";
    const sid = ((await db.execute(sql`select id from stories where slug = ${slug}`)).rows[0] as { id: string }).id;
    const res = (section: string, n: number, correct: number, blank: number) =>
      Array.from({ length: n }, (_, i) => ({ id: `${section[0]}${i}`, section, correct: i < correct, given: i >= n - blank ? (i % 2 ? null : "") : 1, expected: "x" }));
    const at = "2026-12-16T08:00:00Z";
    const rows = [
      { score: 5, max: 9, t: at, r: [...res("comprehension", 5, 3, 1), ...res("vocabulary", 4, 2, 0)] },
      { score: 7, max: 9, t: at, r: [...res("comprehension", 5, 4, 0), ...res("vocabulary", 4, 3, 1)] }, // trùng thời điểm với lượt 1
      { score: 7, max: 9, t: "2026-12-16T09:00:00Z", r: [...res("comprehension", 5, 4, 0), ...res("vocabulary", 4, 3, 0)] }, // trùng điểm tốt nhất
      { score: 6, max: 9, t: "2026-12-16T10:00:00Z", r: [...res("comprehension", 5, 2, 2), ...res("vocabulary", 4, 4, 1)] },
    ];
    for (const r of rows)
      await db.execute(sql`insert into story_exercise_attempts (user_id, story_id, answers, results, score, max_score, created_at) values (${uid}, ${sid}, '{}'::jsonb, ${JSON.stringify(r.r)}::jsonb, ${r.score}, ${r.max}, ${r.t})`);
    const cls = ((await db.execute(sql`select id from classes limit 1`)).rows[0] as { id: string }).id;
    const rep = await ex.classStoryReport(db, ids["gv.lananh"], cls);
    const fromSql = rep.students.find((s: { id: string }) => s.id === uid)!.stories[sid];
    const fromJs = (await ex.studentStoryDetail(db, ids["gv.lananh"], cls, uid, slug)).summary;
    for (const k of ["attempts", "latest", "best", "improvement", "status", "completed", "stages"] as const) expect(fromSql[k], k).toEqual(fromJs[k]);
    expect(fromSql.attempts).toBe(4);
    expect(fromSql.latest).toMatchObject({ score: 6, comprehension: { correct: 2, total: 5, unanswered: 2 }, vocabulary: { correct: 4, total: 4, unanswered: 1 } });
    expect([67 - 56, 67 - 78]).toContain(fromSql.improvement); // lượt "đầu tiên" khi trùng thời điểm do id quyết định – SQL và JS phải giống nhau (đã kiểm ở trên)
  });
});

describe("v0.8.7: thời gian đọc không vượt thời gian thực kể từ lúc mở truyện (đồng hồ máy sai/nhảy)", () => {
  it("tín hiệu khai lùi thời điểm (ageMs) trước lúc mở truyện không được cộng; tổng ≤ thời gian thực", async () => {
    const uid = ids["hs.baokhang"];
    const slug = "green-eco-market";
    const t0 = new Date("2026-12-16T08:00:00Z");
    await db.execute(sql`delete from story_progress where user_id = ${uid}`);
    // Mở truyện (trực tuyến) lúc t0
    const { openStory, addReadingTime } = story;
    await openStory(db, uid, slug, 0, t0);
    const at = (sec: number) => new Date(t0.getTime() + sec * 1000);
    // 5 giây thực sau khi mở, máy học sinh (đồng hồ chạy nhanh) gửi 3 tín hiệu khai đã xảy ra trải dài 90 giây trước đó
    for (const ageS of [90, 60, 30]) await addReadingTime(db, uid, slug, 30, at(5), ageS * 1000);
    const r = await addReadingTime(db, uid, slug, 30, at(5), 0);
    expect(r.total).toBeLessThanOrEqual(5);
  });

  it("mở lúc mất mạng rồi đọc 3 phút, gửi sau 1 giờ: vẫn được cộng đủ (≈ thời gian đã đọc)", async () => {
    const uid = ids["hs.baokhang"];
    const slug = "green-eco-market";
    await db.execute(sql`delete from story_progress where user_id = ${uid}`);
    const now = new Date();
    const H = 3600_000;
    await story.openStory(db, uid, slug, H + 180_000);
    for (const k of [1, 2, 3, 4, 5, 6]) await story.addReadingTime(db, uid, slug, 30, now, H + 180_000 - k * 30_000);
    const total = Number(((await db.execute(sql`select seconds_spent from story_progress where user_id = ${uid}`)).rows[0] as { seconds_spent: number }).seconds_spent);
    expect(total).toBeGreaterThanOrEqual(178); // làm tròn xuống theo giây giữa 2 lần lấy giờ máy chủ
    expect(total).toBeLessThanOrEqual(180);
  });
});
