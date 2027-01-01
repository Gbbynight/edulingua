import { test, expect } from "@playwright/test";
import rhyme from "../content/vocab/maps/rhyme.json";
import { ACCOUNTS, login } from "./helpers";

test("mind map cùng vần: thấy âm chung, phần cùng vần tô màu, che từ khi điền lại", async ({ page }) => {
  const shot = (name: string) => (process.env.VOCAB_SHOTS ? page.screenshot({ path: `${process.env.VOCAB_SHOTS}/${name}.png` }) : null);
  const noOverflow = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await login(page, ACCOUNTS.student);
  await page.goto("/student/vocab/so-do");
  await page.getByRole("link", { name: `Cùng vần (${rhyme.length})` }).click();
  await expect(page.getByTestId("map-link")).toHaveCount(rhyme.length);
  await expect(page.getByRole("heading", { name: /Âm đôi/ })).toBeVisible();
  await noOverflow();
  await shot("r1-hub");
  await page.locator('[data-testid=map-link][href$="/van-cake"]').click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cùng vần: cake /eɪk/");
  await expect(page.locator('[data-testid=map-node][data-word="break"] [data-testid=map-word] span')).toHaveText("eak");
  await noOverflow();
  await shot("r2-look");
  await page.getByRole("button", { name: "Sang bước Điền lại" }).click();
  await expect(page.getByText("Các từ đều kết thúc bằng âm /eɪk/.")).toBeVisible();
  await expect(page.locator('[data-testid=map-node][data-word="break"]')).not.toContainText("break");
  await noOverflow();
  await shot("r3-fill");
});
