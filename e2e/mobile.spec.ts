import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("mobile 390px: thanh điều hướng đáy, không tràn ngang", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  const bottom = page.getByRole("navigation", { name: "Điều hướng di động" });
  await expect(bottom).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Điều hướng chính" })).toBeHidden();
  for (const [label, url] of [["Hành trình", /\/student\/journey$/], ["Luyện", /\/student\/practice$/], ["Thư viện", /\/student\/library$/], ["Hôm nay", /\/student$/]] as const) {
    await bottom.getByRole("link", { name: label }).click();
    await expect(page).toHaveURL(url);
    await expect(bottom.getByRole("link", { name: label })).toHaveAttribute("aria-current", "page");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  }
  // Xứ Lạng: mở ứng dụng riêng ở tab mới
  const xl = bottom.getByRole("link", { name: /Xứ Lạng/ });
  await expect(xl).toHaveAttribute("href", /^https:\/\/discover-langson-ai\.vercel\.app/);
  await expect(xl).toHaveAttribute("target", "_blank");
  await expect(xl).toHaveAttribute("rel", /noopener/);
});

test("mobile 390px: từ điển có bộ lọc, Chạm để Nói mở dạng bảng dưới, không tràn ngang", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/dictionary");
  await page.getByTestId("dict-input").fill("water");
  const card = page.getByTestId("dict-results").locator("li").first();
  await expect(card).toContainText("water");
  await expect(page.getByTestId("dict-filters")).toBeVisible();
  let overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await card.getByTestId("practice-entry").click();
  await expect(page.getByTestId("pron-practice").getByTestId("start-record")).toBeInViewport();
  overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
