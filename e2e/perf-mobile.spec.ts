import { test, expect } from "@playwright/test";
import { writeFileSync, mkdirSync } from "node:fs";
import { ACCOUNTS, login } from "./helpers";

/**
 * Đo tốc độ trên MẠNG YẾU & THIẾT BỊ DI ĐỘNG (giả lập bằng Chrome DevTools – v0.8.5).
 * 3G chậm: trễ 400 ms, tải xuống/lên 400 kbit/s; CPU chậm 4 lần; màn hình 390 px.
 * Ghi số liệu vào docs/perf/mobile-3g.json. Ngưỡng kiểm tra rộng (trang dùng được trong 20 giây lần đầu).
 */
test.use({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
test.skip(({ browserName }) => browserName !== "chromium", "Cần Chrome DevTools Protocol");
test.setTimeout(300_000);

const PAGES = [
  { path: "/student", ready: "main" },
  { path: "/student/stories", ready: '[data-testid="story-card"]' },
  { path: "/student/stories/the-clever-crow", ready: '[data-testid="story-text"]' },
  { path: "/student/dictionary", ready: "main" },
];

test("học sinh trên điện thoại, mạng 3G chậm", async ({ page, context }) => {
  await login(page, ACCOUNTS.student);
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: false });
  const results: Record<string, unknown>[] = [];
  for (const visit of ["lần đầu (không cache)", "mở lại (có cache)"] as const) {
    if (visit.startsWith("lần đầu")) await cdp.send("Network.clearBrowserCache");
    await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 400, downloadThroughput: (400 * 1024) / 8, uploadThroughput: (400 * 1024) / 8 });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    for (const p of PAGES) {
      const t0 = Date.now();
      await page.goto(p.path, { waitUntil: "commit" });
      await page.locator(p.ready).first().waitFor({ state: "visible", timeout: 60_000 });
      const visibleMs = Date.now() - t0;
      await page.waitForLoadState("load", { timeout: 120_000 });
      const m = await page.evaluate(() => {
        const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
        const res = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
        const js = res.filter((r) => r.initiatorType === "script" || r.name.endsWith(".js"));
        return {
          ttfb: Math.round(nav.responseStart),
          domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
          load: Math.round(nav.loadEventEnd),
          htmlKB: Math.round(nav.transferSize / 1024),
          totalKB: Math.round((nav.transferSize + res.reduce((n, r) => n + r.transferSize, 0)) / 1024),
          jsKB: Math.round(js.reduce((n, r) => n + r.transferSize, 0) / 1024),
          requests: res.length + 1,
        };
      });
      results.push({ visit, page: p.path, visibleMs, ...m });
      if (visit.startsWith("lần đầu")) expect(visibleMs, `${p.path} hiển thị nội dung`).toBeLessThan(20_000);
    }
  }
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  mkdirSync("docs/perf", { recursive: true });
  writeFileSync("docs/perf/mobile-3g.json", JSON.stringify({ measuredAt: new Date().toISOString(), conditions: "3G chậm giả lập: trễ 400 ms, 400 kbit/s; CPU ×4; 390 px", results }, null, 2));
  console.table(results);
});
