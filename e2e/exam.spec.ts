import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("làm đề HSG 4 phần: nghe giới hạn lượt, tự lưu, tải lại không mất bài, bài viết chờ chấm, kết quả & kho câu sai", async ({ page }) => {
  await login(page, ACCOUNTS.student2); // lớp 6
  await page.goto("/student/hsg");
  await page.getByTestId("exam-HSG6-01").click();
  await expect(page).toHaveURL(/\/student\/hsg\/HSG6-01$/);
  await expect(page.getByTestId("exam-parts")).toContainText("Nghe");
  await expect(page.getByTestId("exam-parts")).toContainText("Viết");
  await page.getByRole("button", { name: "Bắt đầu làm bài" }).click();
  await expect(page).toHaveURL(/\/exam\//);
  await expect(page.getByTestId("exam-timer")).toContainText(/5\d:\d\d|1:00:00/);
  await expect(page.getByTestId("part-tabs")).toContainText("Kiến thức ngôn ngữ");

  // Phần Nghe: chưa có lời thoại trên màn hình, còn 2 lượt nghe
  await expect(page.getByTestId("group-title")).toContainText("A new school");
  await expect(page.getByTestId("plays-left")).toContainText("2");
  await expect(page.getByText("Green Valley School")).toHaveCount(0);

  // Câu 1 đúng (6B), câu 2 sai
  await page.getByRole("radio", { name: "B. 6B" }).click();
  await page.getByRole("radio", { name: "B. next to the canteen" }).click();
  await expect(page.getByTestId("save-status")).toContainText("Đã tự động lưu");

  // Tải lại trang: đáp án vẫn còn (đã lưu ở server)
  await page.reload();
  await expect(page.getByRole("radio", { name: "B. 6B" })).toHaveAttribute("aria-checked", "true");

  // Nhảy tới câu 18 (dạng đúng của từ) bằng bảng câu hỏi
  await page.getByTestId("question-palette").getByRole("button", { name: /^Câu 18 / }).click();
  await page.getByLabel("Câu trả lời của em").first().fill("Healthy");
  // Phần Viết: viết đoạn văn, đếm từ
  await page.getByTestId("part-tabs").getByRole("button", { name: /^Viết/ }).click(); // phần Viết: viết lại câu → đoạn văn
  await page.getByRole("button", { name: "Phần tiếp theo" }).click();
  await page.getByTestId("essay-input").fill("My new school is Green Hill School. It is big and beautiful. I love my teachers.");
  await expect(page.getByTestId("word-count")).toContainText("16 từ");
  await expect(page.getByTestId("save-status")).toContainText("Đã tự động lưu");
  await expect(page.getByRole("heading", { name: /4\/28 đã làm/ })).toBeVisible();

  await page.getByRole("button", { name: "Nộp bài" }).first().click();
  await expect(page.getByRole("dialog")).toContainText("24 câu chưa làm");
  await page.getByRole("button", { name: "Xác nhận nộp bài" }).click();

  await expect(page).toHaveURL(/\/student\/hsg\/result\//);
  await expect(page.getByTestId("score")).toContainText("tạm tính");
  await expect(page.getByTestId("score")).toContainText("2/32 điểm thô");
  await expect(page.getByTestId("pending-note")).toBeVisible();
  await expect(page.getByTestId("part-scores")).toContainText("Nghe");
  // Sau khi nộp mới xem được lời thoại bài nghe
  await expect(page.getByTestId("transcript").first()).toContainText("Green Valley School", { useInnerText: false });
  await expect(page.getByTestId("essay-result")).toContainText("Green Hill School");

  // Không vào lại được phòng thi của bài đã nộp
  const resultUrl = page.url();
  await page.goto(resultUrl.replace("/student/hsg/result/", "/exam/"));
  await expect(page).toHaveURL(/\/student\/hsg\/result\//);

  await page.goto("/student/hsg/mistakes");
  await expect(page.getByTestId("mistake-list").locator("li")).toHaveCount(25); // 27 câu khách quan − 2 câu đúng
  await page.goto("/student/hsg?grade=all");
  await expect(page.getByTestId("attempt-history")).toContainText("HSG6-01");
  await expect(page.getByTestId("exam-HSG6-01")).toContainText("Đã làm 1 lần");
  await page.getByTestId("curriculum-link").click();
  await expect(page.getByTestId("curriculum-table")).toContainText("My new school");
});

test("mất mạng khi đang làm: bài lưu trên máy, có mạng lại tự đồng bộ", async ({ page, context }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/hsg/HSG8-01");
  await page.getByRole("button", { name: /Bắt đầu làm bài|Tiếp tục bài đang làm/ }).click();
  await expect(page).toHaveURL(/\/exam\//);
  await context.setOffline(true);
  await page.getByRole("radio", { name: "B. every Friday afternoon" }).click();
  await expect(page.getByTestId("save-status")).toContainText("Mất mạng");
  await context.setOffline(false);
  await expect(page.getByTestId("save-status")).toContainText("Đã tự động lưu", { timeout: 15_000 });
  await page.reload();
  await expect(page.getByRole("radio", { name: "B. every Friday afternoon" })).toHaveAttribute("aria-checked", "true");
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
