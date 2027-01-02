import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { overflowing } from "./overflow-helpers";

const PAGES = {
  "/student/practice": [
    "/student/lessons", "/student/hsg", "/student/hsg?grade=10", "/student/grammar", "/student/vocab",
    "/student/vocab/so-do", "/student/listening", "/student/speaking", "/student/practice/sounds", "/student/placement",
  ],
  "/student/library": ["/student/stories", "/student/dictionary", "/student/notebook", "/student/downloads", "/student/discover-lang-son"],
};

for (const [path, hrefs] of Object.entries(PAGES)) test(`${path}: đủ lối vào đúng thứ tự, tranh không đè chữ, không tràn ở mọi cỡ màn hình`, async ({ page }) => {
  await login(page, ACCOUNTS.student);
  for (const w of [320, 390, 480, 640, 768, 1024, 1280, 1440, 1900]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto(path);
    expect(await overflowing(page, w), `@${w}`).toEqual([]);
    const cards = page.getByTestId("hub-item");
    expect(await cards.evaluateAll((els) => els.map((e) => e.getAttribute("href")))).toEqual(hrefs);
    const hero = page.getByTestId("hub-hero");
    const [img, title, intro] = await Promise.all([hero.locator("img").boundingBox(), hero.getByRole("heading").evaluate((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().toJSON(); }), hero.locator("p").boundingBox()]);
    expect(title.x + title.width, `tranh đè tiêu đề @${w}`).toBeLessThanOrEqual(img!.x + 8);
    expect(intro!.x + intro!.width <= img!.x + 8 || intro!.y >= img!.y + img!.height - 4, `tranh đè lời dẫn @${w}`).toBe(true);
    // Tên lớp rất dài: chữ phải nằm trọn trong thẻ và không chạm nút mũi tên
    await cards.first().locator("span > span:nth-child(2)").first().evaluate((e) => { e.setAttribute("data-old", e.textContent ?? ""); e.textContent = "Lớp 8A1 – Đội tuyển học sinh giỏi tiếng Anh cấp huyện năm học 2026–2027, 8A2 – Câu lạc bộ, LopTenRatDaiKhongCoDauCachNaoCaDeThuXuongDong"; });
    const clipped = await cards.evaluateAll((els) => els.flatMap((card) => {
      const c = card.getBoundingClientRect(), pics = [...card.querySelectorAll("img")].map((i) => i.getBoundingClientRect()).filter((i) => i.width), arrow = card.querySelector("svg.lucide-chevron-right")!.parentElement!.getBoundingClientRect();
      return [...card.querySelectorAll("span")].filter((t) => !t.children.length && t.textContent).filter((t) => { const r = document.createRange(); r.selectNodeContents(t); const b = r.getBoundingClientRect(); return b.left < c.left || b.top < c.top || b.bottom > c.bottom || b.right > c.right || [arrow, ...pics].some((o) => b.right > o.left && b.left < o.right && b.bottom > o.top && b.top < o.bottom) || pics.some((o) => o.top < c.top || o.bottom > c.bottom || o.left < c.left); }).map((t) => t.textContent);
    }));
    expect(clipped, `chữ tràn khỏi thẻ hoặc chạm hình, mũi tên @${w}`).toEqual([]);
    await cards.first().locator("[data-old]").evaluate((e) => { e.textContent = e.getAttribute("data-old"); });
    if (process.env.LISTEN_SHOTS) await page.screenshot({ path: `${process.env.LISTEN_SHOTS}/${path.split("/").pop()}-${w}.png`, fullPage: true });
  }
});
