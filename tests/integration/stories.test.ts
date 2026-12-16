import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import { encodeWav } from "@/lib/wav";
import type { PronunciationAssessor } from "@/server/ai/pronunciation";
import { AssessmentError } from "@/lib/pronunciation";

let db: DB;
let svc: typeof import("@/server/services/story.service");
let dir: string;
const ids: Record<string, string> = {};
const actor = (k: string, role: "STUDENT" | "TEACHER" | "ADMIN") => ({ id: ids[k], role });
const wav = (sec = 1) => Buffer.from(encodeWav(new Float32Array(16000 * sec).fill(0.05)));

/** Dịch vụ chấm GIẢ chỉ dùng trong kiểm thử – kiểm tra luồng lưu kết quả. */
const fakeAssessor: PronunciationAssessor = {
  name: "test",
  async assess(_wav, text) {
    return { provider: "test", overall: { pron: 70, accuracy: 65, fluency: 80, completeness: 100 }, recognized: text, words: text.split(/\s+/).map((w) => ({ word: w, accuracy: 65, errorType: "None", phonemes: [] })) };
  },
};
const brokenAssessor: PronunciationAssessor = { name: "test", assess: async () => { throw new AssessmentError("NO_SPEECH", "Không nghe rõ giọng đọc."); } };

beforeAll(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "edulingua-storage-"));
  process.env.STORAGE_DIR = dir;
  process.env.RECORDING_ENCRYPTION_KEY = randomBytes(32).toString("hex");
  db = await freshDatabase();
  svc = await import("@/server/services/story.service");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
  await rm(dir, { recursive: true, force: true });
});

const upload = {
  title: "A Rainy Day", titleVi: "Một ngày mưa", readingLevel: 1, cefrRange: "A1", summaryVi: "Truyện ngắn thử nghiệm về một ngày mưa.",
  body: "It was raining all day. Lan stayed at home and read a book.\n\nIn the evening, the sun came out. She went outside and played with her friends.",
  source: "Tự biên soạn (kiểm thử)", rightsConfirmed: true as const,
};

describe("Kho truyện – tải lên & duyệt", () => {
  it("học sinh chỉ thấy/đọc truyện đã xuất bản", async () => {
    const list = await svc.listStoriesFor(db, actor("hs.minhanh", "STUDENT"));
    expect(list.filter((s) => s.canRead).length).toBe(5);
    const story = await svc.getStoryBySlug(db, actor("hs.minhanh", "STUDENT"), "the-clever-crow");
    expect(story.body).toContain("pitcher");
  });

  it("GV tải truyện + audio → Chờ duyệt, HS chưa đọc được; Admin xuất bản → HS đọc được", async () => {
    const audio = { data: Buffer.from("ID3fake-mp3-data"), mime: "audio/mpeg" };
    const r = await svc.createStory(db, actor("gv.lananh", "TEACHER"), upload, audio);
    expect(r).toMatchObject({ slug: "a-rainy-day", status: "IN_REVIEW", sentences: 4 });
    const again = await svc.createStory(db, actor("gv.lananh", "TEACHER"), upload, null);
    expect(again.slug).toBe("a-rainy-day-2");

    await expect(svc.getStoryBySlug(db, actor("hs.minhanh", "STUDENT"), "a-rainy-day")).rejects.toMatchObject({ status: 404 });
    await expect(svc.getStoryAudio(db, actor("hs.minhanh", "STUDENT"), "a-rainy-day")).rejects.toMatchObject({ status: 404 });
    expect((await svc.listStoriesForStaff(db, actor("gv.lananh", "TEACHER"))).map((s) => s.slug).sort()).toEqual(["a-rainy-day", "a-rainy-day-2"]);
    expect(await svc.listStoriesForStaff(db, actor("gv.quanghuy", "TEACHER"))).toHaveLength(0);

    await expect(svc.setStoryStatus(db, actor("gv.lananh", "TEACHER"), r.id, "PUBLISHED")).rejects.toMatchObject({ status: 403 });
    await svc.setStoryStatus(db, actor("admin", "ADMIN"), r.id, "PUBLISHED");
    const read = await svc.getStoryBySlug(db, actor("hs.minhanh", "STUDENT"), "a-rainy-day");
    expect(read.hasAudio).toBe(true);
    const a = await svc.getStoryAudio(db, actor("hs.minhanh", "STUDENT"), "a-rainy-day");
    expect(await readFile(path.join(dir, a.path), "utf8")).toBe("ID3fake-mp3-data");
    const log = await db.execute(sql`select action from audit_logs where action like 'story.%' order by created_at`);
    expect(log.rows.map((x) => (x as { action: string }).action)).toEqual(["story.create", "story.create", "story.published"]);
  });

  it("học sinh không tải truyện; định dạng audio lạ & truyện 1 câu bị từ chối", async () => {
    await expect(svc.createStory(db, actor("hs.minhanh", "STUDENT"), upload)).rejects.toMatchObject({ status: 403 });
    await expect(svc.createStory(db, actor("gv.lananh", "TEACHER"), upload, { data: Buffer.from("x"), mime: "application/pdf" })).rejects.toMatchObject({ status: 422 });
    await expect(svc.createStory(db, actor("gv.lananh", "TEACHER"), { ...upload, body: "Only one long sentence here without any break at all for testing the rule" })).rejects.toMatchObject({ status: 422 });
  });
});

describe("Đọc thành tiếng – ghi âm & chấm phát âm", () => {
  it("chưa cấu hình AI: lưu bản ghi đã mã hóa, trạng thái chờ, KHÔNG có điểm", async () => {
    const rec = await svc.saveRecording(db, ids["hs.minhanh"], "the-clever-crow", { sentenceIndex: 0, wav: wav() }, null);
    expect(rec).toMatchObject({ status: "PENDING_AI", assessment: null, targetText: "It was a hot summer day.", durationMs: 1000 });
    const files = await readdir(path.join(dir, "recordings"));
    expect(files).toHaveLength(1);
    const raw = await readFile(path.join(dir, "recordings", files[0]));
    expect(raw.subarray(0, 4).toString()).toBe("ELR1"); // đã mã hóa, không phải RIFF
    expect((await svc.getRecordingAudio(db, ids["hs.minhanh"], rec.id)).subarray(0, 4).toString()).toBe("RIFF");
    await expect(svc.getRecordingAudio(db, ids["hs.baokhang"], rec.id)).rejects.toMatchObject({ status: 404 });
    await expect(svc.retryAssessment(db, ids["hs.minhanh"], rec.id, null)).rejects.toMatchObject({ status: 503 });

    const retried = await svc.retryAssessment(db, ids["hs.minhanh"], rec.id, fakeAssessor);
    expect(retried.status).toBe("ASSESSED");
  });

  it("luyện riêng một từ: đích là đúng từ đó; từ ngoài câu bị từ chối", async () => {
    const story = await svc.getStoryBySlug(db, actor("hs.minhanh", "STUDENT"), "the-clever-crow");
    expect(story.body).toBeTruthy();
    const rec = await svc.saveRecording(db, ids["hs.minhanh"], "the-clever-crow", { sentenceIndex: 0, wordIndex: 3, wav: wav() }, fakeAssessor);
    expect(rec).toMatchObject({ targetText: "hot", wordIndex: 3, status: "ASSESSED" });
    expect(rec.assessment?.overall.pron).toBe(70);
    await expect(svc.saveRecording(db, ids["hs.minhanh"], "the-clever-crow", { sentenceIndex: 0, wordIndex: 40, wav: wav() }, null)).rejects.toMatchObject({ status: 422 });
  });

  it("dịch vụ lỗi → FAILED kèm lời nhắn, bản ghi vẫn lưu; file sai định dạng/quá ngắn bị từ chối", async () => {
    const rec = await svc.saveRecording(db, ids["hs.minhanh"], "the-clever-crow", { sentenceIndex: 1, wav: wav() }, brokenAssessor);
    expect(rec).toMatchObject({ status: "FAILED", errorMessage: "Không nghe rõ giọng đọc.", assessment: null });
    await expect(svc.saveRecording(db, ids["hs.minhanh"], "the-clever-crow", { sentenceIndex: 1, wav: Buffer.from("hello") }, null)).rejects.toMatchObject({ status: 422 });
    await expect(svc.saveRecording(db, ids["hs.minhanh"], "the-clever-crow", { sentenceIndex: 1, wav: Buffer.from(encodeWav(new Float32Array(1600))) }, null)).rejects.toMatchObject({ code: "TOO_SHORT" });
    await expect(svc.saveRecording(db, ids["hs.minhanh"], "the-clever-crow", { sentenceIndex: 999, wav: wav() }, null)).rejects.toMatchObject({ status: 422 });
    expect(await svc.listRecordings(db, ids["hs.minhanh"], "the-clever-crow")).toHaveLength(3);
    expect(await svc.listRecordings(db, ids["hs.baokhang"], "the-clever-crow")).toHaveLength(0);
  });

  it("tiến độ đọc: đánh dấu câu, hoàn thành khi đọc hết", async () => {
    const story = await svc.getStoryBySlug(db, actor("hs.baokhang", "STUDENT"), "the-clever-crow");
    const total = (await svc.markSentenceRead(db, ids["hs.baokhang"], "the-clever-crow", 0)).total;
    expect(total).toBeGreaterThan(5);
    let last: { read: number; total: number; completed: boolean; viewedAll?: boolean } = { read: 0, total, completed: false };
    for (let i = 0; i < total; i++) last = await svc.markSentenceRead(db, ids["hs.baokhang"], "the-clever-crow", i);
    // v0.8.7: xem hết ≠ hoàn thành (tiêu chí thống nhất – cần thời gian đọc thật / nghe hết + bài tập)
    expect(last).toMatchObject({ read: total, total, viewedAll: true, completed: false });
    const list = await svc.listStoriesFor(db, actor("hs.baokhang", "STUDENT"));
    expect(list.find((s) => s.slug === "the-clever-crow")?.progress).toMatchObject({ read: total, total, viewedAll: true, completed: false });
    expect(story.sentencesRead).toEqual([]);
  });
});

describe("Xuất bản truyện chưa xác nhận quyền sử dụng (tình huống production v0.8.5)", () => {
  it("DRAFT có nội dung nhưng rights_confirmed = false: phải xác nhận quyền khi xuất bản, ghi nhật ký", async () => {
    await db.execute(sql`update stories set status = 'DRAFT', rights_confirmed = false where slug = 'green-eco-market'`);
    const id = ((await db.execute(sql`select id from stories where slug = 'green-eco-market'`)).rows[0] as { id: string }).id;
    const admin = actor("admin", "ADMIN");
    // Không xác nhận → từ chối rõ ràng, trạng thái không đổi
    await expect(svc.setStoryStatus(db, admin, id, "PUBLISHED")).rejects.toMatchObject({ status: 409, code: "RIGHTS_REQUIRED" });
    expect((await db.execute(sql`select status, rights_confirmed from stories where id = ${id}`)).rows[0]).toEqual({ status: "DRAFT", rights_confirmed: false });
    // Giáo viên không được xác nhận/xuất bản
    await expect(svc.setStoryStatus(db, actor("gv.lananh", "TEACHER"), id, "PUBLISHED", { confirmRights: true })).rejects.toMatchObject({ status: 403 });
    // Quản trị viên xác nhận → xuất bản, lưu xác nhận, ghi nhật ký người xác nhận
    const r = await svc.setStoryStatus(db, admin, id, "PUBLISHED", { confirmRights: true });
    expect(r).toMatchObject({ status: "PUBLISHED", rightsConfirmed: true });
    expect((await db.execute(sql`select status, rights_confirmed from stories where id = ${id}`)).rows[0]).toEqual({ status: "PUBLISHED", rights_confirmed: true });
    const log = (await db.execute(sql`select action, meta from audit_logs where subject = 'green-eco-market' order by created_at desc limit 1`)).rows[0] as { action: string; meta: { rightsConfirmed: boolean; rightsConfirmedBy: string } };
    expect(log.action).toBe("story.published");
    expect(log.meta).toMatchObject({ rightsConfirmed: true, rightsConfirmedBy: admin.id });
    // Học sinh mở được truyện
    await expect(svc.getStoryBySlug(db, actor("hs.minhanh", "STUDENT"), "green-eco-market")).resolves.toMatchObject({ slug: "green-eco-market" });
    // Gỡ xuất bản rồi xuất bản lại: đã xác nhận trước đó → không cần xác nhận lần nữa
    await svc.setStoryStatus(db, admin, id, "IN_REVIEW");
    await expect(svc.setStoryStatus(db, admin, id, "PUBLISHED")).resolves.toMatchObject({ status: "PUBLISHED" });
  });
});
