import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { check } from "./overflow-helpers";

/** GĐ1 – Kiểm tra đầu vào: học sinh làm bài → hồ sơ năng lực → giáo viên xem hồ sơ lớp. */
test.describe.configure({ mode: "serial" });
let url = "";

test("học sinh làm bài kiểm tra đầu vào theo chặng, bài dở giữ khi tải lại, bỏ qua phần nghe, biết mình ở mức lớp nào", async ({ page }) => {
  await q(`delete from placement_attempts pa using users u where u.id = pa.user_id and u.email = $1`, [ACCOUNTS.student]);
  await q(`update users set grade = 7 where email = $1`, [ACCOUNTS.student]);
  await login(page, ACCOUNTS.student);
  await page.goto("/student");
  await page.getByTestId("placement-card").getByRole("link", { name: /kiểm tra đầu vào|làm lại/ }).click();
  await expect(page).toHaveURL(/\/student\/placement$/);
  await page.getByTestId("placement-start").click();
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

  // Chặng 1 (lớp 7): làm đúng hết các phần còn lại bằng đáp án trong CSDL thử
  type Item = { id: string; skill: string; kind: string; grade: number; answer: { correctIndex?: number; accepted?: string[] } };
  const [{ test: t }] = await q<{ test: { items: Item[] } }>(`select test from placement_attempts where id = $1`, [url.split("/").pop()]);
  for (const i of t.items.filter((x) => x.skill !== "LISTENING")) {
    const box = page.getByTestId(`pq-${i.id}`);
    if (i.kind === "MCQ") await box.getByRole("radio").nth(i.answer.correctIndex!).check();
    else await box.getByRole("textbox").fill(i.answer.accepted![0]);
  }
  await expect(page.getByTestId("placement-stage")).toContainText("Chặng 1 · Đã trả lời 15/15");
  await page.getByTestId("placement-submit").click();

  // Chặng 2 (lớp 8): câu mới, vẫn nhớ bỏ qua phần nghe; trả lời một câu rồi nộp
  await expect(page.getByTestId("placement-stage")).toContainText("Chặng 2 · Đã trả lời 0/15");
  await expect(page.getByTestId("listening-off")).toBeVisible();
  await expect(page.locator('[data-testid^="pq-p8"]')).toHaveCount(15);
  await page.getByTestId("section-VOCABULARY").getByRole("radio").first().check();
  await page.getByTestId("placement-submit").click();
  await expect(page.getByTestId("grade-level-value")).toHaveText("Lớp 7");
  await expect(page.getByTestId("stage-7")).toContainText("15/15 câu (100%) – đã vững");
  await expect(page.getByTestId("stage-8")).toContainText("chưa vững");
  await expect(page.getByTestId("level-next")).toHaveAttribute("href", "/student/hsg?grade=8");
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
  await expect(page.getByTestId("level-chip")).toHaveText("Mức tiếng Anh: lớp 7");
});

test("bài nghe của chặng phát bằng file tiếng", async ({ page }) => {
  await q(`delete from placement_attempts pa using users u where u.id = pa.user_id and u.email = $1`, [ACCOUNTS.student2]);
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/placement");
  await page.getByTestId("placement-start").click();
  const sec = page.getByTestId("section-LISTENING");
  await expect(sec.getByTestId("listening-player")).toBeVisible();
  const [res] = await Promise.all([page.waitForResponse((r) => /\/audio\/placement\/P\dA\.mp3/.test(r.url())), sec.getByTestId("listening-player").getByRole("button").first().click()]);
  expect([200, 206]).toContain(res.status());
  expect(await check(page, new URL(page.url()).pathname)).toEqual([]);
  await q(`delete from placement_attempts pa using users u where u.id = pa.user_id and u.email = $1`, [ACCOUNTS.student2]);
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
  await expect(page.getByTestId("class-skill-table").getByRole("columnheader", { name: "Mức lớp" })).toBeVisible();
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
