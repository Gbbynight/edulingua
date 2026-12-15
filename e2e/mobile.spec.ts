import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("mobile 390px: thanh điều hướng đáy, không tràn ngang", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  const bottom = page.getByRole("navigation", { name: "Điều hướng di động" });
  await expect(bottom).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Điều hướng chính" })).toBeHidden();
  for (const [label, url] of [["Luyện nói", /speaking/], ["Truyện", /stories/], ["Từ điển", /dictionary/], ["Đề HSG", /hsg/], ["Hành trình", /student$/]] as const) {
    await bottom.getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(url);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  }
});
