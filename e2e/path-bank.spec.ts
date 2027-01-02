import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";

/** v0.10.1 – ngân hàng câu đầu vào (giáo viên duyệt) và lộ trình cá nhân hóa trên trang chủ học sinh. */

test("giáo viên duyệt câu AI soạn nháp → bảng phủ kỹ năng cập nhật, nhật ký ghi lại", async ({ page }) => {
  const code = "7-GR-1a";
  await q(`update placement_bank_items set status = 'IN_REVIEW', reviewed_by = null, reviewed_at = null where code = $1`, [code]);
  await login(page, ACCOUNTS.teacher);
  await page.getByRole("link", { name: "Đề đầu vào" }).first().click();
  await expect(page).toHaveURL(/\/teacher\/placement-bank/);
  const cov = page.getByTestId("bank-coverage");
  await expect(cov).toBeVisible();
  const row7 = cov.getByRole("row", { name: /Lớp 7/ });
  await expect(row7.getByRole("cell").nth(1)).toHaveText("Có sẵn"); // chưa duyệt câu Ngữ pháp nào
  await page.getByRole("link", { name: /^Lớp 7/ }).click();
  const card = page.getByTestId(`bank-${code}`);
  await expect(card.getByTestId("bank-status")).toHaveText(/Chờ duyệt/);
  await card.getByTestId("bank-approve").click();
  await expect(page.getByTestId("bank-flash")).toHaveText("Đã duyệt – câu sẽ dùng trong bài kiểm tra mới.");
  await expect(page.getByTestId("bank-coverage").getByRole("row", { name: /Lớp 7/ }).getByRole("cell").nth(1)).toHaveText("1");
  const [row] = await q<{ status: string; reviewed: boolean }>(`select status, reviewed_by is not null reviewed from placement_bank_items where code = $1`, [code]);
  expect(row).toEqual({ status: "PUBLISHED", reviewed: true });
  const logs = await q(`select 1 from audit_logs where action = 'placement_bank.published' and subject = $1`, [code]);
  expect(logs.length).toBeGreaterThan(0);
  // Trả lại trạng thái ban đầu để lần chạy sau giống lần đầu
  await q(`update placement_bank_items set status = 'IN_REVIEW', reviewed_by = null, reviewed_at = null where code = $1`, [code]);
});

test("học sinh không mở được trang/ API duyệt đề", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/teacher/placement-bank");
  expect(page.url()).not.toContain("/teacher/placement-bank");
  const [item] = await q<{ id: string }>(`select id from placement_bank_items limit 1`);
  const api = await page.request.patch(`/api/v1/placement-bank/items/${item.id}`, { data: { status: "PUBLISHED" }, headers: { origin: new URL(page.url()).origin } });
  expect(api.status()).toBe(403);
});

test("trang chủ học sinh: nhiệm vụ hôm nay, tiến độ kỹ năng và lý do đề xuất lấy từ dữ liệu thật", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student");
  const missions = page.getByTestId("mission");
  await expect(missions.first()).toBeVisible();
  expect(await missions.count()).toBeLessThanOrEqual(3);
  const recs = page.getByTestId("recommendation");
  await expect(recs.first()).toBeVisible();
  // Mỗi đề xuất có phần giải thích "Vì sao…"
  const first = recs.first();
  await first.getByText("Vì sao em nên làm bài này?").click();
  await expect(first.locator("details[open]")).toBeVisible();
  // Đề xuất trỏ tới trang có thật (không có nút chết)
  const href = await first.getByRole("link").first().getAttribute("href");
  expect(href).toMatch(/^\/student\//);
  const res = await page.request.get(href!);
  expect(res.status()).toBeLessThan(400);
  // Có hồ sơ năng lực → thanh tiến độ từng kỹ năng; chưa có → lời mời làm bài kiểm tra đầu vào (không vẽ số liệu giả)
  const card = page.getByTestId("placement-card");
  await expect(card).toBeVisible();
  if ((await card.getByTestId("skill-progress").count()) === 0) await expect(card.getByRole("link", { name: "Làm bài kiểm tra đầu vào" })).toBeVisible();
});

test("chưa có dữ liệu: nhiệm vụ đầu tiên là kiểm tra đầu vào, không có thanh tiến độ giả", async ({ page }) => {
  await q(`delete from placement_attempts pa using users u where u.id = pa.user_id and u.email = $1`, [ACCOUNTS.student2]);
  await login(page, ACCOUNTS.student2);
  await page.goto("/student");
  await expect(page.getByTestId("mission").first()).toHaveAttribute("href", "/student/placement");
  await expect(page.getByTestId("placement-card").getByTestId("skill-progress")).toHaveCount(0);
});
