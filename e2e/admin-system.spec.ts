import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";

/** v0.8.9 – Quản trị: kiểm tra cấu hình (không lộ khóa), số liệu học liệu, bật/tắt bản dịch tham khảo. */
test("trang kiểm tra cấu hình: trạng thái từng dịch vụ, cách khắc phục, kiểm tra kết nối lưu trữ, số liệu", async ({ page }) => {
  await login(page, ACCOUNTS.admin);
  await page.goto("/admin/system");
  await expect(page.getByTestId("check-storage")).toHaveAttribute("data-ok", "true");
  await expect(page.getByTestId("check-speech")).toHaveAttribute("data-ok", "false");
  await expect(page.getByTestId("check-speech")).toContainText("AI_SPEECH_REGION");
  await expect(page.getByTestId("check-translator")).toHaveAttribute("data-ok", "false");
  await expect(page.getByTestId("check-schema")).toHaveAttribute("data-ok", "true");
  await page.getByTestId("live-storage").click();
  await expect(page.getByTestId("live-result-storage")).toHaveText("Ghi – đọc – xóa tệp thử thành công.");
  // v0.11.0: 5 truyện mẫu + 5 bài Khám phá Xứ Lạng (199 câu)
  await expect(page.getByTestId("count-stories")).toContainText("10");
  await expect(page.getByTestId("count-audio")).toContainText("/10");
  await expect(page.getByTestId("count-approved")).toContainText("/199");
  const html = await page.content();
  expect(html).not.toMatch(/edulingua_dev|edulingua_ci|RECORDING_ENCRYPTION_KEY|SESSION_SECRET/);
});

test("bật bản dịch tham khảo → học sinh thấy bản nháp kèm nhãn; tắt → ẩn", async ({ page, browser }) => {
  await q(`delete from app_settings where key = 'translations.showDrafts'`);
  await login(page, ACCOUNTS.admin);
  await page.goto("/admin/system");
  await expect(page.getByTestId("toggle-draft-translations")).not.toBeChecked();
  await page.getByTestId("toggle-draft-translations").check();
  await expect(page.getByTestId("toggle-draft-translations")).toBeChecked();
  await expect(page.getByTestId("toggle-draft-translations")).toBeEnabled(); // the box flips at once and stays disabled until the server has saved
  const ctx = await browser.newContext();
  const st = await ctx.newPage();
  await login(st, ACCOUNTS.student);
  await st.goto("/student/stories/the-windmill-dream");
  await st.locator('[data-sentence="0"]').getByTestId("translate-sentence").click();
  await expect(st.locator('[data-sentence="0"]').getByTestId("translation")).toContainText("bản dịch tham khảo");
  await page.getByTestId("toggle-draft-translations").uncheck();
  await expect(page.getByTestId("toggle-draft-translations")).not.toBeChecked();
  await expect(page.getByTestId("toggle-draft-translations")).toBeEnabled();
  await st.reload();
  await expect(st.getByTestId("translate-sentence")).toHaveCount(0);
  await ctx.close();
  expect((await q<{ n: number }>(`select count(*)::int n from audit_logs where action = 'settings.update'`))[0].n).toBeGreaterThanOrEqual(2);
});

test("giáo viên không vào được trang cấu hình", async ({ page }) => {
  await login(page, ACCOUNTS.teacher);
  const res = await page.goto("/admin/system");
  expect(page.url()).not.toMatch(/\/admin\/system$/);
  expect(res?.status()).toBeLessThan(500);
});
