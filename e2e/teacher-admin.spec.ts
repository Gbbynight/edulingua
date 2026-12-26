import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("giáo viên tạo lớp → học sinh tham gia bằng mã → giáo viên giao bài → học sinh thấy bài", async ({ browser }) => {
  const t = await (await browser.newContext()).newPage();
  await login(t, ACCOUNTS.teacher2);
  await t.getByLabel("Tên lớp").fill("7C – Lớp E2E");
  await t.getByLabel("Khối").selectOption("7");
  await t.getByRole("button", { name: "Tạo lớp" }).click();
  await expect(t.getByRole("status")).toContainText("mã tham gia");
  const code = (await t.getByRole("status").textContent())!.match(/[A-Z2-9]{8}$/)![0];

  const s = await (await browser.newContext()).newPage();
  await login(s, ACCOUNTS.student2);
  await expect(s.getByTestId("no-assignments")).toBeVisible();
  await s.getByLabel(/Nhập mã lớp/).fill(code);
  await s.getByRole("button", { name: "Tham gia lớp" }).click();
  await expect(s.getByRole("status").filter({ hasText: "Đã tham gia lớp" })).toBeVisible();

  await t.getByTestId("teacher-classes").getByRole("link", { name: /7C – Lớp E2E/ }).click();
  await expect(t.getByTestId("members-table")).toContainText("Phạm Bảo Khang");
  await t.getByLabel("Tên bài tập").fill("Đọc truyện The Clever Crow");
  await t.getByLabel("Phân hệ").selectOption("STORIES");
  await t.getByRole("button", { name: "Giao bài" }).click();
  await expect(t.getByTestId("class-assignments")).toContainText("Đọc truyện The Clever Crow");

  await s.reload();
  await expect(s.getByTestId("assignment-list")).toContainText("Đọc truyện The Clever Crow");
  await s.getByTestId("assignment-list").getByRole("link", { name: "Làm ngay" }).click();
  await expect(s).toHaveURL(/\/student\/stories/);
});

test("quản trị viên cấp tài khoản giáo viên, khóa / mở khóa, xem nhật ký", async ({ page, browser }) => {
  await login(page, ACCOUNTS.admin);
  await expect(page.getByTestId("rbac-matrix")).toBeVisible();
  await page.goto("/admin/users");
  const email = `gv.moi.${Date.now()}@edulingua.local`;
  await page.getByLabel("Họ tên").fill("Vũ Thị Mới");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Mật khẩu tạm").fill("tamThoi2026");
  await page.getByRole("button", { name: "Tạo tài khoản" }).click();
  await expect(page.getByRole("status")).toContainText(email);
  const row = page.locator(`tr[data-email="${email}"]`);
  await expect(row).toBeVisible();

  const t = await (await browser.newContext()).newPage();
  await login(t, email, "tamThoi2026");
  await expect(t).toHaveURL(/\/teacher$/);

  await row.getByRole("button", { name: "Khóa" }).click();
  await row.getByRole("button", { name: "Khóa tài khoản" }).click(); // v0.12: xác nhận trước khi khóa
  await expect(row).toContainText("Đã khóa");
  await t.goto("/teacher");
  await expect(t).toHaveURL(/\/login/);

  await page.goto("/admin/audit");
  await expect(page.getByTestId("audit-table")).toContainText("Đổi vai trò/trạng thái");
});
