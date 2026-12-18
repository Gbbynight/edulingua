import { test, expect, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ACCOUNTS, login } from "./helpers";

/**
 * v0.8.11 – nâng cấp ứng dụng đã cài (PWA) từ service worker v0.8.9 lên bản hiện tại trên cùng một máy:
 *  - bộ đệm tệp tĩnh/trang ngoại tuyến của bản cũ được thay bằng bản mới (không chạy JS cũ khi mất mạng);
 *  - audio do bản cũ lưu KHÔNG có mã phiên bản bị bỏ (không phát audio lệch chữ chạy);
 *  - học liệu đã tải (IndexedDB) KHÔNG bị xóa – học sinh được nhắc tải lại bản mới;
 *  - bản mới vẫn mở được trang "Học ngoại tuyến" khi mất mạng.
 */
test.use({ launchOptions: { executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined } });

const swVersion = (page: Page) =>
  page.evaluate(async () => (await caches.keys()).filter((k) => k.startsWith("edulingua-static-")).map((k) => k.replace("edulingua-static-", "")));

test("ứng dụng đã cài bản v0.8.9 tự nâng cấp service worker mà không mất học liệu đã tải", async ({ page, context }) => {
  test.setTimeout(120_000);
  const oldSw = await readFile(path.resolve("e2e/fixtures/sw-v0.8.9.js"), "utf8");
  const currentSw = await readFile(path.resolve("public/sw.js"), "utf8");
  const currentVersion = /const VERSION = "([^"]+)"/.exec(currentSw)![1];
  expect(currentVersion, "bản mới phải đổi VERSION để máy học sinh nhận service worker mới").not.toBe("2026-12-16.1");

  // 1) Máy đang chạy service worker v0.8.9
  await context.route("**/sw.js", (route) => route.fulfill({ body: oldSw, contentType: "application/javascript", headers: { "Cache-Control": "no-cache" } }));
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/downloads");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await expect.poll(() => page.evaluate(() => Boolean(navigator.serviceWorker.controller))).toBe(true);
  await expect.poll(() => swVersion(page)).toEqual(["2026-12-16.1"]);

  // Dữ liệu do bản cũ để lại: audio KHÔNG mã phiên bản + gói truyện kiểu cũ (chưa có contentVersion/splitVersion)
  await page.evaluate(async () => {
    const c = await caches.open("edulingua-packs-audio");
    await c.put("/api/v1/stories/green-eco-market/audio", new Response(new Uint8Array(1000), { headers: { "Content-Type": "audio/mpeg" } }));
    await new Promise<void>((resolve, reject) => {
      const r = indexedDB.open("edulingua-packs", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("packs", { keyPath: "slug" });
      r.onsuccess = () => {
        const t = r.result.transaction("packs", "readwrite");
        t.objectStore("packs").put({
          format: 1, slug: "green-eco-market", title: "Green Eco Market", titleVi: "Phiên chợ Xanh", readingLevel: 2, cefrRange: "A2", summaryVi: "", source: null,
          body: '"Reduce, reuse, recycle!" he shouted with a big smile.', hasAudio: false, audioVersion: null,
          sync: { mode: "none", timings: null, source: null, note: null }, translations: [], savedAt: Date.now(), textBytes: 10, audioBytes: 0,
        });
        t.oncomplete = () => resolve();
        t.onerror = () => reject(t.error);
      };
    });
  });

  // 2) Triển khai bản mới: trình duyệt phát hiện sw.js đổi → cài & kích hoạt bản mới
  await context.unroute("**/sw.js");
  await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    await reg!.update();
  });
  await expect.poll(() => swVersion(page), { timeout: 30_000 }).toEqual([currentVersion]);
  const left = await page.evaluate(async () => {
    const keys = await caches.keys();
    const audio = (await (await caches.open("edulingua-packs-audio")).keys()).map((r) => new URL(r.url).pathname + new URL(r.url).search);
    return { keys: keys.filter((k) => k.startsWith("edulingua-")).sort(), audio };
  });
  expect(left.keys).toEqual(["edulingua-packs-audio", `edulingua-shell-${currentVersion}`, `edulingua-static-${currentVersion}`]);
  expect(left.audio, "audio cũ không có mã phiên bản phải bị bỏ").toEqual([]);

  // 3) Học liệu đã tải vẫn còn, được nhắc tải lại; mất mạng vẫn mở được trang học ngoại tuyến bằng bản mới
  await page.goto("/student/downloads");
  const row = page.locator('[data-testid="download-row"][data-slug="green-eco-market"]');
  await expect(row).toHaveAttribute("data-saved", "true");
  await expect(row).toHaveAttribute("data-outdated", "true");
  await context.setOffline(true);
  await page.goto("/offline");
  await expect(page.getByTestId("offline-hub")).toBeVisible();
  await expect(page.getByTestId("pack-legacy")).toBeVisible();
  await context.setOffline(false);
});
