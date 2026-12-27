import { test, expect } from "@playwright/test";
import { login } from "./helpers";
import { ensureStudent, ensureMistakes } from "./review-helpers";
import { overflowing } from "./overflow-helpers";

/** v0.13 – Smart Review trên điện thoại 390px: không tràn ngang ở Hôm nay, trang Smart Review và phiên ôn. */
const SR = "hs.smartreview@edulingua.local";

test("Smart Review 390px: không tràn chữ/ngang", async ({ page }) => {
  test.setTimeout(90_000);
  await ensureStudent({ email: SR, name: "Đỗ Ôn Tập" }, true);
  await login(page, SR);
  await ensureMistakes(page, SR);
  for (const path of ["/student", "/student/review", "/student/review?tab=all", "/student/review/session?n=5"]) {
    await page.goto(path);
    await expect(page.locator("main")).toBeVisible();
    expect(await overflowing(page, 390), path).toEqual([]);
  }
  await expect(page.getByTestId("review-session")).toBeVisible();
  const opts = page.getByTestId("review-option");
  if (await opts.count()) await opts.first().click();
  else await page.getByTestId("review-input").fill("abc");
  await page.getByTestId("review-check").click();
  await expect(page.getByTestId("review-feedback")).toBeVisible();
  expect(await overflowing(page, 390), "phản hồi").toEqual([]);
});
