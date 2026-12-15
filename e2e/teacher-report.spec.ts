import { test, expect } from "@playwright/test";
import ExcelJS from "exceljs";
import { ACCOUNTS, login } from "./helpers";

test("GV giao đề HSG → HS làm bài → GV xem kết quả, tải Excel, xem bài làm", async ({ browser }) => {
  // GV giao đề HSG8-01 cho lớp 8A1
  const t = await (await browser.newContext({ acceptDownloads: true })).newPage();
  await login(t, ACCOUNTS.teacher);
  await t.getByTestId("teacher-classes").getByRole("link").first().click();
  await t.getByLabel("Tên bài tập").fill("Luyện đề HSG8-01");
  await t.getByLabel("Phân hệ").selectOption("HSG");
  await t.getByLabel("Học liệu").selectOption("HSG8-01");
  await t.getByRole("button", { name: "Giao bài" }).click();
  await expect(t.getByTestId("assignment-progress").first()).toContainText("Đã nộp 0/");
  // Sĩ số lớp có thể thay đổi do các kiểm thử khác (HS đăng ký bằng mã lớp) → đọc từ giao diện
  const total = Number((await t.getByTestId("assignment-progress").first().textContent())!.match(/0\/(\d+)/)![1]);

  // HS làm bài từ bài được giao
  const s = await (await browser.newContext()).newPage();
  await login(s, ACCOUNTS.student);
  await s.getByTestId("assignment-list").locator("li", { hasText: "Luyện đề HSG8-01" }).getByRole("link", { name: "Làm ngay" }).click();
  await expect(s).toHaveURL(/\/student\/hsg/);
  await s.goto("/student/hsg/HSG8-01");
  await s.getByRole("button", { name: /Bắt đầu làm bài|Tiếp tục bài đang làm/ }).click();
  await s.getByRole("radio", { name: "B. every Friday afternoon" }).click();
  await s.getByRole("radio", { name: "C. 200" }).click();
  await s.getByTestId("part-tabs").getByRole("button", { name: /^Viết/ }).click(); // phần Viết: viết lại câu → đoạn văn
  await s.getByRole("button", { name: "Phần tiếp theo" }).click();
  await s.getByTestId("essay-input").fill("Living in the countryside has many advantages. The air is fresh and people are friendly.");
  await expect(s.getByTestId("save-status")).toContainText("Đã tự động lưu");
  await s.getByRole("button", { name: "Nộp bài" }).first().click();
  await s.getByRole("button", { name: "Xác nhận nộp bài" }).click();
  await expect(s.getByTestId("score")).toContainText("2/42 điểm thô");
  await expect(s.getByTestId("pending-note")).toBeVisible();

  // GV xem kết quả
  await t.reload();
  await expect(t.getByTestId("assignment-progress").first()).toContainText(`Đã nộp 1/${total}`);
  await t.getByTestId("results-link").click();
  await expect(t.getByTestId("report-exam")).toContainText("HSG8-01");
  await expect(t.getByTestId("kpi-submitted")).toHaveText(`1/${total}`);
  await expect(t.getByTestId("kpi-completion")).toHaveText(`${Math.round((1 / total) * 100)}%`);
  const row = t.locator('tr[data-student="Lê Minh Anh"]');
  await expect(row).toContainText("2/42");
  await expect(row.getByTestId("needs-grading")).toBeVisible();
  await expect(t.getByTestId("hardest")).toBeVisible();

  // Tải Excel và đọc lại nội dung
  const [download] = await Promise.all([t.waitForEvent("download"), t.getByTestId("export-xlsx").click()]);
  expect(download.suggestedFilename()).toMatch(/^Ket-qua-.*HSG8-01\.xlsx$/);
  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile((await download.path())!);
  const sheet = wb.getWorksheet("Tổng hợp")!;
  let found = false;
  sheet.eachRow((r) => {
    const v = JSON.stringify(r.values);
    if (v.includes("Lê Minh Anh") && v.includes("2/42") && v.includes("Chờ chấm bài viết")) found = true;
  });
  expect(found).toBe(true);

  // Xem bài làm chi tiết
  await row.getByRole("link", { name: "Chấm bài" }).click();
  await expect(t.getByTestId("attempt-student")).toHaveText("Lê Minh Anh");
  await expect(t.getByText("Học sinh chọn:").first()).toBeVisible();

  // Chấm bài viết: điểm vượt thang bị từ chối, điểm hợp lệ cập nhật tổng
  await expect(t.getByTestId("essay-text")).toContainText("countryside");
  await t.getByLabel("Điểm bài viết").fill("6");
  await t.getByRole("button", { name: "Lưu điểm" }).click();
  await expect(t.getByTestId("essay-grade-form").getByRole("status")).not.toContainText("Đã lưu");
  await t.getByLabel("Điểm bài viết").fill("3,5");
  await t.getByLabel("Nhận xét").fill("Ý hay, cần thêm ví dụ.");
  await t.getByRole("button", { name: "Lưu điểm" }).click();
  await expect(t.getByTestId("attempt-score")).toContainText("5,5/42");
  await expect(t.getByTestId("teacher-essay")).toContainText("Đã chấm: 3,5/5");

  // Học sinh thấy điểm và nhận xét
  await s.reload();
  await expect(s.getByTestId("pending-note")).toHaveCount(0);
  await expect(s.getByTestId("essay-result")).toContainText("Ý hay, cần thêm ví dụ.");
});

test("GV khác và học sinh không truy cập được báo cáo lớp", async ({ page }) => {
  await login(page, ACCOUNTS.teacher);
  const { classes } = await (await page.request.get("/api/v1/teacher/classes")).json();
  const id = classes[0].id;
  await page.context().clearCookies();

  await login(page, ACCOUNTS.teacher2);
  await page.goto(`/teacher/classes/${id}/results`);
  await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
  expect((await page.request.get(`/api/v1/teacher/classes/${id}/report?exam=HSG8-01&format=xlsx`)).status()).toBe(404);
  await page.context().clearCookies();

  await login(page, ACCOUNTS.student);
  expect((await page.request.get(`/api/v1/teacher/classes/${id}/report?exam=HSG8-01`)).status()).toBe(403);
});
