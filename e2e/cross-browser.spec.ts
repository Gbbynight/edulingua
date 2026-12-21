import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { progressOf, resetProgress } from "./db";

/**
 * Kiểm thử khói đa trình duyệt (v0.10.1): chạy ở Chromium (mặc định) và – trên CI – Firefox, WebKit (Safari).
 * Chỉ dùng các luồng không cần micro thật.
 */
test("luồng học sinh chính chạy được: trang chủ lộ trình, đọc truyện ghi tiến độ đúng cách chia câu, từ điển, bài học, đăng xuất xóa bài làm dở", async ({ page }) => {
  const slug = "green-eco-market"; // truyện có đổi cách chia câu (18/12) → máy chủ kiểm phiên bản
  await resetProgress(ACCOUNTS.student, slug);
  await login(page, ACCOUNTS.student);

  await page.goto("/student");
  await expect(page.getByTestId("mission").first()).toBeVisible();
  // Có hồ sơ năng lực → thanh tiến độ từng kỹ năng; chưa có → lời mời làm bài kiểm tra đầu vào (không vẽ số liệu giả)
  const card = page.getByTestId("placement-card");
  await expect(card).toBeVisible();
  if ((await card.getByTestId("skill-progress").count()) === 0) await expect(card.getByRole("link", { name: "Làm bài kiểm tra đầu vào" })).toBeVisible();

  const sent = page.waitForResponse((r) => r.url().endsWith(`/api/v1/stories/${slug}/progress`) && Boolean(r.request().postData()?.includes('"sentences"')));
  await page.goto(`/student/stories/${slug}`);
  await expect(page.getByTestId("read-progress")).toContainText("Đã xem");
  // Câu chỉ tính "đã xem" khi nằm trọn trên màn hình ≥ 2,5 giây – trên điện thoại câu đầu có thể ở dưới ảnh minh họa
  await page.locator('[data-sentence="0"]').scrollIntoViewIfNeeded();
  const res = await sent;
  expect(res.status()).toBe(200);
  expect(JSON.parse(res.request().postData()!)).toMatchObject({ split: 2 });
  await expect.poll(async () => (await progressOf(ACCOUNTS.student, slug))?.sentences_read.length ?? 0).toBeGreaterThan(0);

  await page.goto("/student/dictionary");
  await page.getByTestId("dict-input").fill("kitchen");
  await page.getByRole("button", { name: "Tra từ" }).click();
  await expect(page.getByTestId("dict-results")).toContainText("nhà bếp");

  await page.goto("/student/lessons");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("/student/placement");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  // Bài làm dở để lại trên máy dùng chung → đăng xuất phải xóa
  await page.evaluate(() => {
    localStorage.setItem("edulingua:lesson:someone:L:1", "{}");
    localStorage.setItem("edulingua:placement:someone:P", "{}");
  });
  await page.goto("/student");
  await page.locator('[aria-haspopup="menu"]').first().click();
  await page.getByRole("menuitem", { name: "Đăng xuất" }).or(page.getByRole("button", { name: "Đăng xuất" })).first().click();
  await expect(page).toHaveURL(/\/login/);
  const left = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("edulingua:lesson:") || k.startsWith("edulingua:placement:")));
  expect(left).toEqual([]);
});

test("Khám phá Xứ Lạng hiển thị và dùng được: sơ đồ, hộ chiếu, chặng, bài mẫu hướng dẫn viên", async ({ page }) => {
  const { q } = await import("./db");
  await q(`update stories set status = 'PUBLISHED', rights_confirmed = true where slug = 'ls-a-postcard-from-bac-son'`);
  try {
    await login(page, ACCOUNTS.student);
    await page.goto("/student/stories");
    await page.getByTestId("discover-entry").click();
    await expect(page.getByTestId("discover-map")).toBeVisible();
    await expect(page.getByTestId("passport")).toBeVisible();
    await page.getByTestId("map-point").filter({ hasText: "Bắc Sơn" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "A Postcard from Bac Son" })).toBeVisible();
    await page.getByTestId("show-model").click();
    await expect(page.getByTestId("model-talk")).toContainText("Na Lay");
  } finally {
    await q(`update stories set status = 'IN_REVIEW' where slug = 'ls-a-postcard-from-bac-son'`);
  }
});
