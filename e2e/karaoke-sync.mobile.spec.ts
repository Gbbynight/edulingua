import { test, expect } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { installMeter, measure, seedSyncStory, SYNC_SLUG, type Truth } from "./karaoke-helpers";

/** v0.8.8 – đồng bộ chữ chạy với audio thật trên giao diện điện thoại (390 px, cảm ứng). */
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
  await writeFile("docs/perf/karaoke-sync-mobile.json", JSON.stringify({ measuredAt: new Date().toISOString(), device: "Pixel 7 giả lập, 390×844, cảm ứng", results }, null, 1));
});

for (const rate of [0.5, 0.85, 1.2]) {
  test(`điện thoại – tốc độ ${rate}x`, async ({ page }) => {
    test.setTimeout(30_000 + (truth.durationMs / rate) * 1.5);
    await login(page, ACCOUNTS.student);
    await page.goto(`/student/stories/${SYNC_SLUG}`);
    await page.getByTestId("options-toggle").tap(); // điện thoại: tùy chọn nằm trong “Tùy chọn”
    await page.getByTestId("rate-picker").locator(`[data-rate="${rate}"]`).tap();
    await installMeter(page);
    await page.getByTestId("play-toggle").tap();
    await page.waitForFunction(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.ended, null, { timeout: (truth.durationMs / rate) * 1.5 });
    const r = await measure(page, truth);
    results[`${rate}x`] = r;
    console.log(`[điện thoại ${rate}x]`, JSON.stringify(r));
    expect(r.missingOnset + r.missingHighlight).toBe(0);
    expect(r.medianAbsMs).toBeLessThanOrEqual(100);
    expect(r.p95AbsMs).toBeLessThanOrEqual(200);
  });
}

test("điện thoại – tô sáng không làm xô lệch bố cục; câu đang đọc được cuộn vào màn hình", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  const box = async () => page.locator("[data-word]").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.width * 10), Math.round(r.height * 10)].join("x"); }));
  // Đo khi trang đã hiển thị xong (máy CI chậm: nội dung còn đang được “stream” vào vùng ẩn → mọi từ đo được 0×0)
  await expect(page.getByTestId("reader-controls")).toHaveAttribute("data-ready", "true");
  await page.evaluate(async () => { await document.fonts.ready; });
  const before = await box();
  expect(before.filter((b) => b.startsWith("0x") || b.endsWith("x0"))).toEqual([]);
  await page.getByTestId("options-toggle").tap();
  await page.getByTestId("rate-picker").locator('[data-rate="1.2"]').tap();
  await page.getByTestId("play-toggle").tap();
  await expect(page.locator('[data-k="current"]')).toHaveCount(1);
  expect(await box()).toEqual(before); // từ đang đọc (đậm) & đã đọc không đổi kích thước
  await page.waitForFunction(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.ended, null, { timeout: 30_000 });
  const last = page.locator("[data-sentence]").last();
  await expect(last).toBeInViewport();
});
