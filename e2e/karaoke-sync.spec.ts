import { test, expect } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { installMeter, measure, seedSyncStory, SYNC_SLUG, type Truth } from "./karaoke-helpers";
import { parseStory } from "../src/lib/story-text";
import { buildTimings, stateAt, timeline } from "../src/lib/word-timing";

/**
 * v0.8.8 – Đồng bộ chữ chạy với AUDIO THẬT, ở tất cả các mức tốc độ.
 * Mục tiêu (khi có mốc chuẩn): trung vị sai lệch ≤ 100 ms, 95% số từ ≤ 200 ms.
 * Đo bằng tín hiệu âm thanh thật đang phát (WebAudio), không dùng số liệu giả lập.
 */
test.describe.configure({ mode: "serial" });
test.use({ launchOptions: { executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined, args: ["--autoplay-policy=no-user-gesture-required"] } });

let truth: Truth;
const results: Record<string, unknown> = {};
test.beforeAll(async () => {
  truth = await seedSyncStory();
});
test.afterAll(async () => {
  await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
  await mkdir("docs/perf", { recursive: true });
  await writeFile("docs/perf/karaoke-sync-desktop.json", JSON.stringify({ measuredAt: new Date().toISOString(), audio: "e2e/fixtures/sync-story.mp3 (espeak-ng, MP3 64 kbps)", results }, null, 1));
});

for (const rate of [0.5, 0.65, 0.75, 0.85, 1, 1.2]) {
  test(`tốc độ ${rate}x: từ đổi màu đúng lúc giọng đọc đến từ đó`, async ({ page }) => {
    test.setTimeout(30_000 + (truth.durationMs / rate) * 1.5);
    await login(page, ACCOUNTS.student);
    await page.goto(`/student/stories/${SYNC_SLUG}`);
    await expect(page.getByTestId("sync-mode")).toHaveAttribute("data-mode", "word");
    await page.getByTestId("rate-picker").locator(`[data-rate="${rate}"]`).click();
    await installMeter(page);
    await page.getByTestId("play-toggle").click();
    await page.waitForFunction(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.ended, null, { timeout: (truth.durationMs / rate) * 1.5 });
    const r = await measure(page, truth);
    results[`${rate}x`] = r;
    console.log(`[đồng bộ ${rate}x]`, JSON.stringify(r));
    expect(r.missingOnset).toBe(0);
    expect(r.missingHighlight).toBe(0);
    expect(r.medianAbsMs).toBeLessThanOrEqual(100);
    expect(r.p95AbsMs).toBeLessThanOrEqual(200);
    // Kết thúc: mọi từ đã đọc có màu "đã đọc", không còn từ "đang đọc"
    await expect(page.locator('[data-k="current"]')).toHaveCount(0);
    await expect(page.locator('[data-word][data-k="done"]')).toHaveCount(truth.words.length);
  });
}

test("tạm dừng, tua, phát lại, đổi tốc độ: trạng thái tô sáng luôn khớp đúng vị trí audio", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  const parsed = parseStory(truth.body);
  const tl = timeline(buildTimings(parsed.sentences, truth.words.map((w) => ({ startMs: w.startMs, endMs: w.endMs }))));
  const expectState = async () => {
    const t = await page.evaluate(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.currentTime * 1000);
    const st = stateAt(tl, t, "word");
    const done = await page.locator('[data-word][data-k="done"]').count();
    const cur = await page.locator('[data-k="current"]').getAttribute("data-word").catch(() => null);
    expect(done + (cur ? 1 : 0)).toBe(st.passed + 1);
    expect(cur === null ? -1 : Number(cur)).toBe(st.current);
    await expect(page.locator("[data-k-active]")).toHaveAttribute("data-sentence", String(st.sentence));
  };
  await page.getByTestId("play-toggle").click();
  await page.waitForFunction(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.currentTime > 3.2);
  await page.getByTestId("play-toggle").click(); // tạm dừng
  await expect(page.getByTestId("play-toggle")).toContainText("Nghe đọc");
  await expectState();
  // Tua tới câu 4 khi đang dừng
  await page.evaluate((ms) => { document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.currentTime = ms / 1000 + 0.05; }, truth.words[parsed.sentences[3].startWord].startMs);
  await page.waitForFunction(() => !document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.seeking);
  await expect(page.locator("[data-k-active]")).toHaveAttribute("data-sentence", "3");
  await expectState();
  // Tua lùi về đầu câu 2 rồi phát tiếp ở 1.2x
  await page.evaluate((ms) => { document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.currentTime = ms / 1000 + 0.05; }, truth.words[parsed.sentences[1].startWord].startMs);
  await expect(page.locator("[data-k-active]")).toHaveAttribute("data-sentence", "1");
  await expectState();
  await page.getByTestId("rate-picker").locator('[data-rate="1.2"]').click();
  await page.getByTestId("play-toggle").click();
  await expect.poll(() => page.evaluate(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.playbackRate)).toBe(1.2);
  await page.waitForFunction((ms) => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.currentTime * 1000 > ms, truth.words[parsed.sentences[2].startWord].startMs + 300);
  await page.getByTestId("play-toggle").click();
  await expectState();
  // Phát lại từ đầu: xóa sạch tô sáng
  await page.getByTestId("restart").click();
  await expect(page.locator('[data-word][data-k]')).toHaveCount(0);
  // Tốc độ đã chọn được ghi nhớ sau khi tải lại trang
  await page.reload();
  await expect(page.getByTestId("rate-picker").locator('[data-rate="1.2"]')).toHaveAttribute("aria-pressed", "true");
});

test("nghe từng câu: phát đúng câu đó rồi tự dừng ở cuối câu", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  const parsed = parseStory(truth.body);
  const s = parsed.sentences[2];
  await page.locator(`[data-sentence="2"]`).getByTestId("play-sentence").click();
  await expect(page.locator("[data-k-active]")).toHaveAttribute("data-sentence", "2");
  await expect(page.getByTestId("play-toggle")).toContainText("Nghe đọc"); // tự dừng
  const t = await page.evaluate(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.currentTime * 1000);
  const end = truth.words[s.startWord + s.words.length - 1].endMs;
  expect(t).toBeGreaterThanOrEqual(end);
  expect(t).toBeLessThan(truth.words[parsed.sentences[3].startWord].startMs);
});
