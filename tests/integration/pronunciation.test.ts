import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import { encodeWav } from "@/lib/wav";
import { AssessmentError } from "@/lib/pronunciation";
import type { PronunciationAssessor } from "@/server/ai/pronunciation";

let db: DB;
let svc: typeof import("@/server/services/pronunciation.service");
let core: typeof import("@/server/services/pronunciation-core");
let dir: string;
let entryId: string;
const ids: Record<string, string> = {};
const wav = () => Buffer.from(encodeWav(new Float32Array(16000).fill(0.05)));
let calls = 0;
/** Dịch vụ chấm GIẢ chỉ dùng trong kiểm thử luồng lưu kết quả. */
const fake: PronunciationAssessor = {
  name: "test",
  async assess(_w, text, accent) {
    calls++;
    return { provider: `test-${accent}`, recognized: text, overall: { pron: 60 + calls, accuracy: 60, fluency: 80, completeness: 100 }, words: [{ word: text, accuracy: 60, errorType: "None", phonemes: [{ phoneme: "θ", accuracy: 20 }] }] };
  },
};
const authFail: PronunciationAssessor = { name: "test", assess: async () => { throw new AssessmentError("AUTH", "Khóa dịch vụ chấm phát âm không hợp lệ hoặc đã hết hạn."); } };

beforeAll(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "edulingua-pron-"));
  process.env.STORAGE_DIR = dir;
  process.env.RECORDING_ENCRYPTION_KEY = randomBytes(32).toString("hex");
  db = await freshDatabase();
  svc = await import("@/server/services/pronunciation.service");
  core = await import("@/server/services/pronunciation-core");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
  const e = await db.execute(sql`select id from dictionary_entries where headword = 'think' limit 1`);
  entryId = (e.rows[0] as { id: string }).id;
});
afterEach(() => {
  delete process.env.PRONUNCIATION_DAILY_LIMIT_PER_USER;
  delete process.env.PRONUNCIATION_MONTHLY_LIMIT;
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
  await rm(dir, { recursive: true, force: true });
});

describe("Chạm để Nói – luyện phát âm từ", () => {
  it("chưa cấu hình AI: lưu bản ghi mã hóa, chờ chấm, KHÔNG có điểm, không gọi dịch vụ", async () => {
    const r = await svc.saveWordRecording(db, ids["hs.minhanh"], entryId, { wav: wav(), accent: "en-GB" }, null);
    expect(r).toMatchObject({ status: "PENDING_AI", assessment: null, targetText: "think", accent: "en-GB" });
    const usage = await db.execute(sql`select count(*)::int n from ai_usage_events`);
    expect(usage.rows[0]).toEqual({ n: 0 });
    await expect(svc.retryWordRecording(db, ids["hs.minhanh"], r.id, null)).rejects.toMatchObject({ status: 503 });
  });

  it("có dịch vụ: chấm theo giọng đã chọn, lưu lịch sử mới nhất trước, ghi nhật ký sử dụng", async () => {
    const a = await svc.saveWordRecording(db, ids["hs.minhanh"], entryId, { wav: wav(), accent: "en-US" }, fake);
    expect(a).toMatchObject({ status: "ASSESSED", assessment: { provider: "test-en-US" } });
    const h = await svc.wordHistory(db, ids["hs.minhanh"], entryId);
    expect(h).toHaveLength(2);
    expect(h[0].id).toBe(a.id);
    expect(await svc.wordHistory(db, ids["hs.baokhang"], entryId)).toHaveLength(0);
    // chấm lại bản ghi cũ đang chờ
    const retried = await svc.retryWordRecording(db, ids["hs.minhanh"], h[1].id, fake);
    expect(retried.status).toBe("ASSESSED");
  });

  it("lỗi khóa/hết hạn: FAILED kèm thông báo rõ; bản ghi vẫn lưu", async () => {
    const r = await svc.saveWordRecording(db, ids["hs.minhanh"], entryId, { wav: wav() }, authFail);
    expect(r).toMatchObject({ status: "FAILED", assessment: null });
    expect(r.errorMessage).toMatch(/hết hạn/);
  });

  it("hạn mức theo học sinh: vượt → không gọi dịch vụ, báo hết lượt, vẫn lưu bản ghi", async () => {
    process.env.PRONUNCIATION_DAILY_LIMIT_PER_USER = "1";
    const before = calls;
    const r = await svc.saveWordRecording(db, ids["hs.baokhang"], entryId, { wav: wav() }, fake);
    expect(r.status).toBe("ASSESSED");
    const r2 = await svc.saveWordRecording(db, ids["hs.baokhang"], entryId, { wav: wav() }, fake);
    expect(r2).toMatchObject({ status: "PENDING_AI", assessment: null });
    expect(r2.errorMessage).toMatch(/hết 1 lượt/);
    expect(calls).toBe(before + 1);
  });

  it("hạn mức toàn trường theo tháng", async () => {
    process.env.PRONUNCIATION_MONTHLY_LIMIT = "1";
    const r = await svc.saveWordRecording(db, ids["hs.baokhang"], entryId, { wav: wav() }, fake);
    expect(r.errorMessage).toMatch(/hạn mức chấm phát âm của tháng/);
    const u = await core.usageSummary(db);
    expect(u.month).toBeGreaterThanOrEqual(4);
  });

  it("phân quyền & quyền xóa: chỉ chủ bản ghi nghe/xóa; xóa cả lịch sử một từ", async () => {
    const [mine] = await svc.wordHistory(db, ids["hs.minhanh"], entryId);
    await expect(svc.wordRecordingAudio(db, ids["hs.baokhang"], mine.id)).rejects.toMatchObject({ status: 404 });
    await expect(svc.deleteWordRecording(db, ids["hs.baokhang"], mine.id)).rejects.toMatchObject({ status: 404 });
    expect((await svc.wordRecordingAudio(db, ids["hs.minhanh"], mine.id)).subarray(0, 4).toString()).toBe("RIFF");
    const filesBefore = (await readdir(path.join(dir, "recordings"))).length;
    await svc.deleteWordRecording(db, ids["hs.minhanh"], mine.id);
    expect((await readdir(path.join(dir, "recordings"))).length).toBe(filesBefore - 1);
    const { deleted } = await svc.deleteWordHistory(db, ids["hs.minhanh"], entryId);
    expect(deleted).toBe(2);
    expect(await svc.wordHistory(db, ids["hs.minhanh"], entryId)).toHaveLength(0);
  });

  it("thời hạn lưu trữ: xóa bản ghi quá hạn (file + dữ liệu)", async () => {
    await db.execute(sql`update word_recordings set created_at = now() - interval '400 days'`);
    const r = await core.purgeExpiredRecordings(db);
    expect(r.word).toBeGreaterThan(0);
    expect(await svc.wordHistory(db, ids["hs.baokhang"], entryId)).toHaveLength(0);
    expect(await readdir(path.join(dir, "recordings"))).toHaveLength(0);
  });

  it("từ không tồn tại / bản ghi sai định dạng", async () => {
    await expect(svc.saveWordRecording(db, ids["hs.minhanh"], "00000000-0000-0000-0000-000000000000", { wav: wav() }, null)).rejects.toMatchObject({ status: 404 });
    await expect(svc.saveWordRecording(db, ids["hs.minhanh"], entryId, { wav: Buffer.from("xx") }, null)).rejects.toMatchObject({ status: 422 });
    expect(svc.practiceText("a, an")).toBe("a");
  });

  it("bản ghi dài hơn 30 giây: không gửi tới dịch vụ chấm, báo rõ (FAILED), không tính lượt", async () => {
    const before = calls;
    const long = Buffer.from(encodeWav(new Float32Array(16000 * 31).fill(0.05)));
    const r = await core.tryAssess(db, ids["hs.baokhang"], fake, long, "The water was too low.", "en-US");
    expect(r.status).toBe("FAILED");
    expect(r.assessment).toBeNull();
    expect(r.errorMessage).toMatch(/30 giây/);
    expect(calls).toBe(before);
    const ok = await core.tryAssess(db, ids["hs.baokhang"], fake, Buffer.from(encodeWav(new Float32Array(16000 * 29).fill(0.05))), "Hi.", "en-US");
    expect(ok.status).toBe("ASSESSED");
  });
});
