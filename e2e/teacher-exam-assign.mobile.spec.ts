import { expect, test } from "@playwright/test";
import { createExam } from "./given-exam-helpers";
import { ACCOUNTS, login } from "./helpers";
import { overflowing } from "./overflow-helpers";

test("điện thoại 390px: giao đề, làm bài, kết quả, chấm bài, trình chiếu không tràn chữ", async ({ page, browser }) => {
  test.setTimeout(90_000);
  const check = async (p: typeof page, name: string) => {
    if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/m3-${name}.png` });
    expect(await overflowing(p, 390), name).toEqual([]);
  };
  await login(page, ACCOUNTS.teacher);
  const { id } = await createExam(page, "Đề điện thoại E2E có tên khá dài để thử xuống dòng");
  await page.goto(`/teacher/exams/${id}?buoc=3`);
  await expect(page.getByTestId("go-assign")).toBeVisible();
  await check(page, "xem-truoc");
  await page.goto(`/teacher/exams/${id}/assign`);
  const box = page.getByTestId("a-class").first();
  if (!(await box.isChecked())) await box.check();
  await check(page, "giao-de");
  await page.getByTestId("a-send").click();
  await expect(page.getByTestId("assigned-ok")).toBeVisible();
  const url = new URL(page.url()).pathname;

  const hs = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await login(hs, ACCOUNTS.student);
  await hs.goto("/student/exams");
  await check(hs, "hs-danh-sach");
  await hs.getByTestId("given").filter({ hasText: "Đề điện thoại E2E" }).getByRole("link").first().click();
  await check(hs, "hs-gioi-thieu");
  await hs.getByTestId("start").click();
  await hs.getByTestId("option").filter({ hasText: "happy" }).first().click();
  await check(hs, "hs-lam-bai");
  await hs.getByTestId("next-group").click();
  await expect.poll(() => hs.evaluate(() => scrollY)).toBe(0);
  await hs.waitForTimeout(200);
  await check(hs, "hs-doc");
  await hs.getByTestId("next-group").click();
  await hs.getByLabel("Bài làm câu 8").fill("My school is small but very nice and quiet");
  // Màn hình thấp (bàn phím đang mở), em ở cuối trang: hộp hỏi nộp bài vẫn hiện ngay trước mắt
  await hs.setViewportSize({ width: 390, height: 480 });
  // Cuộn lại tới khi trang đã nhận khổ màn hình mới (máy chậm thì cuộn sớm quá sẽ không có gì để cuộn)
  await expect.poll(() => hs.evaluate(() => { scrollTo(0, document.body.scrollHeight); return scrollY; })).toBeGreaterThan(200);
  await hs.getByTestId("submit").click();
  await expect(hs.getByTestId("submit-yes")).toBeInViewport({ ratio: 1 });
  await expect(hs.getByTestId("submit-box").getByRole("heading")).toBeFocused();
  await check(hs, "hs-nop-cuoi-trang");
  await hs.setViewportSize({ width: 390, height: 844 });
  await check(hs, "hs-nop");
  await hs.getByTestId("submit-yes").click();
  await expect(hs.getByTestId("score")).toBeVisible();
  await check(hs, "hs-ket-qua");

  await page.goto(url);
  await check(page, "gv-ket-qua");
  await page.getByTestId("edit-limits").click();
  await check(page, "gv-doi-han");
  await page.goto("/teacher/grading");
  await check(page, "gv-cho-cham");
  await page.getByTestId("to-grade").getByRole("listitem").filter({ hasText: "Đề điện thoại E2E" }).getByRole("link").click();
  await expect(page.getByTestId("g-points-8")).toBeVisible();
  await check(page, "gv-cham");
  await page.goto(`${url}/present`);
  await expect(page.getByTestId("present-view")).toBeVisible();
  await page.getByTestId("p-answer").click();
  await check(page, "trinh-chieu");
});
