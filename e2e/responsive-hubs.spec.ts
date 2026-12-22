import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

// v0.12.0: 5 mục chính không tràn ngang, vùng bấm thanh dưới ≥ 44 px ở mọi chiều rộng điện thoại yêu cầu.
const WIDTHS = [320, 360, 375, 390, 412, 430];
const PAGES = ["/student", "/student/journey", "/student/practice", "/student/library", "/student/discover-lang-son"];

test("5 mục chính ở 320–430 px: không tràn ngang, thanh dưới đủ lớn", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop-chromium", "chạy một lần, tự đổi kích thước");
  await login(page, ACCOUNTS.student);
  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: 760 });
    for (const p of PAGES) {
      await page.goto(p);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${p} @${w}px`).toBeLessThanOrEqual(1);
      const sizes = await page.getByRole("navigation", { name: "Điều hướng di động" }).getByRole("link").evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return [r.width, r.height]; }));
      expect(sizes).toHaveLength(5);
      for (const [rw, rh] of sizes) {
        expect(rw, `${p} @${w}px`).toBeGreaterThanOrEqual(44);
        expect(rh, `${p} @${w}px`).toBeGreaterThanOrEqual(44);
      }
    }
  }
});
