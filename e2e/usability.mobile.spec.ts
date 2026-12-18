import { test, expect } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { installMeter, measure, seedSyncStory, SYNC_SLUG, type Truth } from "./karaoke-helpers";

/**
 * v0.8.9 – Khả năng dùng trên ĐIỆN THOẠI: màn hình nhỏ (320/375 px), mạng yếu (3G chậm), máy cấu hình thấp (CPU chậm 6 lần).
 * Số liệu ghi vào docs/perf/mobile-usability.json.
 */
test.describe.configure({ mode: "serial" });
test.use({ launchOptions: { executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined, args: ["--autoplay-policy=no-user-gesture-required"] } });

let truth: Truth;
const report: Record<string, unknown> = {};
test.beforeAll(async () => {
  truth = await seedSyncStory();
});
test.afterAll(async () => {
  await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
  await mkdir("docs/perf", { recursive: true });
  await writeFile("docs/perf/mobile-usability.json", JSON.stringify({ measuredAt: new Date().toISOString(), report }, null, 1));
});

const PAGES = ["/student", "/student/stories", "/student/stories/the-clever-crow", `/student/stories/${SYNC_SLUG}`, "/student/downloads", "/student/dictionary", "/student/notebook", "/offline", "/install"];

for (const width of [320, 375]) {
  test(`màn hình ${width} px: không tràn ngang, chữ không bị cắt`, async ({ page }) => {
    await page.setViewportSize({ width, height: 667 });
    await login(page, ACCOUNTS.student);
    const overflow: string[] = [];
    for (const p of PAGES) {
      await page.goto(p);
      await page.locator("main").first().waitFor();
      const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, w: window.innerWidth }));
      if (r.sw > r.w + 1) overflow.push(`${p}: rộng ${r.sw}px > ${r.w}px`);
    }
    expect(overflow).toEqual([]);
  });
}

test("trình đọc trên màn hình nhỏ: thanh điều khiển gọn, nút đủ lớn để chạm, tùy chọn mở/đóng được", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await login(page, ACCOUNTS.student);
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  const bar = page.getByTestId("reader-controls");
  await expect(bar).toHaveAttribute("data-ready", "true");
  const h = (await bar.boundingBox())!.height;
  report.readerBarHeight375 = Math.round(h);
  expect(h).toBeLessThanOrEqual(667 * 0.3); // không che quá 30% màn hình khi đọc
  await expect(page.getByTestId("reader-options")).toBeHidden();
  for (const id of ["play-toggle", "replay-sentence", "restart", "options-toggle"]) {
    const b = (await page.getByTestId(id).boundingBox())!;
    expect(b.height, `${id} cao ≥ 44px`).toBeGreaterThanOrEqual(44);
  }
  await page.getByTestId("options-toggle").tap();
  await expect(page.getByTestId("reader-options")).toBeVisible();
  await expect(page.getByTestId("rate-picker")).toBeVisible();
  const r = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(r).toBeLessThanOrEqual(375);
  await page.getByTestId("options-toggle").tap();
  await expect(page.getByTestId("reader-options")).toBeHidden();
});

test("máy cấu hình thấp (CPU chậm 6 lần): chữ vẫn chạy đúng theo audio thật", async ({ page, context }) => {
  test.setTimeout(120_000);
  await login(page, ACCOUNTS.student);
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  await page.getByTestId("options-toggle").tap();
  await page.getByTestId("rate-picker").locator('[data-rate="1"]').tap();
  await page.getByTestId("options-toggle").tap();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 6 });
  await installMeter(page);
  await page.getByTestId("play-toggle").tap();
  await page.waitForFunction(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.ended, null, { timeout: truth.durationMs * 2 });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  const r = await measure(page, truth);
  report.lowEndKaraoke1x = r;
  console.log("[máy yếu CPU×6, 1.0x]", JSON.stringify(r));
  expect(r.missingHighlight).toBe(0);
  expect(r.medianAbsMs).toBeLessThanOrEqual(100);
  expect(r.p95AbsMs).toBeLessThanOrEqual(200);
});

for (const visit of ["lần đầu (chưa có gì trên máy)", "lần sau (đã có tệp ứng dụng trong bộ đệm)"] as const) {
  test(`mạng yếu (3G chậm) + CPU chậm 4 lần – ${visit}: nội dung hiện và nút nghe dùng được`, async ({ browser }) => {
    test.setTimeout(240_000);
    const first = visit.startsWith("lần đầu");
    // Lần đầu: chặn service worker để đo đúng như máy chưa từng mở ứng dụng
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: first ? "block" : "allow" });
    const page = await ctx.newPage();
    await login(page, ACCOUNTS.student);
    if (!first) {
      await page.goto("/student/stories/the-gift-of-the-magi");
      await page.evaluate(async () => { await navigator.serviceWorker.ready; });
      await page.goto("/student/stories/the-windmill-dream"); // tệp ứng dụng được lưu đệm khi dùng
      await page.getByTestId("reader-controls").waitFor();
    }
    // Lần đầu: máy chưa có phông chữ EduLingua (v0.8.11 hoãn tải phông tới khi trang tải xong)
    if (first) await page.evaluate(() => localStorage.removeItem("edulingua:fonts"));
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable");
    if (first) await cdp.send("Network.clearBrowserCache");
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 400, downloadThroughput: (400 * 1024) / 8, uploadThroughput: (400 * 1024) / 8 });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    const t0 = Date.now();
    await page.goto(`/student/stories/the-clever-crow`, { waitUntil: "commit" });
    await page.getByTestId("story-text").waitFor({ timeout: 60_000 });
    const textMs = Date.now() - t0;
    // Nút chỉ bật khi mã điều khiển đã sẵn sàng (trước đó hiện mờ, không có lần bấm mất tác dụng)
    await expect(page.getByTestId("reader-controls")).toHaveAttribute("data-ready", "true", { timeout: 120_000 });
    await page.getByTestId("options-toggle").tap();
    await expect(page.getByTestId("reader-options")).toBeVisible();
    const interactiveMs = Date.now() - t0;
    const m = await page.evaluate(() => {
      const res = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
      return { totalKB: Math.round((nav.transferSize + res.reduce((n, r) => n + r.transferSize, 0)) / 1024), jsKB: Math.round(res.filter((r) => r.name.endsWith(".js")).reduce((n, r) => n + r.transferSize, 0) / 1024) };
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    report[`slow3gReader ${visit}`] = { textMs, interactiveMs, ...m };
    console.log(`[3G chậm, trình đọc – ${visit}]`, JSON.stringify({ textMs, interactiveMs, ...m }));
    expect(textMs).toBeLessThan(first ? 15_000 : 8_000);
    // v0.8.11: lần đầu bấm được ≤ 10 s ngay cả với máy chủ thử HTTP/1.1 (trước: ~11 s); bản thật trên Vercel dùng HTTP/2 nên nhanh hơn
    expect(interactiveMs).toBeLessThan(first ? 10_000 : 15_000);
    await ctx.close();
  });
}
