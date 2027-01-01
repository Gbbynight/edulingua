import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";

const REF = "map-work:write:1/2";
const clear = () => q(`delete from learning_activities where resource_ref = $1`, [REF]);

test.afterEach(clear);

test("trang Luyện báo số sơ đồ mind map đến hạn ôn", async ({ page }) => {
  const shot = (name: string) => (process.env.VOCAB_SHOTS ? page.screenshot({ path: `${process.env.VOCAB_SHOTS}/${name}.png` }) : null);
  await clear();
  await q(
    `insert into learning_activities (user_id, module, kind, resource_ref, activity_date) select id, 'UTILITIES', 'vocab.map', $2, current_date - 40 from users where email = $1`,
    [ACCOUNTS.student, REF],
  );
  await login(page, ACCOUNTS.student);
  await page.goto("/student/practice");
  const entry = page.getByRole("link", { name: /Từ vựng bằng mind map/ });
  await expect(entry).toContainText(/Hôm nay cần ôn \d+ sơ đồ/);
  await shot("d1-practice");
  await entry.click();
  await expect(page.getByTestId("map-due").locator('a[href*="/so-do/work?on=1"]')).toBeVisible();

  await page.goto("/student/vocab");
  await page.getByTestId("vocab-maps-link").scrollIntoViewIfNeeded();
  await shot("d2-vocab-link");
  await page.getByTestId("vocab-maps-link").click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Từ vựng bằng mind map");
});
