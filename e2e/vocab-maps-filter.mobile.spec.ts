import { test, expect } from "@playwright/test";
import topic from "../content/vocab/maps/topic.json";
import rhyme from "../content/vocab/maps/rhyme.json";
import { mapLevel, type VocabMap } from "../src/lib/vocab-maps";
import { ACCOUNTS, login } from "./helpers";

const count = (maps: unknown, level: string) => (maps as VocabMap[]).filter((m) => mapLevel(m) === level).length;

test("mind map: lọc theo mức khó, giữ mức khi đổi kiểu sơ đồ; từ mới tra được trong Từ điển", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/vocab/so-do?kieu=chu-de");
  const links = page.getByTestId("map-link"), levels = page.getByTestId("map-levels");
  await expect(links).toHaveCount(topic.length);
  await levels.getByRole("link", { name: /^Khó/ }).click();
  await expect(page).toHaveURL(/kieu=chu-de&muc=kho/);
  await expect(links).toHaveCount(count(topic, "hard"));
  await expect(levels.locator("[aria-current=page]")).toContainText(`Khó (${count(topic, "hard")})`);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  if (process.env.VOCAB_SHOTS) await page.screenshot({ path: `${process.env.VOCAB_SHOTS}/f1-filter.png` });
  await links.first().click();
  await page.getByTestId("back-link").click();
  await expect(links).toHaveCount(count(topic, "hard"));
  await page.getByRole("navigation", { name: "Kiểu sơ đồ" }).getByRole("link", { name: /Cùng vần/ }).click();
  await expect(links).toHaveCount(count(rhyme, "hard"));
  await levels.getByRole("link", { name: /^Tất cả/ }).click();
  await expect(links).toHaveCount(rhyme.length);

  await page.goto("/student/dictionary?q=landfill");
  await expect(page.getByRole("heading", { name: /^landfill/ })).toBeVisible();
});
