import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("điện thoại 390px: bảng AI, dự tính, gợi ý không tràn ngang", async ({ page }) => {
  await login(page, ACCOUNTS.teacher);
  await page.goto("/teacher/exams/new?cach=paste");
  const lines = ["1. Lan ______ to school every day.", "A. go", "B. goes", "C. going", "D. gone", "Đáp án: A", "2. Nam ______ to school on foot.", "A. walk", "B. walks", "C. walking", "D. walked"];
  await page.getByTestId("paste-exam").evaluate((el, t) => {
    (el as HTMLElement).focus();
    const data = new DataTransfer();
    data.setData("text/html", t.map((l) => `<p>${l}</p>`).join(""));
    el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
  }, lines);
  await page.getByTestId("read-exam").click();
  const fits = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  await expect(page.getByTestId("ai-FILL")).toBeVisible({ timeout: 20_000 });
  await fits();
  if (process.env.SHOT) await page.getByTestId("ai-panel").screenshot({ path: `${process.env.SHOT}/m1.png` });
  await page.getByTestId("ai-FILL").click();
  await expect(page.getByTestId("ai-go")).toBeVisible();
  await fits();
  if (process.env.SHOT) await page.getByTestId("ai-plan").screenshot({ path: `${process.env.SHOT}/m2.png` });
  await page.getByTestId("ai-go").click();
  await expect(page.getByTestId("ai-item")).toHaveCount(2, { timeout: 20_000 });
  await fits();
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/m3.png`, fullPage: true });
});
