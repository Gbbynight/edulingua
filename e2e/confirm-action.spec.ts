import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

/**
 * v0.12 – Nút xác nhận thao tác quan trọng (ConfirmAction), thử trên "Lưu trữ" một bộ đề rỗng ở trang quản trị:
 * hủy không gửi gì; mạng chậm + bấm lặp chỉ gửi 1 yêu cầu và hiện "Đang xử lý…"; lỗi máy chủ thì báo lỗi, không đổi trạng thái.
 * Cuối bài khôi phục bộ đề về Bản nháp (CSDL E2E dùng chung).
 */
test("xác nhận: hủy, Esc, bấm lặp khi mạng chậm, lỗi máy chủ", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop-chromium", "luồng quản trị, chạy 1 lần");
  await login(page, ACCOUNTS.admin);
  await page.goto("/admin/hsg");
  const row = page.getByTestId("exam-row").filter({ hasText: "HSG7-01" });
  await expect(row.getByTestId("exam-status")).toHaveText("Bản nháp");
  const puts: string[] = [];
  page.on("request", (r) => { if (r.method() === "PUT" && r.url().includes("/api/v1/admin/exams/HSG7-01/status")) puts.push(r.url()); });

  // 1. Hủy: không gửi yêu cầu, con trỏ quay về nút ban đầu
  await row.getByTestId("exam-set-ARCHIVED").click();
  await expect(row.getByTestId("exam-set-ARCHIVED-group")).toBeVisible();
  await expect(row.getByRole("button", { name: "Hủy" })).toBeFocused();
  await row.getByRole("button", { name: "Hủy" }).click();
  await expect(row.getByTestId("exam-set-ARCHIVED-group")).toHaveCount(0);
  await expect(row.getByTestId("exam-set-ARCHIVED")).toBeFocused();
  // 2. Esc cũng hủy
  await row.getByTestId("exam-set-ARCHIVED").click();
  await page.keyboard.press("Escape");
  await expect(row.getByTestId("exam-set-ARCHIVED-group")).toHaveCount(0);
  expect(puts).toHaveLength(0);

  // 3. Lỗi máy chủ: báo lỗi, trạng thái giữ nguyên, nút dùng lại được
  await page.route("**/api/v1/admin/exams/HSG7-01/status", (r) => r.fulfill({ status: 500, contentType: "application/json", body: JSON.stringify({ error: { code: "INTERNAL", message: "Hệ thống gặp sự cố. Vui lòng thử lại sau." } }) }));
  await row.getByTestId("exam-set-ARCHIVED").click();
  await row.getByTestId("exam-set-ARCHIVED-confirm").click();
  await expect(row.getByRole("alert")).toContainText("thử lại");
  await expect(row.getByTestId("exam-status")).toHaveText("Bản nháp");
  await expect(row.getByTestId("exam-set-ARCHIVED")).toBeEnabled();
  await page.unroute("**/api/v1/admin/exams/HSG7-01/status");
  puts.length = 0;

  // 4. Mạng chậm + bấm lặp: chỉ 1 yêu cầu, hiện "Đang xử lý…", nút bị khóa
  await page.route("**/api/v1/admin/exams/HSG7-01/status", async (r) => { await new Promise((res) => setTimeout(res, 1500)); await r.continue(); });
  await row.getByTestId("exam-set-ARCHIVED").click();
  const confirm = row.getByTestId("exam-set-ARCHIVED-confirm");
  await confirm.click();
  await expect(confirm).toHaveText("Đang xử lý…");
  await expect(confirm).toBeDisabled();
  await confirm.click({ force: true }).catch(() => {});
  await confirm.dispatchEvent("click").catch(() => {});
  await expect(row.getByTestId("exam-status")).toHaveText("Lưu trữ");
  expect(puts).toHaveLength(1);
  await page.unroute("**/api/v1/admin/exams/HSG7-01/status");

  // Dọn: khôi phục về Bản nháp
  await row.getByTestId("exam-set-DRAFT").click();
  await expect(row.getByTestId("exam-status")).toHaveText("Bản nháp");
});
