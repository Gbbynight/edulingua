import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { overflowing } from "./overflow-helpers";

const HREFS = [
  "/student/lessons", "/student/hsg", "/student/hsg?grade=10", "/student/grammar", "/student/vocab",
  "/student/vocab/so-do", "/student/listening", "/student/speaking", "/student/practice/sounds", "/student/placement",
];

test("Luyện: đủ mười lối vào đúng thứ tự, tranh không đè chữ, không tràn ở mọi cỡ màn hình", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  for (const w of [320, 390, 480, 640, 768, 1024, 1280, 1440, 1900]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto("/student/practice");
    expect(await overflowing(page, w), `@${w}`).toEqual([]);
    const cards = page.getByTestId("hub-item");
    expect(await cards.evaluateAll((els) => els.map((e) => e.getAttribute("href")))).toEqual(HREFS);
    const hero = page.getByTestId("practice-hero");
    const [img, title, intro] = await Promise.all([hero.locator("img").boundingBox(), hero.getByRole("heading").evaluate((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().toJSON(); }), hero.locator("p").boundingBox()]);
    expect(title.x + title.width, `tranh đè tiêu đề @${w}`).toBeLessThanOrEqual(img!.x + 8);
    expect(intro!.x + intro!.width <= img!.x + 8 || intro!.y >= img!.y + img!.height - 4, `tranh đè lời dẫn @${w}`).toBe(true);
    if (process.env.LISTEN_SHOTS) await page.screenshot({ path: `${process.env.LISTEN_SHOTS}/practice-${w}.png`, fullPage: true });
  }
});
