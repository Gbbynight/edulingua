import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("làm đề HSG: đồng hồ, tự lưu, tải lại không mất bài, nộp, kết quả & kho câu sai", async ({ page }) => {
  await login(page, ACCOUNTS.student2); // lớp 6
  await page.goto("/student/hsg");
  await page.getByTestId("exam-HSG6-01").click();
  await expect(page).toHaveURL(/\/student\/hsg\/HSG6-01$/);
  await page.getByRole("button", { name: "Bắt đầu làm bài" }).click();
  await expect(page).toHaveURL(/\/exam\//);
  await expect(page.getByTestId("exam-timer")).toContainText(/4[45]:\d\d/);

  // Câu 1: chọn đáp án đúng (meat = C)
  await expect(page.getByTestId("question-prompt")).toContainText("phát âm khác");
  await page.getByRole("radio", { name: "C. meat" }).click();
  await expect(page.getByTestId("save-status")).toContainText("Đã tự động lưu");

  // Tải lại trang: đáp án vẫn còn (đã lưu ở server)
  await page.reload();
  await expect(page.getByRole("radio", { name: "C. meat" })).toHaveAttribute("aria-checked", "true");

  // Câu 2 chọn sai, nhảy tới câu 11 bằng bảng câu hỏi và điền từ
  await page.getByRole("button", { name: "Câu tiếp theo" }).click();
  await page.getByRole("radio", { name: "A. wanted" }).click();
  await page.getByTestId("question-palette").getByRole("button", { name: /^Câu 11/ }).click();
  await page.getByLabel("Câu trả lời của em").fill("Healthy");
  await expect(page.getByTestId("save-status")).toContainText("Đã tự động lưu");
  await expect(page.getByRole("heading", { name: /3\/12 đã làm/ })).toBeVisible();

  await page.getByRole("button", { name: "Nộp bài" }).first().click();
  await expect(page.getByRole("dialog")).toContainText("9 câu chưa làm");
  await page.getByRole("button", { name: "Xác nhận nộp bài" }).click();

  await expect(page).toHaveURL(/\/student\/hsg\/result\//);
  await expect(page.getByTestId("score")).toContainText("đúng 2/12 câu");
  await expect(page.getByTestId("result-list").locator("li")).toHaveCount(12);
  await expect(page.getByTestId("result-list")).toContainText("meat /miːt/");

  // Không vào lại được phòng thi của bài đã nộp
  const resultUrl = page.url();
  await page.goto(resultUrl.replace("/student/hsg/result/", "/exam/"));
  await expect(page).toHaveURL(/\/student\/hsg\/result\//);

  await page.goto("/student/hsg/mistakes");
  await expect(page.getByTestId("mistake-list").locator("li")).toHaveCount(10);
  await page.goto("/student/hsg?grade=all");
  await expect(page.getByTestId("attempt-history")).toContainText("HSG6-01");
  await expect(page.getByTestId("exam-HSG6-01")).toContainText("Đã làm 1 lần");
});

test("mất mạng khi đang làm: bài lưu trên máy, có mạng lại tự đồng bộ", async ({ page, context }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/hsg/HSG8-01");
  await page.getByRole("button", { name: /Bắt đầu làm bài|Tiếp tục bài đang làm/ }).click();
  await expect(page).toHaveURL(/\/exam\//);
  await context.setOffline(true);
  await page.getByRole("radio", { name: "A. decided" }).click();
  await expect(page.getByTestId("save-status")).toContainText("Mất mạng");
  await context.setOffline(false);
  await expect(page.getByTestId("save-status")).toContainText("Đã tự động lưu", { timeout: 15_000 });
  await page.reload();
  await expect(page.getByRole("radio", { name: "A. decided" })).toHaveAttribute("aria-checked", "true");
});

test("đề chưa có câu hỏi không vào được phòng thi; giáo viên không làm bài", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/hsg/HSG9-02");
  await expect(page.getByText("Bộ đề chưa mở làm bài")).toBeVisible();
  await expect(page.getByRole("button", { name: "Bắt đầu làm bài" })).toHaveCount(0);
  const res = await page.request.post("/api/v1/exams/HSG9-02/attempts", { headers: { origin: new URL(page.url()).origin } });
  expect(res.status()).toBe(409);

  await page.context().clearCookies();
  await login(page, ACCOUNTS.teacher);
  const t = await page.request.post("/api/v1/exams/HSG8-01/attempts", { headers: { origin: new URL(page.url()).origin } });
  expect(t.status()).toBe(403);
  await page.goto("/exam/00000000-0000-0000-0000-000000000000");
  await expect(page).toHaveURL(/\/forbidden$/);
});

test("flashcard: ôn sớm, lật thẻ, chấm Nhớ / Chưa nhớ", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/dictionary");
  for (const w of ["habit", "skill"]) {
    await page.getByTestId("dict-input").fill(w);
    const card = page.getByTestId("dict-results").locator("li").first();
    await expect(card).toContainText(w);
    await card.getByRole("button", { name: "Lưu vào sổ tay" }).click();
    await expect(card.getByRole("button", { name: "Đã lưu vào sổ tay" })).toBeVisible();
  }
  await page.goto("/student/notebook");
  await expect(page.getByText("Không có thẻ đến hạn hôm nay")).toBeVisible();
  await page.getByRole("link", { name: /Ôn sớm tất cả/ }).click();
  await expect(page).toHaveURL(/review\?all=1/);
  await expect(page.getByRole("button", { name: "Nhớ rồi" })).toBeDisabled();
  await page.getByTestId("flashcard").click();
  await expect(page.getByTestId("flashcard-meaning")).toBeVisible();
  await page.getByRole("button", { name: "Nhớ rồi" }).click();
  await page.getByTestId("flashcard").click();
  await page.getByRole("button", { name: "Chưa nhớ" }).click();
  await expect(page.getByTestId("review-done")).toContainText("Nhớ 1/2 thẻ");
});
