import { test, expect, type Page } from "@playwright/test";
import { copyFile } from "node:fs/promises";
import path from "node:path";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { seedSyncStory, SYNC_SLUG, type Truth } from "./karaoke-helpers";

/**
 * Lỗi được báo (v0.8.9): giáo viên thay giọng đọc → máy học sinh đã tải truyện vẫn phát AUDIO CŨ (service worker
 * lấy bộ đệm theo đường dẫn) trong khi mốc chữ chạy là bản MỚI → chữ không khớp lời đọc.
 * Audio mới = audio cũ thêm 2 giây im lặng ở đầu (dài hơn 2 giây, mọi mốc từ dịch +2000 ms).
 */
test.describe.configure({ mode: "serial" });
test.use({ launchOptions: { executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined, args: ["--autoplay-policy=no-user-gesture-required"] } });

let truth: Truth;
test.beforeAll(async () => {
  truth = await seedSyncStory();
});
test.afterAll(async () => {
  await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
});

const audioDuration = async (page: Page) => {
  await page.waitForFunction(() => {
    const a = document.querySelector<HTMLAudioElement>("[data-testid=story-audio]");
    return a && Number.isFinite(a.duration) && a.duration > 0;
  });
  return page.evaluate(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.duration);
};

/** Giáo viên thay giọng đọc: audio mới ở đường dẫn mới + mốc thời gian mới (như khi tạo lại giọng Azure). */
async function replaceVoice() {
  await copyFile(path.resolve("e2e/fixtures/sync-story-v2.mp3"), path.resolve("storage/e2e/story-audio/sync-test-v2.mp3"));
  const [s] = await q<{ id: string }>(`select id from stories where slug = $1`, [SYNC_SLUG]);
  const [old] = await q<{ words: { startMs: number; endMs: number }[]; sentences: { startMs: number; endMs: number }[]; body_hash: string }>(
    `select words, sentences, body_hash from story_audio_timings where story_id = $1`, [s.id]);
  const shift = <T extends { startMs: number; endMs: number } | null>(x: T) => (x ? { startMs: x.startMs + 2000, endMs: x.endMs + 2000 } : null);
  await q(
    `insert into story_audio_timings (story_id, audio_path, source, status, granularity, coverage, body_hash, words, sentences)
     values ($1, 'story-audio/sync-test-v2.mp3', 'azure-tts', 'READY', 'word', 1, $2, $3, $4)`,
    [s.id, old.body_hash, JSON.stringify(old.words.map(shift)), JSON.stringify(old.sentences.map(shift))],
  );
  await q(`update stories set audio_path = 'story-audio/sync-test-v2.mp3', updated_at = now() where id = $1`, [s.id]);
}

test("giáo viên thay giọng đọc: máy đã tải truyện phải phát audio MỚI, báo có bản mới và cập nhật được (kể cả khi mất mạng)", async ({ page, context }) => {
  test.setTimeout(120_000);
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/downloads");
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  const row = page.locator(`[data-testid="download-row"][data-slug="${SYNC_SLUG}"]`);
  await row.getByTestId("download-one").click();
  await expect(row).toHaveAttribute("data-saved", "true");
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  const d1 = await audioDuration(page);
  expect(Math.abs(d1 - truth.durationMs / 1000)).toBeLessThan(0.3);

  await replaceVoice();

  // 1) Đang có mạng, mở truyện: phải phát audio MỚI khớp mốc chữ chạy mới
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  const d2 = await audioDuration(page);
  expect(d2, "phát audio mới (dài hơn 2 giây)").toBeGreaterThan(d1 + 1.5);
  // Thông báo bản đã tải trên máy đã cũ
  await expect(page.getByTestId("pack-outdated")).toBeVisible();

  // 2) Trang tải về báo có bản mới; cập nhật → bộ đệm chỉ còn audio mới
  await page.goto("/student/downloads");
  await expect(row).toHaveAttribute("data-outdated", "true");
  await row.getByTestId("update-pack").click();
  await expect(row).toHaveAttribute("data-outdated", "false");
  const cached = await page.evaluate(async () => {
    const c = await caches.open("edulingua-packs-audio");
    return Promise.all((await c.keys()).map(async (r) => ({ url: new URL(r.url).pathname + new URL(r.url).search, size: (await (await c.match(r))!.arrayBuffer()).byteLength })));
  });
  expect(cached.filter((x) => x.url.includes(SYNC_SLUG))).toHaveLength(1);
  expect(cached.find((x) => x.url.includes(SYNC_SLUG))!.size).toBe(173497); // đúng file audio mới

  // 3) Mất mạng: học ngoại tuyến dùng audio MỚI + mốc MỚI (khớp nhau)
  await context.setOffline(true);
  await page.goto(`/offline?story=${SYNC_SLUG}`);
  await expect(page.getByTestId("offline-reader")).toBeVisible();
  const d3 = await audioDuration(page);
  expect(Math.abs(d3 - d2)).toBeLessThan(0.3);
  await page.getByTestId("play-toggle").click();
  await page.waitForFunction(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.currentTime > 1.5);
  // Mốc mới dịch 2 giây: ở giây 1,5 chưa có từ nào được đọc (audio mới còn im lặng)
  await expect(page.locator('[data-word][data-k]')).toHaveCount(0);
  await page.getByTestId("play-toggle").click();
  await context.setOffline(false);
});
