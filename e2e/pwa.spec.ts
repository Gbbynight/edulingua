import { test, expect, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { progressOf, q, resetProgress } from "./db";
import { seedSyncStory, SYNC_SLUG } from "./karaoke-helpers";

/**
 * v0.8.9 – PWA: cài lên màn hình chính, service worker, tải học liệu, học khi mất mạng rồi đồng bộ, quản lý dung lượng.
 * Kiểm tra quyền riêng tư: bộ đệm KHÔNG chứa trang cá nhân, API riêng tư, thông tin đăng nhập, bản ghi âm.
 */
test.describe.configure({ mode: "serial" });
test.use({ launchOptions: { executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined, args: ["--autoplay-policy=no-user-gesture-required"] } });

const cacheUrls = (page: Page) =>
  page.evaluate(async () => {
    const out: Record<string, string[]> = {};
    for (const k of await caches.keys()) out[k] = (await (await caches.open(k)).keys()).map((r) => new URL(r.url).pathname);
    return out;
  });
const swReady = async (page: Page) => {
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  // Trang được service worker điều khiển từ lần tải sau
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
};

test.beforeAll(async () => {
  await seedSyncStory();
});
test.afterAll(async () => {
  await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
});

test("manifest, biểu tượng & thẻ cài đặt iPhone/Android", async ({ page, request }) => {
  const m = await (await request.get("/manifest.webmanifest")).json();
  expect(m).toMatchObject({ short_name: "EduLingua", display: "standalone", start_url: "/student?source=pwa", scope: "/", lang: "vi" });
  const sizes = m.icons.map((i: { sizes: string; purpose: string }) => `${i.sizes}:${i.purpose}`);
  expect(sizes).toEqual(expect.arrayContaining(["192x192:any", "512x512:any", "512x512:maskable"]));
  for (const i of [...m.icons.map((x: { src: string }) => x.src), "/icons/apple-touch-icon.png"]) {
    const r = await request.get(i);
    expect(r.status()).toBe(200);
    expect(r.headers()["content-type"]).toBe("image/png");
  }
  const sw = await request.get("/sw.js");
  expect(sw.headers()["cache-control"]).toContain("no-cache");
  await page.goto("/install");
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute("href", "/manifest.webmanifest");
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute("href", /apple-touch-icon\.png/);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#1E1B4B");
  await expect(page.getByTestId("guide-android")).toContainText("Thêm vào màn hình chính");
  await expect(page.getByTestId("guide-ios")).toContainText("Thêm vào Màn hình chính");
});

test("hướng dẫn tự nhận biết iPhone", async ({ browser }) => {
  const ctx = await browser.newContext({ userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1", viewport: { width: 375, height: 667 } });
  const p = await ctx.newPage();
  await p.goto("/install");
  await expect(p.getByTestId("install-guide")).toHaveAttribute("data-platform", "ios");
  await ctx.close();
});

test("tải truyện về máy → mất mạng vẫn đọc, nghe (audio từ máy), chữ chạy; có mạng lại thì tiến độ tự đồng bộ", async ({ page, context }) => {
  test.setTimeout(120_000);
  await resetProgress(ACCOUNTS.student2, SYNC_SLUG);
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/downloads");
  await swReady(page);
  for (const slug of [SYNC_SLUG, "the-clever-crow"]) {
    await page.locator(`[data-testid="download-row"][data-slug="${slug}"]`).getByTestId("download-one").click();
    await expect(page.locator(`[data-testid="download-row"][data-slug="${slug}"]`)).toHaveAttribute("data-saved", "true");
  }
  await expect(page.getByTestId("downloads-usage")).toContainText("Đã tải 2 truyện");

  // Quyền riêng tư: chỉ tệp tĩnh, trang /offline & /install và audio truyện đã tải
  const caches1 = await cacheUrls(page);
  const all = Object.values(caches1).flat();
  expect(all.filter((u) => u.startsWith("/api/") && !/^\/api\/v1\/stories\/[a-z0-9-]+\/audio$/.test(u))).toEqual([]);
  expect(all.filter((u) => /^\/(student|teacher|admin|login|exam)/.test(u))).toEqual([]);
  expect(all.filter((u) => /recording/.test(u))).toEqual([]);
  expect(caches1["edulingua-packs-audio"]).toEqual([`/api/v1/stories/${SYNC_SLUG}/audio`]);

  // MẤT MẠNG
  await context.setOffline(true);
  await page.goto("/student/stories");
  await expect(page.getByTestId("offline-hub")).toBeVisible();
  await expect(page.getByTestId("offline-pack")).toHaveCount(2);
  await page.locator(`[data-testid="offline-pack"][data-slug="${SYNC_SLUG}"]`).getByTestId("offline-open").click();
  await expect(page.getByTestId("offline-reader")).toBeVisible();
  await expect(page.getByTestId("sync-mode")).toHaveAttribute("data-mode", "word");
  await page.getByTestId("play-toggle").click();
  await expect(page.locator('[data-word][data-k="done"]').first()).toBeVisible(); // chữ chạy theo audio đã tải
  await expect(page.locator("[data-k-active]")).toHaveAttribute("data-sentence", "1", { timeout: 15_000 }); // nghe trọn câu 1
  // Tua (HTTP Range từ bộ đệm)
  await page.evaluate(() => { const a = document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!; a.currentTime = 12; });
  await page.waitForFunction(() => { const a = document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!; return a.currentTime > 12.3; });
  await page.getByTestId("play-toggle").click();
  await expect(page.getByTestId("practice-sentence")).toHaveCount(0); // ghi âm cần mạng → ẩn
  expect(await progressOf(ACCOUNTS.student2, SYNC_SLUG)).toBeNull(); // máy chủ chưa nhận gì

  // CÓ MẠNG LẠI → tiến độ đọc/nghe ngoại tuyến tự gửi
  await context.setOffline(false);
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await expect.poll(async () => (await progressOf(ACCOUNTS.student2, SYNC_SLUG))?.sentences_listened.length ?? 0, { timeout: 15_000 }).toBeGreaterThan(0);
});

test("quản lý dung lượng: xóa từng truyện, xóa tất cả (xóa cả audio trong bộ đệm)", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/downloads");
  await swReady(page);
  await page.getByTestId("download-all").click(); // mỗi phiên trình duyệt kiểm thử bắt đầu với bộ nhớ trống
  await expect(page.getByTestId("downloads-msg")).toContainText("Đã tải");
  const n = await page.getByTestId("download-row").count();
  await expect(page.locator('[data-testid="download-row"][data-saved="true"]')).toHaveCount(n);
  const audio = (await cacheUrls(page))["edulingua-packs-audio"];
  expect(audio).toContain(`/api/v1/stories/${SYNC_SLUG}/audio`);
  expect(audio.every((u) => /^\/api\/v1\/stories\/[a-z0-9-]+\/audio$/.test(u))).toBe(true);
  await page.locator(`[data-testid="download-row"][data-slug="${SYNC_SLUG}"]`).getByTestId("delete-pack").click();
  await expect(page.locator(`[data-testid="download-row"][data-slug="${SYNC_SLUG}"]`)).toHaveAttribute("data-saved", "false");
  expect((await cacheUrls(page))["edulingua-packs-audio"] ?? []).not.toContain(`/api/v1/stories/${SYNC_SLUG}/audio`);
  await page.getByTestId("delete-all").click();
  await page.getByTestId("confirm-delete-all").click();
  await expect(page.getByTestId("downloads-msg")).toContainText("Đã xóa toàn bộ");
  await expect(page.locator('[data-testid="download-row"][data-saved="true"]')).toHaveCount(0);
  expect((await cacheUrls(page))["edulingua-packs-audio"] ?? []).toEqual([]);
});

test("đăng xuất: học ngoại tuyến không ghi tiến độ cho tài khoản cũ", async ({ page, context }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/downloads");
  await swReady(page);
  await page.locator('[data-testid="download-row"][data-slug="the-clever-crow"]').getByTestId("download-one").click();
  await expect(page.locator('[data-testid="download-row"][data-slug="the-clever-crow"]')).toHaveAttribute("data-saved", "true");
  await page.locator("button[aria-haspopup=menu]").click();
  await page.getByRole("menuitem", { name: "Đăng xuất" }).click();
  await expect(page).toHaveURL(/\/login/);
  await context.setOffline(true);
  await page.goto("/offline?story=the-clever-crow");
  await expect(page.getByTestId("offline-reader")).toBeVisible();
  await expect(page.getByTestId("offline-no-user")).toBeVisible();
  await context.setOffline(false);
});
