import { expect, test, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

/**
 * v0.9.0 – Giáo viên soạn bài học → xuất bản → giao bài → học sinh làm → giáo viên chấm tự luận.
 * Chạy tuần tự trên cùng CSDL kiểm thử.
 */
test.describe.configure({ mode: "serial" });

let lessonUrl = "";

async function logout(page: Page) {
  await page.context().clearCookies();
}

test("giáo viên soạn bài với 6 loại câu, xem trước rồi xuất bản", async ({ page }) => {
  await login(page, ACCOUNTS.teacher);
  await page.goto("/teacher/lessons");
  await page.getByTestId("new-lesson-title").fill("E2E – Unit 2 My friends");
  await page.getByTestId("new-lesson-submit").click();
  await expect(page).toHaveURL(/\/teacher\/lessons\/[0-9a-f-]{36}$/);
  lessonUrl = new URL(page.url()).pathname;
  await expect(page.getByTestId("lesson-publish")).toBeDisabled(); // chưa có câu nào

  // 1. Trắc nghiệm
  await page.getByTestId("add-MCQ").click();
  const q1 = page.getByTestId("edit-item-0");
  await q1.getByRole("textbox", { name: "Câu hỏi" }).fill("She ___ my best friend.");
  await q1.getByLabel("Phương án 1", { exact: true }).fill("are");
  await q1.getByLabel("Phương án 2", { exact: true }).fill("is");
  await q1.getByLabel("Phương án 2 là đáp án đúng").check();
  await q1.getByLabel(/Lời giải/).fill("Chủ ngữ số ít dùng is.");
  // 2. Điền từ
  await page.getByTestId("add-GAP").click();
  const q2 = page.getByTestId("edit-item-1");
  await q2.getByLabel("Câu cần điền").fill("We have been friends ___ 2022.");
  await q2.getByLabel("Đáp án được chấp nhận").fill("since");
  // 3. Nối từ
  await page.getByTestId("add-MATCH").click();
  const q3 = page.getByTestId("edit-item-2");
  await q3.getByLabel("Vế trái 1").fill("kind");
  await q3.getByLabel("Vế phải 1").fill("tốt bụng");
  await q3.getByLabel("Vế trái 2").fill("funny");
  await q3.getByLabel("Vế phải 2").fill("hài hước");
  // 4. Sắp xếp câu
  await page.getByTestId("add-ORDER").click();
  await page.getByTestId("edit-item-3").getByLabel("Câu đúng").fill("My friend / is / very kind");
  // 5. Đọc hiểu
  await page.getByTestId("add-READING").click();
  const q5 = page.getByTestId("edit-item-4");
  await q5.getByLabel("Đoạn văn").fill("Mai has a friend named Lan. Lan is tall and funny.");
  await q5.getByRole("textbox", { name: "Câu hỏi" }).fill("Who is Mai's friend?");
  await q5.getByLabel("Phương án 1", { exact: true }).fill("Lan");
  await q5.getByLabel("Phương án 2", { exact: true }).fill("Hoa");
  // 6. Tự luận
  await page.getByTestId("add-ESSAY").click();
  const q6 = page.getByTestId("edit-item-5");
  await q6.getByLabel("Đề bài").fill("Describe your best friend.");
  await q6.getByLabel("Số từ tối thiểu").fill("5");

  await page.getByTestId("lesson-save").click();
  await expect(page.getByRole("status").filter({ hasText: "Đã lưu bài học." })).toBeVisible();

  // Xem trước như học sinh: thấy câu hỏi, không có nút nộp, không lộ lời giải
  await page.getByTestId("lesson-preview-toggle").click();
  await expect(page.getByText("She ___ my best friend.")).toBeVisible();
  await expect(page.getByTestId("lesson-submit")).toHaveCount(0);
  await expect(page.getByText("Chủ ngữ số ít dùng is.")).toHaveCount(0);
  await page.getByTestId("lesson-preview-toggle").click();

  await page.getByTestId("lesson-publish").click();
  await expect(page.getByTestId("lesson-status")).toHaveText("Đã xuất bản");
});

test("giáo viên giao bài học cho lớp", async ({ page }) => {
  await login(page, ACCOUNTS.teacher);
  await page.goto("/teacher");
  await page.locator('a[href^="/teacher/classes/"]').first().click();
  await page.getByLabel("Tên bài tập").fill("Làm bài Unit 2");
  await page.getByLabel("Phân hệ").selectOption("LESSONS");
  // Hạn gần nhất (2 giờ nữa) để bài nằm đầu danh sách "sắp đến hạn" của học sinh
  const due = new Date(Date.now() + 2 * 3600_000);
  await page.locator("#as-due").fill(new Date(due.getTime() - due.getTimezoneOffset() * 60000).toISOString().slice(0, 16));
  await expect(page.getByLabel("Học liệu")).toContainText("E2E – Unit 2 My friends");
  await page.getByLabel("Học liệu").selectOption(lessonUrl.split("/").pop()!);
  await page.getByRole("button", { name: /Giao bài/ }).click();
  await expect(page.getByText("Đã giao bài cho lớp.")).toBeVisible();
});

test("học sinh làm bài: đáp án không có trong trang, chấm đúng, tự luận chờ chấm", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student");
  // Bài được giao dẫn thẳng tới bài học
  await page.getByTestId("assignment-list").locator(`a[href="${lessonUrl.replace("/teacher/", "/student/")}"]`).first().click();
  await expect(page).toHaveURL(lessonUrl.replace("/teacher/", "/student/"));
  const html = await page.content();
  expect(html).not.toContain("Chủ ngữ số ít dùng is.");
  expect(html).not.toContain("since");

  await page.getByTestId("item-q1").getByLabel("is", { exact: true }).check();
  await page.getByTestId("item-q2").getByRole("textbox").fill("Since");
  await page.getByTestId("item-q3").getByLabel("Nối với “kind”").selectOption("tốt bụng");
  await page.getByTestId("item-q3").getByLabel("Nối với “funny”").selectOption("hài hước");
  const order = page.getByTestId("item-q4");
  for (const w of ["My friend", "is", "very kind"]) await order.getByRole("button", { name: w, exact: true }).click();
  await page.getByTestId("item-q6").getByLabel("Lan", { exact: true }).check(); // câu hỏi đọc hiểu (mã q6)
  await page.getByLabel("Bài viết của em").fill("My best friend is Lan and she is very kind.");

  // Bài làm dở được giữ khi tải lại trang
  await page.reload();
  await expect(page.getByTestId("item-q2").getByRole("textbox")).toHaveValue("Since");

  await page.getByTestId("lesson-submit").click();
  await expect(page.getByTestId("lesson-result")).toBeVisible();
  // 1 + 1 + 2 + 1 + 1 = 6 điểm tự động; tự luận tối đa 5 điểm chờ chấm
  await expect(page.getByTestId("lesson-score")).toHaveText("6/11");
  await expect(page.getByText(/Phần tự luận đang chờ thầy cô chấm/)).toBeVisible();
  await expect(page.getByText("Chủ ngữ số ít dùng is.")).toBeVisible(); // lời giải hiện SAU khi nộp
});

test("học sinh lớp khác không mở được bài học", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto(lessonUrl.replace("/teacher/", "/student/"));
  await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
  await expect(page.getByTestId("lesson-heading")).toHaveCount(0);
  const api = await page.request.get(`/api/v1/lessons/${lessonUrl.split("/").pop()}/attempts`);
  expect(api.status()).toBe(404);
});

test("giáo viên khác không mở được trình soạn; giáo viên chấm tự luận, học sinh thấy điểm", async ({ page }) => {
  await login(page, ACCOUNTS.teacher2);
  await page.goto(lessonUrl);
  await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
  expect((await page.request.get(`/api/v1/teacher/lessons/${lessonUrl.split("/").pop()}`)).status()).toBe(404);
  await logout(page);

  await login(page, ACCOUNTS.teacher);
  await page.goto(lessonUrl);
  await page.locator('[data-testid^="attempt-open-"]').first().click();
  await page.getByTestId("essay-points").fill("4");
  await page.getByTestId("attempt-comment").fill("Bài viết rõ ràng.");
  await page.getByTestId("attempt-save").click();
  await expect(page.getByRole("status").filter({ hasText: "Đã lưu." })).toBeVisible();
  await logout(page);

  await login(page, ACCOUNTS.student);
  await page.goto("/student/lessons");
  await expect(page.getByTestId("student-lessons")).toContainText("Tốt nhất 91%"); // (6 + 4) / 11
  await page.goto(lessonUrl.replace("/teacher/", "/student/"));
  await page.getByText(/Các lần em đã làm/).click();
  await expect(page.getByText("10/11")).toBeVisible();
});
