import { test, expect, type Page } from "@playwright/test";
import { login } from "./helpers";
import { ensureStudent, ensureMistakes } from "./review-helpers";
import { overflowing } from "./overflow-helpers";

/**
 * v0.13 – Smart Review trên điện thoại: 320, 360, 375, 390, 414px và phóng to 200% (máy tính 1280px → 640px CSS).
 * Không tràn ngang; thanh điều hướng cố định ở dưới KHÔNG che nút Bắt đầu ôn tập, nút Tiếp tục, phần giải thích và cuối trang.
 */
const SR = "hs.smartreview@edulingua.local";

/** Cuộn phần tử vào tầm nhìn như trình duyệt làm khi chọn bằng bàn phím, rồi kiểm tra thanh điều hướng dưới không đè lên. */
async function notUnderNav(page: Page, testId: string) {
  return page.evaluate((id) => {
    const el = document.querySelector<HTMLElement>(`[data-testid="${id}"]`);
    if (!el) return `không thấy ${id}`;
    el.scrollIntoView({ block: "nearest" });
    const nav = document.querySelector<HTMLElement>('nav[aria-label="Điều hướng di động"]');
    if (!nav || getComputedStyle(nav).display === "none") return null;
    const top = nav.getBoundingClientRect().top;
    const b = el.getBoundingClientRect();
    return b.bottom <= top + 0.5 ? null : `${id} bị thanh điều hướng che (đáy ${Math.round(b.bottom)}px > ${Math.round(top)}px)`;
  }, testId);
}
/** Cuối trang: nội dung cuối cùng phải nằm trên thanh điều hướng khi cuộn hết. */
async function pageEndClear(page: Page) {
  return page.evaluate(() => {
    window.scrollTo(0, document.documentElement.scrollHeight);
    const nav = document.querySelector<HTMLElement>('nav[aria-label="Điều hướng di động"]');
    const main = document.querySelector<HTMLElement>("main");
    if (!nav || !main || getComputedStyle(nav).display === "none") return null;
    const last = main.lastElementChild as HTMLElement | null;
    const bottom = (last ?? main).getBoundingClientRect().bottom;
    return bottom <= nav.getBoundingClientRect().top + 0.5 ? null : `cuối trang bị che (${Math.round(bottom)}px > ${Math.round(nav.getBoundingClientRect().top)}px)`;
  });
}

async function checkWidth(page: Page, w: number, h: number, label: string) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto("/student");
  await expect(page.getByTestId("review-today")).toBeVisible();
  expect(await overflowing(page, w), `${label} Hôm nay`).toEqual([]);
  if (await page.getByTestId("review-start").count()) expect(await notUnderNav(page, "review-start"), label).toBeNull();
  await page.goto("/student/review?tab=all");
  await expect(page.getByTestId("review-list")).toBeVisible();
  expect(await overflowing(page, w), `${label} Smart Review`).toEqual([]);
  expect(await notUnderNav(page, "review-start-5"), label).toBeNull();
  expect(await pageEndClear(page), `${label} cuối trang Smart Review`).toBeNull();
  await page.goto("/student/review/session?n=5");
  await expect(page.getByTestId("review-session")).toBeVisible();
  const opts = page.getByTestId("review-option");
  if (await opts.count()) await opts.first().click();
  else await page.getByTestId("review-input").fill("abc");
  expect(await notUnderNav(page, "review-check"), label).toBeNull();
  await page.getByTestId("review-check").click();
  await expect(page.getByTestId("review-feedback")).toBeVisible();
  expect(await overflowing(page, w), `${label} phản hồi`).toEqual([]);
  // Câu ôn chọn ngẫu nhiên → luôn thử thêm phương án 4 chữ dài nhất trong ngân hàng, in đậm như khi là đáp án đúng
  if (await opts.count()) {
    await opts.first().evaluate((el) => {
      el.style.fontWeight = "700";
      el.textContent = "B. every Friday afternoon";
    });
    expect(await overflowing(page, w), `${label} phương án dài in đậm`).toEqual([]);
  }
  expect(await notUnderNav(page, "review-next-time"), label).toBeNull();
  expect(await notUnderNav(page, "review-next"), label).toBeNull();
  expect(await pageEndClear(page), `${label} cuối trang phiên ôn`).toBeNull();
}

test.beforeEach(async ({ page }) => {
  await ensureStudent({ email: SR, name: "Đỗ Ôn Tập" }, true);
  await login(page, SR);
  await ensureMistakes(page, SR);
});

for (const w of [320, 360, 375, 390, 414]) {
  test(`Smart Review ${w}px: không tràn, thanh điều hướng không che nút và giải thích`, async ({ page }) => {
    test.setTimeout(90_000);
    await checkWidth(page, w, 740, `${w}px`);
  });
}

test("Smart Review phóng to 200% (1280×800 → 640×400 CSS px)", async ({ page }) => {
  test.setTimeout(90_000);
  await checkWidth(page, 640, 400, "200%");
});

test("Smart Review điện thoại: bảng kiến thức hiện dạng thẻ, không bảng rộng", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/student/review");
  if (await page.getByTestId("weakness").count()) {
    await expect(page.getByTestId("weak-cards")).toBeVisible();
    await expect(page.getByTestId("weak-table")).toBeHidden();
  }
});
