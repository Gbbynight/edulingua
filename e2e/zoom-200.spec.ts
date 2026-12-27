import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

/**
 * v0.12 – Phóng to 200% (WCAG 1.4.4/1.4.10): cửa sổ 1280×900 phóng 200% ≈ khung nhìn 640×450, tỉ lệ điểm ảnh 2.
 * Mỗi trang: không tràn ngang, tiêu đề chính hiển thị.
 */
const PAGES: Record<string, string[]> = {
  [ACCOUNTS.student]: ["/student", "/student/stories", "/student/hsg", "/student/practice", "/student/library"],
  [ACCOUNTS.teacher]: ["/teacher", "/teacher/lessons", "/teacher/hsg"],
  [ACCOUNTS.admin]: ["/admin", "/admin/hsg"],
};

test.use({ viewport: { width: 640, height: 450 }, deviceScaleFactor: 2 });

for (const [email, paths] of Object.entries(PAGES)) {
  test(`phóng to 200%: ${email.split("@")[0]}`, async ({ page }) => {
    test.skip(test.info().project.name !== "desktop-chromium", "chạy 1 lần");
    await login(page, email);
    for (const path of paths) {
      await page.goto(path);
      const h1 = page.getByRole("heading", { level: 1 }).first();
      await expect(h1, path).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${path} tràn ngang`).toBeLessThanOrEqual(0);
    }
  });
}
