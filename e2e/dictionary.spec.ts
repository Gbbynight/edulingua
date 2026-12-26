import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("từ điển: lọc CEFR/từ loại, gợi ý khi gõ, Việt–Anh không dấu, tải thêm", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/dictionary");
  await expect(page.getByTestId("dict-total")).toContainText("mục từ");
  await expect(page.getByTestId("dict-results").locator("li")).toHaveCount(20);
  await page.getByTestId("dict-more").click();
  await expect(page.getByTestId("dict-results").locator("li")).toHaveCount(40);

  await page.getByTestId("dict-filters").getByRole("button", { name: "B2", exact: true }).click();
  await page.getByTestId("dict-filters").getByRole("button", { name: "Động từ" }).click();
  await expect(page.getByTestId("dict-total")).toContainText("B2 • Động từ");
  await expect(page.getByTestId("dict-results").getByTestId("cefr").first()).toHaveText("B2");
  await page.getByRole("button", { name: "Bỏ lọc" }).click();

  await page.getByTestId("dict-input").pressSequentially("enviro", { delay: 30 });
  const sug = page.getByTestId("dict-suggest");
  await expect(sug).toBeVisible();
  await sug.getByRole("option").first().click();
  await expect(page.getByTestId("dict-input")).toHaveValue(/^enviro/);
  await expect(page.getByTestId("dict-results").locator("li").first()).toContainText("enviro");

  await page.getByTestId("dict-dir").click();
  await page.getByTestId("dict-input").fill("nha bep");
  await expect(page.getByTestId("dict-results")).toContainText("kitchen");
});

test("Chạm để Nói ở Từ điển & Sổ tay: chọn giọng, ghi âm, lịch sử, xóa – chưa cấu hình AI thì không có điểm", async ({ page }) => {
  await login(page, ACCOUNTS.student); // tránh ảnh hưởng thẻ ôn của HS lớp 6 ở kiểm thử flashcard
  await page.goto("/student/dictionary");
  await expect(page.getByTestId("ai-config")).toContainText("chưa cấu hình");
  await page.getByTestId("dict-input").fill("kitchen");
  const card = page.getByTestId("dict-results").locator("li").filter({ hasText: "nhà bếp" }).first();
  await card.getByRole("button", { name: "Lưu vào sổ tay" }).click();
  await card.getByTestId("practice-entry").click();
  const dlg = page.getByTestId("pron-practice");
  await expect(dlg.getByTestId("ra-target")).toHaveText("kitchen");
  await dlg.getByRole("button", { name: "Anh – Anh" }).click();
  await expect(dlg.getByRole("button", { name: "Anh – Anh" })).toHaveAttribute("aria-pressed", "true");
  await dlg.getByTestId("start-record").click();
  await page.waitForTimeout(1200);
  await dlg.getByTestId("stop-record").click();
  await expect(dlg.getByTestId("ai-status")).toContainText("chưa được cấu hình");
  await expect(dlg.getByTestId("ra-result")).toHaveCount(0);
  await expect(dlg.getByTestId("practice-history")).toContainText("Lịch sử luyện (1 lần)");
  await expect(dlg.getByTestId("practice-history")).toContainText("Anh–Anh");
  await expect(dlg.getByTestId("practice-history")).toContainText("Chưa có lần nào được chấm điểm");
  await dlg.getByRole("button", { name: "Xóa bản ghi này" }).click();
  await dlg.getByRole("button", { name: "Xóa", exact: true }).click(); // v0.12: xác nhận trước khi xóa
  await expect(dlg.getByTestId("practice-history")).toHaveCount(0);
  await page.getByRole("button", { name: "Đóng" }).click();

  await page.goto("/student/notebook");
  const row = page.getByTestId("notebook-list").locator("li").filter({ hasText: "kitchen" });
  await row.getByTestId("practice-entry").click();
  await expect(page.getByTestId("pron-practice").getByTestId("ra-target")).toHaveText("kitchen");
});

test("quản lý từ vựng: GV sửa & xuất Excel, Admin duyệt; HS không vào được", async ({ browser }) => {
  const t = await (await browser.newContext({ acceptDownloads: true })).newPage();
  await login(t, ACCOUNTS.teacher);
  await t.goto("/teacher/vocabulary");
  await expect(t.getByTestId("vocab-stats")).toContainText("Tổng mục từ");
  await t.getByTestId("vocab-q").fill("kitchen");
  const row = t.locator('tr[data-word="kitchen"]');
  await expect(row).toContainText("Chờ duyệt");
  await expect(row.getByRole("button", { name: /^Duyệt/ })).toHaveCount(0); // GV không có quyền duyệt
  await row.getByRole("button", { name: "kitchen" }).click();
  const ed = t.getByTestId("vocab-editor");
  await ed.getByLabel("Câu ví dụ", { exact: true }).fill("My mother is cooking in the kitchen.");
  await ed.getByLabel("Nghĩa câu ví dụ", { exact: true }).fill("Mẹ em đang nấu ăn trong bếp.");
  await ed.getByRole("button", { name: "Lưu" }).click();
  await expect(t.getByRole("status").filter({ hasText: "Đã lưu “kitchen”" })).toBeVisible();
  const [dl] = await Promise.all([t.waitForEvent("download"), t.getByTestId("vocab-export").click()]);
  expect(dl.suggestedFilename()).toMatch(/^Tu-vung-EduLingua-.*\.xlsx$/);

  const a = await (await browser.newContext()).newPage();
  await login(a, ACCOUNTS.admin);
  await a.goto("/admin/vocabulary");
  await a.getByTestId("vocab-q").fill("kitchen");
  await a.locator('tr[data-word="kitchen"]').getByRole("button", { name: "Duyệt kitchen" }).click();
  await expect(a.locator('tr[data-word="kitchen"]')).toContainText("Đã duyệt");
  await a.getByTestId("vocab-reviewed").selectOption("yes");
  await expect(a.getByTestId("vocab-count")).toContainText("1 mục");

  const s = await (await browser.newContext()).newPage();
  await login(s, ACCOUNTS.student);
  expect((await s.request.get("/api/v1/vocabulary")).status()).toBe(403);
  await s.goto("/teacher/vocabulary");
  await expect(s).toHaveURL(/forbidden/);
});

test("gõ từ khi trang chưa sẵn sàng (máy chậm, Safari): từ khóa không bị mất", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  // Giữ các tệp JS lại cho tới khi học sinh đã gõ xong – giống máy chậm tải mã lâu hơn lúc gõ.
  // (Chromium vốn giữ được chữ; lỗi mất từ khóa gặp trên WebKit/Safari – kiểm ở cross-browser.spec.ts trên CI.)
  let release!: () => void;
  const gate = new Promise<void>((r) => (release = r));
  // Chỉ giữ tệp .js: CSS chặn hiển thị, giữ cả CSS thì trang không bao giờ tới DOMContentLoaded.
  await page.route(/\/_next\/static\/chunks\/.*\.js(\?|$)/, async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto("/student/dictionary", { waitUntil: "domcontentloaded" });
  await page.getByTestId("dict-input").fill("kitchen");
  release();
  await expect(page.getByTestId("dict-results")).toContainText("nhà bếp");
  await expect(page.getByTestId("dict-input")).toHaveValue("kitchen");
});
