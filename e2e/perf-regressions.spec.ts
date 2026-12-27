import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

/**
 * v0.12.1 – Hiệu năng: kiểm thử hồi quy cho các thay đổi tối ưu (không đo thời gian cố định).
 */
test.beforeEach(() => {
  test.skip(test.info().project.name !== "desktop-chromium", "chạy 1 lần");
});

const libraryLink = (page: import("@playwright/test").Page) =>
  page.getByRole("navigation", { name: "Điều hướng chính" }).getByRole("link", { name: "Thư viện" });

test("trang chủ học sinh: nội dung chính có ngay trong HTML trả về (không qua khung chờ)", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  const html = await (await page.request.get("/student")).text();
  expect(html).toContain('data-testid="next-card"');
  expect(html).not.toContain('aria-label="Đang tải"');
});

test("tải trước liên kết không chạy trang chưa mở (không lấy dữ liệu riêng của trang Thư viện)", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  const bodies: string[] = [];
  page.on("response", async (r) => {
    if (r.request().headers()["next-router-prefetch"] && r.url().includes("/student/library")) bodies.push(await r.text().catch(() => ""));
  });
  await page.goto("/student");
  await expect.poll(() => bodies.length, { timeout: 10_000 }).toBeGreaterThan(0);
  for (const b of bodies) expect(b).not.toContain("Đọc truyện, tra từ và ôn lại");
});

test("chuyển trang trên mạng chậm: có thanh tiến trình, sang trang mới thì tắt", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student");
  await page.waitForLoadState("networkidle"); // trang đã sẵn sàng (bấm trước đó sẽ là tải lại cả trang, không qua thanh)
  await page.route("**/student/library**", async (route) => {
    if (route.request().headers()["rsc"]) await new Promise((r) => setTimeout(r, 1500));
    await route.continue();
  });
  await libraryLink(page).click();
  await expect(page.getByTestId("nav-progress")).toBeVisible();
  await expect(page).toHaveURL(/\/student\/library/);
  await expect(page.getByRole("heading", { level: 1, name: "Thư viện" })).toBeVisible();
  await expect(page.getByTestId("nav-progress")).toHaveCount(0);
  // Bấm "Quay lại" về trang cũ: thanh không hiện lại
  await page.goBack();
  await expect(page).toHaveURL(/\/student$/);
  await expect(page.getByTestId("next-card")).toBeVisible();
  await expect(page.getByTestId("nav-progress")).toHaveCount(0);
});

test("lần đầu mở, phông chưa tải xong (mạng chậm, mất kết nối): chuyển trang vẫn giữ phông của máy, không lẫn phông", async ({ browser }) => {
  // Chặn service worker: yêu cầu do service worker gửi đi không đi qua page.route, phông vẫn tải được
  const ctx = await browser.newContext({ baseURL: test.info().project.use.baseURL, viewport: { width: 1280, height: 800 }, serviceWorkers: "block" });
  try {
    const page = await ctx.newPage();
    // Chặn tệp phông ngay từ đầu (trước khi đăng nhập) → trình tải phông ngầm không thể đặt cờ
    await page.route(/\.woff2(\?|$)/, (route) => route.abort());
    await login(page, ACCOUNTS.student);
    await page.evaluate(() => localStorage.removeItem("edulingua:fonts"));
    await page.goto("/student");
    await expect(page.locator("html")).toHaveClass(/fonts-pending/);
    await page.waitForLoadState("networkidle");
    await libraryLink(page).click();
    await expect(page.getByRole("heading", { level: 1, name: "Thư viện" })).toBeVisible();
    await expect(page.locator("html")).toHaveClass(/fonts-pending/);
    expect(await page.evaluate(() => localStorage.getItem("edulingua:fonts"))).toBeNull();
  } finally {
    await ctx.close();
  }
});

test("lần đầu mở: trang đang xem không đổi phông giữa chừng; trang kế tiếp dùng phông thiết kế D", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  // Chờ trình tải phông ngầm của trang trước xong (cờ đã đặt) rồi mới xóa cờ – tránh nó đặt lại cờ sau khi xóa
  await expect.poll(() => page.evaluate(() => localStorage.getItem("edulingua:fonts")), { timeout: 15_000 }).toBe("1");
  await page.reload(); // dừng mọi trình tải phông còn chạy của trang trước (trang có cờ không chạy trình tải mới)
  await page.evaluate(() => localStorage.removeItem("edulingua:fonts"));
  await page.goto("/student");
  await expect(page.locator("html")).toHaveClass(/fonts-pending/);
  // Phông được tải ngầm sau "load" và đánh dấu đã có trên máy; trang hiện tại vẫn giữ phông của máy
  await expect.poll(() => page.evaluate(() => localStorage.getItem("edulingua:fonts")), { timeout: 15_000 }).toBe("1");
  await expect(page.locator("html")).toHaveClass(/fonts-pending/);
  await libraryLink(page).click();
  await expect(page).toHaveURL(/\/student\/library/);
  await expect(page.locator("html")).not.toHaveClass(/fonts-pending/);
  // Phông Lexend thật sự đã có (không chỉ khai báo)
  expect(await page.evaluate(() => document.fonts.check('700 1em Lexend', "Aă"))).toBe(true);
  // Lần mở sau: không còn phông tạm
  await page.goto("/student");
  await expect(page.locator("html")).not.toHaveClass(/fonts-pending/);
});

test("Từ điển: trang kết quả đầu tiên có sẵn khi mở, không gọi lại API; gõ từ khóa thì tra như cũ", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  const browse: string[] = [];
  page.on("request", (r) => { if (r.url().includes("/api/v1/dictionary/browse")) browse.push(r.url()); });
  await page.goto("/student/dictionary");
  const results = page.locator("main h2[lang=en]");
  await expect(results.first()).toBeVisible();
  const n = await results.count();
  expect(n).toBeGreaterThan(0);
  await page.waitForLoadState("networkidle");
  expect(browse).toHaveLength(0);
  await page.getByTestId("dict-input").fill("environment");
  await expect.poll(() => browse.length).toBeGreaterThan(0);
  await expect(results.first()).toContainText("environment");
});

test("trình đọc truyện: ảnh bìa tải ngay với ưu tiên thấp (không chờ trang tải xong)", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  const html = await (await page.request.get("/student/stories/the-gift-of-the-magi")).text();
  const img = html.match(/<img[^>]*alt="Bìa truyện The Gift of the Magi"[^>]*>/)?.[0] ?? "";
  expect(img).toContain('loading="eager"');
  expect(img).toMatch(/fetchPriority="low"|fetchpriority="low"/);
});
