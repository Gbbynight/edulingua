import { expect, test } from "@playwright/test";
import { createExam } from "./given-exam-helpers";
import { ACCOUNTS, login } from "./helpers";
import { overflowing } from "./overflow-helpers";

/** Giao đề, làm bài, tải lại giữa chừng, nộp, trình chiếu. Trên GitHub chạy thêm Firefox, Safari và khổ iPhone. */
test("đề thầy cô giao làm được trên mọi trình duyệt: giao, làm, tải lại không mất bài, nộp, trình chiếu", async ({ page, browser }) => {
  test.setTimeout(120_000);
  const width = page.viewportSize()!.width;
  const title = `Đề đa trình duyệt ${Date.now()}`;
  await login(page, ACCOUNTS.teacher);
  const { id } = await createExam(page, title);
  await page.goto(`/teacher/exams/${id}/assign`);
  const box = page.getByTestId("a-class").first();
  if (!(await box.isChecked())) await box.check();
  await page.getByTestId("a-send").click();
  await expect(page.getByTestId("assigned-ok")).toBeVisible();
  const asg = new URL(page.url()).pathname.split("/").pop()!;

  // Cùng khổ màn hình, cùng kiểu thiết bị của dự án đang chạy
  const { viewport, userAgent, deviceScaleFactor, isMobile, hasTouch } = test.info().project.use;
  const hs = await (await browser.newContext({ viewport, userAgent, deviceScaleFactor, hasTouch, ...(isMobile ? { isMobile } : {}) })).newPage();
  await login(hs, ACCOUNTS.student);
  await hs.goto(`/student/exams/${asg}`);
  await hs.getByTestId("start").click();
  await hs.getByTestId("option").filter({ hasText: "happy" }).first().click();
  await expect(hs.getByTestId("save-state")).toHaveAttribute("data-state", "saved", { timeout: 15_000 });
  expect(await overflowing(hs, width)).toEqual([]);
  await hs.reload();
  await expect(hs.getByTestId("option").filter({ hasText: "happy" }).first().getByRole("radio")).toBeChecked();
  await hs.getByTestId("next-group").click();
  await hs.getByTestId("next-group").click();
  await hs.getByLabel("Bài làm câu 8").fill("My school is small but very nice and quiet");
  await hs.getByTestId("submit").click();
  await hs.getByTestId("submit-yes").click();
  await expect(hs.getByTestId("score")).toBeVisible();
  expect(await overflowing(hs, width)).toEqual([]);

  await page.goto(`/teacher/assigned/${asg}/present`);
  await expect(page.getByTestId("present-view")).toBeVisible();
  await page.getByTestId("p-answer").click();
  await expect(page.getByTestId("p-answer-box")).toBeVisible();
  // Cỡ chữ tính bằng max() và vw: trình duyệt nào cũng phải hiểu
  const px = await page.getByTestId("present-view").getByText("She looks").first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(px).toBeGreaterThanOrEqual(24);
  expect(await overflowing(page, width)).toEqual([]);
});
