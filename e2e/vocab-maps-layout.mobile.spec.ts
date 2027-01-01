import { test, expect, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

/** Các ô của sơ đồ bị thẻ nghĩa đè lên, tính theo phần diện tích nhìn thấy. */
const covered = (page: Page, panel: string, only?: string) =>
  page.evaluate(([id, word]) => {
    const p = document.querySelector(`[data-testid=${id}]`)!.getBoundingClientRect();
    return [...document.querySelectorAll<HTMLElement>("[data-testid=map-node]")].filter((n) => {
      const r = n.getBoundingClientRect();
      return (!word || n.dataset.word === word) && Math.min(r.right, p.right) - Math.max(r.left, p.left) > 1 && Math.min(r.bottom, p.bottom) - Math.max(r.top, p.top) > 1;
    }).map((n) => n.dataset.word);
  }, [panel, only] as const);

test("mind map: thẻ nghĩa không che sơ đồ trên màn hình rộng, ô đang chọn luôn nhìn thấy trên điện thoại", async ({ page }) => {
  const shot = (name: string) => (process.env.VOCAB_SHOTS ? page.screenshot({ path: `${process.env.VOCAB_SHOTS}/${name}.png` }) : null);
  await login(page, ACCOUNTS.student);
  for (const [width, height] of [[1366, 600], [1024, 600], [768, 1024], [844, 390]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/student/vocab/so-do/nha-bep");
    await expect(page.getByTestId("map-detail")).toBeVisible();
    await shot(`l-${width}x${height}`);
    for (const y of [0, 200, 9999]) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      expect(await covered(page, "map-detail"), `${width}x${height} cuộn ${y}`).toEqual([]);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  }
  // Điện thoại nằm ngang: chọn từ hàng đầu thì nút của bước Điền lại không nằm dưới thanh điều hướng đáy
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("/student/vocab/so-do/nha-bep?on=1");
  await page.locator('[data-testid=map-node][data-word="fridge"]').evaluate((n: HTMLElement) => n.click());
  await expect(page.getByTestId("map-fill")).toHaveAttribute("data-word", "fridge");
  const hint = page.getByTestId("map-fill").getByRole("button", { name: "Gợi ý" });
  const onTop = () => hint.evaluate((b) => { const r = b.getBoundingClientRect(); return b.contains(document.elementFromPoint(r.left + r.width / 2, r.bottom - 2)); });
  await expect.poll(onTop).toBe(true);
  await shot("l-fill-844x390");
  for (const [width, height] of [[390, 844], [360, 640]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/student/vocab/so-do/nha-bep");
    // Gọi click() trong trang để Playwright không tự cuộn giúp
    for (const word of ["bake", "oven", "pour"]) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator(`[data-testid=map-node][data-word="${word}"]`).evaluate((n: HTMLElement) => n.click());
      await expect(page.getByTestId("map-detail")).toContainText(word);
      await expect.poll(() => covered(page, "map-detail", word), { message: `${width}x${height} ${word}` }).toEqual([]);
      await expect(page.locator(`[data-testid=map-node][data-word="${word}"]`)).toBeInViewport({ ratio: 0.95 });
    }
    await shot(`l-${width}x${height}`);
    await page.getByRole("button", { name: /Bước 2/ }).click();
    // Chuyển bước thì trang về đầu ở khung hình kế tiếp; chờ xong rồi mới bấm
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    await page.locator('[data-testid=map-node][data-word="bake"]').evaluate((n: HTMLElement) => n.click());
    await expect(page.getByTestId("map-fill")).toHaveAttribute("data-word", "bake");
    await expect.poll(() => covered(page, "map-fill", "bake"), { message: `${width}x${height} điền lại` }).toEqual([]);
    await shot(`l-fill-${width}x${height}`);
  }
});
