import { test, expect, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { seedSyncStory, SYNC_SLUG } from "./karaoke-helpers";
import { readFileSync } from "node:fs";

/**
 * v0.12.1 – Cập nhật ứng dụng từ bản 0.12.0 đang cài trên máy lên 0.12.1:
 * bộ đệm tệp tĩnh của bản cũ được dọn, truyện đã tải (audio + dữ liệu trên máy) còn nguyên, vẫn đọc được khi mất mạng.
 */
test.use({ launchOptions: { executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined } });
const NEW_VERSION = (JSON.parse(readFileSync("package.json", "utf8")) as { version: string }).version;
const OLD_VERSION = "0.12.0";

const cacheKeys = (page: Page) => page.evaluate(async () => (await caches.keys()).sort());

test.beforeAll(async () => {
  await seedSyncStory();
});
test.afterAll(async () => {
  await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
});

test(`cập nhật service worker ${OLD_VERSION} → bản mới: giữ truyện đã tải, dọn bộ đệm cũ`, async ({ page, context }) => {
  test.skip(test.info().project.name !== "desktop-chromium", "chạy 1 lần");
  test.setTimeout(120_000);
  expect(NEW_VERSION).not.toBe(OLD_VERSION);
  // Máy đang chạy bản cũ: phục vụ sw.js với số phiên bản 0.12.0
  await context.route("**/sw.js", async (route) => {
    const res = await route.fetch();
    const body = (await res.text()).replace(`const VERSION = "${NEW_VERSION}";`, `const VERSION = "${OLD_VERSION}";`);
    expect(body).toContain(`const VERSION = "${OLD_VERSION}";`);
    await route.fulfill({ response: res, body });
  });
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/downloads");
  await page.evaluate(async () => { await navigator.serviceWorker.ready; });
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  const row = page.locator(`[data-testid="download-row"][data-slug="${SYNC_SLUG}"]`);
  await row.getByTestId("download-one").click();
  await expect(row).toHaveAttribute("data-saved", "true");
  const before = await cacheKeys(page);
  expect(before).toContain(`edulingua-static-${OLD_VERSION}`);
  expect(before).toContain("edulingua-packs-audio");

  // Bản mới phát hành → trình duyệt kiểm tra sw.js, cài và kích hoạt bản mới
  await context.unroute("**/sw.js");
  await page.evaluate(async () => { await (await navigator.serviceWorker.getRegistration())!.update(); });
  await expect.poll(() => cacheKeys(page), { timeout: 30_000 }).toContain(`edulingua-static-${NEW_VERSION}`);
  await expect.poll(() => cacheKeys(page), { timeout: 30_000 }).not.toContain(`edulingua-static-${OLD_VERSION}`);
  const after = await cacheKeys(page);
  expect(after).not.toContain(`edulingua-shell-${OLD_VERSION}`);
  expect(after).toContain("edulingua-packs-audio");
  const audio = await page.evaluate(async () => (await (await caches.open("edulingua-packs-audio")).keys()).map((r) => new URL(r.url).pathname));
  expect(audio).toEqual([`/api/v1/stories/${SYNC_SLUG}/audio`]);

  // Truyện đã tải vẫn còn và đọc được khi mất mạng
  await page.reload();
  await expect(row).toHaveAttribute("data-saved", "true");
  await context.setOffline(true);
  await page.goto("/student/stories");
  await expect(page.getByTestId("offline-hub")).toBeVisible();
  await page.locator(`[data-testid="offline-pack"][data-slug="${SYNC_SLUG}"]`).getByTestId("offline-open").click();
  await expect(page.getByTestId("offline-reader")).toBeVisible();
  await context.setOffline(false);
});
