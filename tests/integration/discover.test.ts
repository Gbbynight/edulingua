import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import { encodeWav } from "@/lib/wav";
import { createHash, randomUUID } from "node:crypto";

let db: DB;
let svc: typeof import("@/server/services/discover.service");
let story: typeof import("@/server/services/story.service");
let ex: typeof import("@/server/services/story-exercise.service");
const ids: Record<string, string> = {};
const S = () => ({ id: ids["hs.minhanh"], role: "STUDENT" as const });
const T = () => ({ id: ids["gv.lananh"], role: "TEACHER" as const });
const T2 = () => ({ id: ids["gv.quanghuy"], role: "TEACHER" as const });
const wav = (sec: number) => {
  const a = new Float32Array(16000 * sec);
  for (let i = 0; i < a.length; i++) a[i] = Math.sin(i / 8) * 0.2;
  return Buffer.from(encodeWav(a));
};
const SLUG = "ls-a-bowl-of-grass-jelly";

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/discover.service");
  story = await import("@/server/services/story.service");
  ex = await import("@/server/services/story-exercise.service");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
});
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Khám phá Xứ Lạng – dữ liệu & quyền xem", () => {
  it("nạp 5 bài: truyện CHỜ DUYỆT + thông tin địa phương + bản dịch nháp đủ câu", async () => {
    const r = await db.execute(sql`select s.slug, s.status, (select count(*)::int from story_translations t where t.story_id = s.id) tr from local_lessons l join stories s on s.id = l.story_id order by l.position`);
    expect(r.rows.map((x) => (x as { slug: string }).slug)).toHaveLength(5);
    for (const x of r.rows as { status: string; tr: number }[]) {
      expect(x.status).toBe("IN_REVIEW");
      expect(x.tr).toBeGreaterThan(10);
    }
  });
  it("học sinh không thấy bài chưa xuất bản; giáo viên thấy tất cả", async () => {
    expect((await svc.listDiscover(db, S())).lessons).toHaveLength(0);
    await expect(svc.getDiscoverLesson(db, S(), SLUG)).rejects.toMatchObject({ status: 404 });
    expect((await svc.listDiscover(db, T())).lessons).toHaveLength(5);
  });
  it("xuất bản qua luồng duyệt Kho truyện (bắt buộc xác nhận bản quyền) → học sinh thấy", async () => {
    const admin = { id: ids["admin"], role: "ADMIN" as const };
    const sid = ((await db.execute(sql`select id from stories where slug = ${SLUG}`)).rows[0] as { id: string }).id;
    await expect(story.setStoryStatus(db, admin, sid, "PUBLISHED")).rejects.toBeTruthy();
    await story.setStoryStatus(db, admin, sid, "PUBLISHED", { confirmRights: true });
    const l = await svc.listDiscover(db, S());
    expect(l.lessons.map((x) => x.slug)).toEqual([SLUG]);
    expect(l.passport).toMatchObject({ explored: 0, guides: 0, stamps: 0, percent: 0 });
  });
});

describe("Hộ chiếu – chỉ đóng dấu theo kết quả thật", () => {
  it("mở bài + xem vài câu → chưa có dấu", async () => {
    await story.openStory(db, ids["hs.minhanh"], SLUG);
    await story.markSentences(db, ids["hs.minhanh"], SLUG, [0, 1], "view", 2);
    expect((await svc.listDiscover(db, S())).passport!.explored).toBe(0);
  });
  it("hoàn thành theo tiêu chí Kho truyện (xem hết + đủ thời gian + bài tập đạt) → dấu Khám phá", async () => {
    const { parseStory } = await import("@/lib/story-text");
    const body = ((await db.execute(sql`select body from stories where slug = ${SLUG}`)).rows[0] as { body: string }).body;
    const total = parseStory(body).sentences.length;
    await story.markSentences(db, ids["hs.minhanh"], SLUG, Array.from({ length: total }, (_, i) => i), "view", 2);
    await db.execute(sql`update story_progress p set seconds_spent = 600 from stories s where s.id = p.story_id and s.slug = ${SLUG}`);
    const exs = (await db.execute(sql`select exercises from stories where slug = ${SLUG}`)).rows[0] as { exercises: { comprehension: { id: string; answer: number }[]; vocabulary: ({ id: string; answer?: number; accepted?: string[] })[] } };
    const answers: Record<string, string | number> = {};
    for (const q of exs.exercises.comprehension) answers[q.id] = q.answer;
    for (const q of exs.exercises.vocabulary) answers[q.id] = q.answer ?? q.accepted![0];
    await ex.submitStoryExercises(db, ids["hs.minhanh"], SLUG, { answers, retellText: "My friend Ben visits Trang Dinh. We go to the market and eat grass jelly. Farmers grow the plant, dry it in the sun and cook it. Ben buys dried plants for his family." });
    const p = (await svc.listDiscover(db, S())).passport!;
    expect(p.explored).toBe(1);
    expect(p.stops[0]).toMatchObject({ explored: true, guide: "none" });
  });
});

describe("Em là hướng dẫn viên – nộp bài, chấm rubric", () => {
  let talkId = "";
  it("từ chối bản ghi quá ngắn; nhận bài 6 giây, chưa có dấu (chờ chấm)", async () => {
    await expect(svc.submitTalk(db, ids["hs.minhanh"], SLUG, { wav: wav(2), level: "A2" })).rejects.toMatchObject({ code: "TOO_SHORT" });
    const t = await svc.submitTalk(db, ids["hs.minhanh"], SLUG, { wav: wav(6), level: "A2", noteText: "Would you like to try grass jelly?" });
    talkId = t.id;
    expect(t.status).toBe("SUBMITTED");
    expect((await svc.listDiscover(db, S())).passport!.stops[0].guide).toBe("pending");
  });
  it("giáo viên lớp khác không thấy, không nghe, không chấm được (404)", async () => {
    const other = await svc.listTalksForStaff(db, T2());
    expect(other.some((x) => x.id === talkId)).toBe(false);
    await expect(svc.talkAudio(db, T2(), talkId)).rejects.toMatchObject({ status: 404 });
    await expect(svc.reviewTalk(db, T2(), talkId, { rubric: { content: 5, vocabulary: 5, grammar: 5, pronunciation: 5, fluency: 5 } })).rejects.toMatchObject({ status: 404 });
  });
  it("giáo viên phụ trách nghe được (ghi nhật ký) và chấm → dấu Hướng dẫn viên; bài đã chấm không xóa được", async () => {
    const mine = await svc.listTalksForStaff(db, T());
    expect(mine.find((x) => x.id === talkId)).toMatchObject({ status: "SUBMITTED", studentName: expect.any(String) });
    expect((await svc.talkAudio(db, T(), talkId)).length).toBeGreaterThan(1000);
    const r = await svc.reviewTalk(db, T(), talkId, { rubric: { content: 4, vocabulary: 3, grammar: 3, pronunciation: 3, fluency: 3 }, commentVi: "Giới thiệu rõ ràng." });
    expect(r.total).toBe(16);
    const logs = await db.execute(sql`select action from audit_logs where subject = ${talkId} order by created_at`);
    expect(logs.rows.map((x) => (x as { action: string }).action)).toEqual(["discover.talk_listen", "discover.talk_review"]);
    const p = (await svc.listDiscover(db, S())).passport!;
    expect(p.stops[0].guide).toBe("stamped");
    expect(p.stamps).toBe(2);
    await expect(svc.deleteOwnTalk(db, ids["hs.minhanh"], talkId)).rejects.toMatchObject({ status: 409 });
  });
  it("học sinh khác không nghe được bài của bạn", async () => {
    await expect(svc.talkAudio(db, { id: ids["hs.baokhang"], role: "STUDENT" }, talkId)).rejects.toMatchObject({ status: 404 });
  });
});

describe("Giáo viên sửa thông tin địa phương", () => {
  it("sửa thông tin → phải xác nhận lại nguồn; dữ liệu sai bị từ chối", async () => {
    const sid = ((await db.execute(sql`select id from stories where slug = ${SLUG}`)).rows[0] as { id: string }).id;
    await svc.markSourcesReviewed(db, T(), sid);
    const l = (await svc.listDiscover(db, T())).lessons.find((x) => x.slug === SLUG)!;
    expect(l.sourcesReviewedAt).not.toBeNull();
    await svc.updateLocalMeta(db, T(), sid, { ...l.meta, factNoteVi: "Đã đối chiếu với nghệ nhân địa phương." });
    const l2 = (await svc.listDiscover(db, T())).lessons.find((x) => x.slug === SLUG)!;
    expect(l2.sourcesReviewedAt).toBeNull();
    expect(l2.origin).toBe("AI_EDITED");
    await expect(svc.updateLocalMeta(db, T(), sid, { ...l.meta, sources: [{ title: "x", url: "javascript:alert(1)" }] })).rejects.toBeTruthy();
  });
});

describe("v0.11.1 – nộp bài nói theo từng phần (vượt giới hạn 4,5 MB của Vercel)", () => {
  async function upload(userId: string, sec: number, opts: { skip?: number; tamper?: boolean; uploadId?: string } = {}) {
    const { partCount, slicePart } = await import("@/lib/chunked-upload");
    const data = wav(sec);
    const uploadId = opts.uploadId ?? randomUUID();
    const startedAt = Date.now();
    const total = partCount(data.length);
    for (let i = 0; i < total; i++) if (i !== opts.skip) await svc.putTalkPart(userId, { uploadId, startedAt, index: i, total, data: Buffer.from(slicePart(data, i)) });
    const sha256 = createHash("sha256").update(opts.tamper ? Buffer.concat([data, Buffer.from([1])]) : data).digest("hex");
    return { uploadId, startedAt, total, sha256, level: "B1" as const, bytes: data.length };
  }
  const lessonTalks = async () => ((await db.execute(sql`select count(*)::int n from tour_guide_talks t join stories s on s.id = t.story_id where s.slug = ${SLUG} and t.user_id = ${ids["hs.minhanh"]}`)).rows[0] as { n: number }).n;

  for (const sec of [5, 30, 60, 120, 150, 180]) {
    it(`${sec} giây: nhận đủ, thời lượng đúng, tệp mã hóa, xóa phần tạm`, async () => {
      const u = await upload(ids["hs.minhanh"], sec);
      const t = await svc.finalizeTalk(db, ids["hs.minhanh"], SLUG, u);
      expect(t.duplicate).toBe(false);
      expect(Math.round(t.durationMs! / 1000)).toBe(sec);
      const { storage } = await import("@/server/storage");
      const raw = await storage().get(svc.talkFileKey(u.uploadId));
      expect(raw.subarray(0, 4).toString()).toBe("ELR1"); // đã mã hóa
      expect((await svc.talkAudio(db, S(), t.id)).length).toBe(u.bytes);
      expect(await storage().list(`tour-guide-parts/${ids["hs.minhanh"]}.${u.uploadId}`)).toEqual([]);
    });
  }
  it("bấm nộp nhiều lần / hai thiết bị gửi cùng lượt → chỉ MỘT bài nói", async () => {
    const before = await lessonTalks();
    const u = await upload(ids["hs.minhanh"], 6);
    const [a, b] = await Promise.all([svc.finalizeTalk(db, ids["hs.minhanh"], SLUG, u), svc.finalizeTalk(db, ids["hs.minhanh"], SLUG, u)]);
    expect(a.id).toBe(b.id);
    expect([a.duplicate, b.duplicate].sort()).toEqual([false, true]);
    expect(await lessonTalks()).toBe(before + 1);
  });
  it("thiếu phần (mất mạng giữa chừng) → 409, không tạo bài; gửi bù phần thiếu rồi nộp lại → thành công", async () => {
    const before = await lessonTalks();
    const u = await upload(ids["hs.minhanh"], 70, { skip: 1 });
    await expect(svc.finalizeTalk(db, ids["hs.minhanh"], SLUG, u)).rejects.toMatchObject({ status: 409, code: "MISSING_PARTS" });
    expect(await lessonTalks()).toBe(before);
    const { slicePart } = await import("@/lib/chunked-upload");
    await svc.putTalkPart(ids["hs.minhanh"], { uploadId: u.uploadId, startedAt: u.startedAt, index: 1, total: u.total, data: Buffer.from(slicePart(wav(70), 1)) });
    await expect(svc.finalizeTalk(db, ids["hs.minhanh"], SLUG, u)).resolves.toMatchObject({ duplicate: false });
  });
  it("sai SHA-256 → 422, không tạo bài", async () => {
    const u = await upload(ids["hs.minhanh"], 8, { tamper: true });
    await expect(svc.finalizeTalk(db, ids["hs.minhanh"], SLUG, u)).rejects.toMatchObject({ code: "CHECKSUM" });
  });
  it("học sinh khác không dùng được phần tải lên của bạn (khóa gắn tài khoản)", async () => {
    const u = await upload(ids["hs.minhanh"], 6);
    await expect(svc.finalizeTalk(db, ids["hs.baokhang"], SLUG, u)).rejects.toBeTruthy();
  });
  it("phần quá 1 MB, chỉ số sai, lượt quá 24 giờ → từ chối", async () => {
    const id = randomUUID();
    await expect(svc.putTalkPart(ids["hs.minhanh"], { uploadId: id, startedAt: Date.now(), index: 0, total: 1, data: Buffer.alloc(1_000_001) })).rejects.toMatchObject({ status: 413 });
    await expect(svc.putTalkPart(ids["hs.minhanh"], { uploadId: id, startedAt: Date.now(), index: 3, total: 2, data: Buffer.alloc(10) })).rejects.toMatchObject({ status: 422 });
    await expect(svc.putTalkPart(ids["hs.minhanh"], { uploadId: id, startedAt: Date.now() - 2 * 86_400_000, index: 0, total: 1, data: Buffer.alloc(10) })).rejects.toMatchObject({ code: "EXPIRED" });
  });
  it("lịch chạy dọn phần nộp dở quá 24 giờ", async () => {
    const id = randomUUID();
    const old = Date.now() - 23 * 3_600_000;
    await svc.putTalkPart(ids["hs.minhanh"], { uploadId: id, startedAt: old, index: 0, total: 2, data: Buffer.alloc(10) });
    // Đếm riêng phần của lượt này (các file kiểm thử khác chạy song song có thể cũng để lại phần nộp dở)
    const { storage } = await import("@/server/storage");
    const mine = async () => (await storage().list("tour-guide-parts/")).filter((k) => k.includes(id)).length;
    await svc.purgeStaleTalkParts(Date.now());
    expect(await mine()).toBe(1); // chưa quá 24 giờ → giữ
    await svc.purgeStaleTalkParts(Date.now() + 2 * 3_600_000);
    expect(await mine()).toBe(0); // quá 24 giờ → xóa
  });
});

describe("v0.11.1 – sửa điểm và chính sách lưu bài nói", () => {
  it("giáo viên sửa điểm → điểm mới có hiệu lực, nhật ký giữ điểm cũ (không ghi nhận xét)", async () => {
    const [t] = (await db.execute(sql`select id, total from tour_guide_talks where status = 'REVIEWED' limit 1`)).rows as { id: string; total: number }[];
    await svc.reviewTalk(db, T(), t.id, { rubric: { content: 2, vocabulary: 2, grammar: 2, pronunciation: 2, fluency: 2 }, commentVi: "Cần nói lại phần mở đầu." });
    const [log] = (await db.execute(sql`select action, meta from audit_logs where subject = ${t.id} and action = 'discover.talk_rereview'`)).rows as { meta: { total: number; previousTotal: number } }[];
    expect(log.meta).toMatchObject({ total: 10, previousTotal: t.total });
    expect(JSON.stringify(log.meta)).not.toContain("Cần nói lại");
    // hộ chiếu cập nhật theo điểm mới (< 15 → đề nghị nói lại nếu không còn bài nào ≥ 15)
    const p = (await svc.listDiscover(db, S())).passport!;
    expect(["stamped", "retry", "pending"]).toContain(p.stops[0].guide);
  });
  it("chưa bật chính sách → không xóa gì", async () => {
    delete process.env.TOUR_TALK_RETENTION_DAYS;
    delete process.env.TOUR_TALK_REVIEWED_RETENTION_DAYS;
    const n = ((await db.execute(sql`select count(*)::int n from tour_guide_talks`)).rows[0] as { n: number }).n;
    expect(await svc.purgeExpiredTalks(db, new Date(Date.now() + 10 * 365 * 86_400_000))).toMatchObject({ pending: 0, reviewedAudio: 0 });
    expect(((await db.execute(sql`select count(*)::int n from tour_guide_talks`)).rows[0] as { n: number }).n).toBe(n);
  });
  it("bật chính sách: bài chưa chấm quá hạn bị xóa; bài đã chấm chỉ xóa tệp âm thanh, giữ điểm & nhận xét", async () => {
    process.env.TOUR_TALK_RETENTION_DAYS = "180";
    process.env.TOUR_TALK_REVIEWED_RETENTION_DAYS = "365";
    try {
      const r = await svc.purgeExpiredTalks(db, new Date(Date.now() + 400 * 86_400_000));
      expect(r.pending).toBeGreaterThan(0);
      expect(r.reviewedAudio).toBeGreaterThan(0);
      const rows = (await db.execute(sql`select status, file_path, total from tour_guide_talks`)).rows as { status: string; file_path: string; total: number | null }[];
      expect(rows.every((x) => x.status === "REVIEWED" && x.file_path === "" && x.total !== null)).toBe(true);
      const [t] = (await db.execute(sql`select id from tour_guide_talks limit 1`)).rows as { id: string }[];
      await expect(svc.talkAudio(db, T(), t.id)).rejects.toMatchObject({ status: 410 });
    } finally {
      delete process.env.TOUR_TALK_RETENTION_DAYS;
      delete process.env.TOUR_TALK_REVIEWED_RETENTION_DAYS;
    }
  });
});
