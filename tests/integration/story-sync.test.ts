import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import type { SpeechTimingProvider } from "@/server/ai/speech-timing";
import { parseStory } from "@/lib/story-text";

/** v0.8.8 – mốc thời gian từng từ (lưu 1 lần, dùng lại), bản dịch câu (giáo viên sửa & duyệt), chịu được CSDL chưa migrate. */
let db: DB;
let svc: typeof import("@/server/services/story-sync.service");
let story: typeof import("@/server/services/story.service");
const ids: Record<string, string> = {};
const roles: Record<string, "STUDENT" | "TEACHER" | "ADMIN"> = {};
let dir = "";
const actor = (u: string) => ({ id: ids[u], role: roles[u] });
const storyId = async (slug: string) => ((await db.execute(sql`select id from stories where slug = ${slug}`)).rows[0] as { id: string }).id;

/** Nhà cung cấp giả lập CHỈ để kiểm thử luồng lưu/dùng lại – không dùng để kết luận độ chính xác đồng bộ. */
function fakeProvider(calls: { n: number }, opts: { skipEvery?: number } = {}): SpeechTimingProvider {
  const timed = (text: string) =>
    parseStory(text).sentences.flatMap((s) => s.words).map((w, i) => ({ text: w, startMs: i * 400, endMs: i * 400 + 300 })).filter((_, i) => !opts.skipEvery || i % opts.skipEvery !== 0);
  return {
    name: "fake",
    async synthesize(text) {
      calls.n++;
      return { audio: Buffer.from("ID3fake-mp3"), mime: "audio/mpeg", boundaries: timed(text) };
    },
    async transcribe() {
      calls.n++;
      const [s] = (await db.execute(sql`select body from stories where slug = 'green-eco-market'`)).rows as { body: string }[];
      return timed(s.body);
    },
  };
}

beforeAll(async () => {
  db = await freshDatabase();
  dir = await mkdtemp(path.join(tmpdir(), "edulingua-sync-"));
  process.env.STORAGE_DIR = dir;
  svc = await import("@/server/services/story-sync.service");
  story = await import("@/server/services/story.service");
  for (const r of (await db.execute(sql`select id, email, role from users`)).rows as { id: string; email: string; role: "STUDENT" }[]) {
    const k = r.email.split("@")[0];
    ids[k] = r.id;
    roles[k] = r.role;
  }
  await db.execute(sql`update stories set status = 'PUBLISHED', rights_confirmed = true`);
}, 120_000);
afterAll(async () => {
  await (await import("@/server/db/client")).closeDb();
  await rm(dir, { recursive: true, force: true });
});

describe("Bản dịch từng câu", () => {
  it("học liệu mẫu có bản dịch đề xuất (nháp) cho mọi câu; MẶC ĐỊNH học sinh không thấy bản chưa duyệt", async () => {
    const n = ((await db.execute(sql`select count(*)::int n from story_translations where status = 'DRAFT' and origin = 'seed'`)).rows[0] as { n: number }).n;
    // 5 truyện mẫu + 5 bài Khám phá Xứ Lạng (v0.11.0: 18 + 17 + 15 + 15 + 14 câu)
    expect(n).toBe(22 + 21 + 26 + 26 + 25 + 18 + 17 + 15 + 15 + 14);
    const r = await story.getStoryForReader(db, actor("hs.minhanh"), "the-clever-crow");
    expect(r.translations).toEqual([]);
  });

  it("quản trị viên cho phép bản dịch tham khảo → học sinh thấy kèm trạng thái nháp; tắt lại → ẩn", async () => {
    const settings = await import("@/server/services/settings.service");
    await expect(settings.setSetting(db, actor("gv.lananh"), "translations.showDrafts", true)).rejects.toMatchObject({ status: 403 });
    await settings.setSetting(db, actor("admin"), "translations.showDrafts", true);
    const r = await story.getStoryForReader(db, actor("hs.minhanh"), "the-clever-crow");
    expect(r.translations).toHaveLength(22);
    expect(r.translations[0]).toEqual({ index: 0, textVi: "Đó là một ngày hè nóng nực.", status: "DRAFT" });
    await settings.setSetting(db, actor("admin"), "translations.showDrafts", false);
    expect((await story.getStoryForReader(db, actor("hs.minhanh"), "the-clever-crow")).translations).toEqual([]);
    const a = (await db.execute(sql`select count(*)::int n from audit_logs where action = 'settings.update'`)).rows[0] as { n: number };
    expect(a.n).toBe(2);
  });

  it("giáo viên sửa & duyệt; học sinh không được sửa; cập nhật học liệu không ghi đè bản giáo viên", async () => {
    const id = await storyId("the-clever-crow");
    await svc.saveTranslation(db, actor("gv.lananh"), id, 1, { textVi: "Đã mấy tuần liền trời không mưa, ruộng đồng khô nẻ.", approve: true });
    await expect(svc.saveTranslation(db, actor("hs.minhanh"), id, 1, { textVi: "x", approve: true })).rejects.toMatchObject({ status: 403 });
    const { updateContent } = await import("@/server/db/update-content");
    await updateContent(db);
    const r = await story.getStoryForReader(db, actor("hs.minhanh"), "the-clever-crow");
    expect(r.translations).toEqual([{ index: 1, textVi: "Đã mấy tuần liền trời không mưa, ruộng đồng khô nẻ.", status: "APPROVED" }]);
    const audit = (await db.execute(sql`select count(*)::int n from audit_logs where action = 'story.translation_approved'`)).rows[0] as { n: number };
    expect(audit.n).toBeGreaterThan(0);
    await svc.approveTranslations(db, actor("gv.lananh"), id, [2, 3]);
    const t = await svc.getTranslations(db, id, parseStory((await db.execute(sql`select body from stories where id = ${id}`)).rows[0].body as string).sentences);
    expect(t.filter((x) => x.status === "APPROVED").map((x) => x.index)).toEqual([1, 2, 3]);
  });

  it("câu gốc bị sửa → bản đã duyệt bị ẩn và phải DUYỆT LẠI; duyệt lại → học sinh thấy lại", async () => {
    const id = await storyId("the-clever-crow");
    await svc.approveTranslations(db, actor("gv.lananh"), id, [19]);
    expect((await story.getStoryForReader(db, actor("hs.minhanh"), "the-clever-crow")).translations.map((t) => t.index)).toContain(19);
    await db.execute(sql`update stories set body = replace(body, 'He was very happy.', 'He was very, very happy.') where slug = 'the-clever-crow'`);
    expect((await story.getStoryForReader(db, actor("hs.minhanh"), "the-clever-crow")).translations.map((t) => t.index)).not.toContain(19);
    const body = ((await db.execute(sql`select body from stories where id = ${id}`)).rows[0] as { body: string }).body;
    const t = (await svc.getTranslations(db, id, parseStory(body).sentences)).find((x) => x.index === 19)!;
    expect(t).toMatchObject({ stale: true, sourceText: "He was very happy." });
    const list = await svc.listStoriesForSync(db, actor("gv.lananh"));
    expect(list.find((x) => x.slug === "the-clever-crow")!.needsReview).toBe(1);
    await svc.approveTranslations(db, actor("gv.lananh"), id, [19]);
    expect((await story.getStoryForReader(db, actor("hs.minhanh"), "the-clever-crow")).translations.map((x) => x.index)).toContain(19);
  });

  it("chưa cấu hình dịch máy → báo rõ, không tạo bản dịch giả", async () => {
    await expect(svc.generateMissingTranslations(db, actor("gv.lananh"), await storyId("the-clever-crow"), null)).rejects.toMatchObject({ status: 503, code: "AI_NOT_CONFIGURED" });
  });
});

describe("Mốc thời gian từng từ: tạo một lần, dùng lại mọi lần nghe", () => {
  it("chưa cấu hình dịch vụ giọng nói → 503, truyện vẫn đọc được (không có mốc)", async () => {
    await expect(svc.createTtsAudio(db, actor("gv.lananh"), await storyId("the-windmill-dream"), { provider: null, voice: "en-US-JennyNeural" })).rejects.toMatchObject({ code: "AI_NOT_CONFIGURED" });
    const r = await story.getStoryForReader(db, actor("hs.minhanh"), "the-windmill-dream");
    expect(r.sync).toMatchObject({ mode: "none", timings: null });
  });

  it("Azure TTS: lưu audio + mốc WordBoundary; đọc lại nhiều lần KHÔNG gọi lại dịch vụ", async () => {
    const calls = { n: 0 };
    const r = await svc.createTtsAudio(db, actor("gv.lananh"), await storyId("the-windmill-dream"), { provider: fakeProvider(calls), voice: "en-US-JennyNeural" });
    expect(r).toMatchObject({ granularity: "word", coverage: 1 });
    for (let k = 0; k < 3; k++) {
      const s = await story.getStoryForReader(db, actor("hs.minhanh"), "the-windmill-dream");
      expect(s.hasAudio).toBe(true);
      expect(s.sync.mode).toBe("word");
      expect(s.sync.timings!.words[1]).toEqual({ startMs: 400, endMs: 700 });
    }
    expect(calls.n).toBe(1);
    // Truyện đã có audio → không tự thay nếu không xác nhận
    await expect(svc.createTtsAudio(db, actor("gv.lananh"), await storyId("the-windmill-dream"), { provider: fakeProvider(calls), voice: "x" })).rejects.toMatchObject({ code: "AUDIO_EXISTS" });
    await expect(svc.createTtsAudio(db, actor("hs.minhanh"), await storyId("the-windmill-dream"), { provider: fakeProvider(calls), voice: "x" })).rejects.toMatchObject({ status: 403 });
  });

  it("căn audio tải lên: khớp tốt → lưu mốc; khớp kém → báo lỗi rõ, giữ chế độ không tô theo từ", async () => {
    const id = await storyId("green-eco-market");
    await db.execute(sql`update stories set audio_path = 'story-audio/teacher.mp3', audio_mime = 'audio/mpeg' where id = ${id}`);
    const { mkdir, writeFile } = await import("node:fs/promises");
    await mkdir(path.join(dir, "story-audio"), { recursive: true });
    await writeFile(path.join(dir, "story-audio/teacher.mp3"), "ID3teacher");
    const bad = { n: 0 };
    await expect(svc.alignStoryAudio(db, actor("gv.lananh"), id, { provider: fakeProvider(bad, { skipEvery: 1 }) })).rejects.toMatchObject({ code: "ALIGN_LOW_COVERAGE" });
    expect((await story.getStoryForReader(db, actor("hs.minhanh"), "green-eco-market")).sync).toMatchObject({ mode: "none", note: expect.stringContaining("Chỉ khớp được") });
    const partial = await svc.alignStoryAudio(db, actor("gv.lananh"), id, { provider: fakeProvider({ n: 0 }, { skipEvery: 4 }) });
    expect(partial.granularity).toBe("sentence"); // 75% < 85% → chỉ tô theo câu
    const ok = await svc.alignStoryAudio(db, actor("gv.lananh"), id, { provider: fakeProvider({ n: 0 }) });
    expect(ok).toMatchObject({ granularity: "word", coverage: 1 });
    expect((await story.getStoryForReader(db, actor("hs.minhanh"), "green-eco-market")).sync.mode).toBe("word");
  });

  it("nội dung truyện bị sửa sau khi căn → không dùng mốc cũ (tránh tô lệch)", async () => {
    await db.execute(sql`update stories set body = body || ' The end.' where slug = 'green-eco-market'`);
    const s = await story.getStoryForReader(db, actor("hs.minhanh"), "green-eco-market");
    expect(s.sync).toMatchObject({ mode: "none", note: expect.stringContaining("cần căn lại") });
  });
});

describe("CSDL production chưa chạy migration 0009", () => {
  it("trang đọc vẫn chạy: không có mốc, không có bản dịch (không lỗi 500)", async () => {
    await db.execute(sql`alter table story_translations rename to story_translations_x`);
    await db.execute(sql`alter table story_audio_timings rename to story_audio_timings_x`);
    await db.execute(sql`alter table app_settings rename to app_settings_x`);
    try {
      const r = await story.getStoryForReader(db, actor("hs.minhanh"), "the-windmill-dream");
      expect(r.translations).toEqual([]);
      expect(r.sync.mode).toBe("none");
      await expect(svc.saveTranslation(db, actor("gv.lananh"), await storyId("the-windmill-dream"), 0, { textVi: "x", approve: false })).rejects.toMatchObject({ code: "MIGRATION_PENDING" });
    } finally {
      await db.execute(sql`alter table story_translations_x rename to story_translations`);
      await db.execute(sql`alter table story_audio_timings_x rename to story_audio_timings`);
      await db.execute(sql`alter table app_settings_x rename to app_settings`);
    }
  });
});

describe("Mã phiên bản gói học liệu (lỗi audio cũ sau khi giáo viên thay giọng đọc)", () => {
  it("không đổi khi không có gì thay đổi; đổi khi thay audio, căn lại mốc, duyệt bản dịch", async () => {
    const slug = "the-secret-of-the-lighthouse";
    const v = async () => {
      const r = await story.getStoryForReader(db, actor("hs.minhanh"), slug);
      return { audio: r.audioVersion, content: r.contentVersion };
    };
    const a = await v();
    expect(a.audio).toBeNull();
    expect(await v()).toEqual(a); // ổn định
    const id = await storyId(slug);
    await db.execute(sql`update stories set audio_path = 'story-audio/a1.mp3' where id = ${id}`);
    const b = await v();
    expect(b.audio).not.toBeNull();
    expect(b.content).not.toBe(a.content);
    await db.execute(sql`update stories set audio_path = 'story-audio/a2.mp3' where id = ${id}`);
    const c = await v();
    expect(c.audio).not.toBe(b.audio); // thay file giọng đọc → phiên bản audio mới
    await svc.approveTranslations(db, actor("gv.lananh"), id, [0]);
    const d = await v();
    expect(d.audio).toBe(c.audio);
    expect(d.content).not.toBe(c.content); // bản dịch mới được duyệt → gói đã tải cần cập nhật
  });
});
