import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { check } from "./overflow-helpers";

/** GĐ1 – Kiểm tra đầu vào: học sinh làm bài → hồ sơ năng lực → giáo viên xem hồ sơ lớp. */
test.describe.configure({ mode: "serial" });
let url = "";

test("học sinh làm bài kiểm tra đầu vào, bài dở giữ khi tải lại, bỏ qua phần nghe, xem hồ sơ năng lực", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student");
  await page.getByTestId("placement-card").getByRole("link", { name: /kiểm tra đầu vào|làm lại/ }).click();
  await expect(page).toHaveURL(/\/student\/placement$/);
  const cont = page.getByTestId("placement-continue");
  if (await cont.count()) await cont.click();
  else await page.getByTestId("placement-start").click();
  await expect(page).toHaveURL(/\/student\/placement\/[0-9a-f-]{36}$/);
  url = new URL(page.url()).pathname;

  // Đề trên trang không chứa lời thoại bài nghe hay lời giải
  const html = await page.content();
  expect(html).not.toContain("explanationVi");
  expect(html).not.toContain("correctIndex");

  // Trả lời câu đầu của phần Từ vựng và Ngữ pháp
  await page.getByTestId("section-VOCABULARY").getByRole("radio").first().check();
  await page.getByTestId("section-GRAMMAR").getByRole("radio").first().check();
  const firstText = page.getByTestId("section-WRITING").getByRole("textbox").first();
  await firstText.fill("I have lived here for two years");
  await page.getByTestId("skip-listening").check();
  await expect(page.getByTestId("section-LISTENING").getByTestId("listening-player")).toHaveCount(0);

  await page.reload();
  await expect(firstText).toHaveValue("I have lived here for two years");
  await expect(page.getByTestId("skip-listening")).toBeChecked();

  await page.getByTestId("placement-submit").click();
  await expect(page.getByTestId("placement-result-heading")).toBeVisible();
  await expect(page.getByTestId("skill-profile")).toBeVisible();
  await expect(page.getByTestId("skill-VOCABULARY")).toBeVisible();
  await expect(page.getByTestId("skill-LISTENING")).toHaveCount(0); // bỏ qua → không chấm
  await expect(page.getByText(/Không chấm: Nghe/)).toBeVisible();
  // Số câu đúng là số thật (≥ 0), không phải số dựng sẵn
  await expect(page.getByTestId("placement-correct")).toHaveText(/^\d+\/\d+$/);

  // Trang chủ học sinh hiện tóm tắt hồ sơ
  await page.goto("/student");
  await expect(page.getByTestId("placement-card").getByTestId("skill-progress")).toBeVisible();
});

test("học sinh khác không mở được bài của bạn", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto(url);
  await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
  expect((await page.request.get(`/api/v1/placement/${url.split("/").pop()}`)).status()).toBe(404);
});

test("giáo viên xem hồ sơ năng lực cả lớp", async ({ page }) => {
  await login(page, ACCOUNTS.teacher);
  await page.goto("/teacher");
  await page.locator('a[href^="/teacher/classes/"]').first().click();
  await page.getByTestId("skills-link").click();
  await expect(page.getByTestId("class-skill-table")).toContainText("Lê Minh Anh");
  await expect(page.getByTestId("class-skill-summary")).toBeVisible();
  // Học sinh lớp khác không có trong bảng
  await expect(page.getByTestId("class-skill-table")).not.toContainText("Bảo Khang");
});

test("trang kiểm tra đầu vào không tràn chữ ở màn 360px", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.setViewportSize({ width: 360, height: 760 });
  expect(await check(page, "/student/placement")).toEqual([]);
  expect(await check(page, url)).toEqual([]);
});
