import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { ACCOUNTS, login } from "./helpers";
import { q as sql } from "./db";
import { overflowing } from "./overflow-helpers";

// v0.13.1: Bộ đề lớp 6 – luyện từng câu: kiểm tra, giải thích, dịch, nghe; xong bài → giải thích toàn bài (điện thoại 390px).
test("Bộ đề 1 lớp 6: vào từ mục Bộ đề, kiểm tra từng câu, xem giải thích toàn bài", async ({ page, browser }) => {
  test.setTimeout(180_000);
  const code = "HSG6-BD01";
  const data = JSON.parse(readFileSync(`content/hsg6/${code}.json`, "utf8"));
  // Bản chưa có phần Nghe: luyện từng câu không dùng phần Nghe, và khối 6 vẫn chưa có bài nghe cho các kiểm thử khác
  data.groups = data.groups.filter((g: { part: string }) => g.part !== "LISTENING");
  if ((await sql("select 1 from exam_sets where code = $1", [code])).length === 0) {
    const ctx = await browser.newContext({ baseURL: test.info().project.use.baseURL });
    const admin = await ctx.newPage();
    await login(admin, ACCOUNTS.admin);
    await admin.goto("/admin/hsg");
    await admin.getByTestId("exam-import-file").setInputFiles({ name: "de.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(data)) });
    await admin.getByTestId("import-commit").click();
    await expect(admin.getByRole("status")).toContainText(`vào bộ đề ${code}`);
    await ctx.close();
  }
  await sql("update exam_sets set status = 'PUBLISHED' where code = $1", [code]);

  await login(page, ACCOUNTS.student);
  await page.goto("/student/hsg?grade=6&type=BO_DE");
  await expect(page.getByTestId("type-section-BO_DE")).toContainText("Bộ đề 1 –");
  await page.goto(`/student/hsg/${code}`);
  await page.getByTestId("practice-link").click();
  await expect(page.getByTestId("practice-session")).toBeVisible();
  expect(await page.content()).not.toContain("translationVi");

  const g = data.groups[0];
  const cards = page.getByTestId("practice-question");
  await expect(cards).toHaveCount(g.questions.length);
  await expect(page.getByTestId("summary-locked")).toBeVisible();

  // Câu 1 trả lời sai
  const q1 = g.questions[0];
  await cards.nth(0).getByTestId("practice-option").nth(q1.correctIndex === 0 ? 1 : 0).click();
  await cards.nth(0).getByTestId("practice-check").click();
  await expect(cards.nth(0).getByTestId("practice-feedback")).toHaveAttribute("data-correct", "false");
  // Các câu còn lại trả lời đúng
  for (let i = 1; i < g.questions.length; i++) {
    await cards.nth(i).getByTestId("practice-option").nth(g.questions[i].correctIndex).click();
    await cards.nth(i).getByTestId("practice-check").click();
    await expect(cards.nth(i).getByTestId("practice-feedback")).toHaveAttribute("data-correct", "true");
  }
  await expect(cards.nth(0).getByTestId("translation-vi")).toContainText(q1.translationVi);
  await expect(cards.nth(0).getByTestId("speak-en").getByRole("button")).toHaveCount(2);
  await expect(page.getByTestId("practice-progress")).toContainText(`đúng ${g.questions.length - 1}`);
  await expect(page.getByTestId("group-summary")).toContainText("Giải thích chi tiết toàn bài");
  expect(await overflowing(page, 390)).toEqual([]);

  // Tải lại trang không mất phần đã làm
  await page.reload();
  await expect(page.getByTestId("practice-progress")).toContainText(`Đã kiểm tra ${g.questions.length}/${g.questions.length}`);

  // Bài điền từ: sang bài 3, gõ đáp án; xem đáp án khi không trả lời
  await page.getByTestId("practice-tabs").getByRole("button").nth(2).click();
  const g3 = data.groups[2];
  await cards.nth(0).getByTestId("practice-input").fill(g3.questions[0].accepted[1]);
  await cards.nth(0).getByTestId("practice-check").click();
  await expect(cards.nth(0).getByTestId("practice-feedback")).toHaveAttribute("data-correct", "true");
  await cards.nth(1).getByTestId("practice-reveal").click();
  await expect(cards.nth(1).getByTestId("practice-feedback")).toContainText("Em đã xem đáp án");
  // Bài đọc tìm lỗi: đoạn văn hiển thị, không tràn màn hình
  await page.getByTestId("practice-tabs").getByRole("button").nth(7).click();
  await expect(page.getByTestId("practice-session")).toContainText("Miss Hoa live in a small flat");
  expect(await overflowing(page, 390)).toEqual([]);

  // v0.13.3: mục kĩ năng lấy bài từ Bộ đề; phần đã làm ở Bộ đề hiện lại khi luyện theo kĩ năng
  await page.goto("/student/hsg?grade=6&type=PHAT_AM");
  await expect(page.getByTestId("type-filter")).toContainText("Phát âm, trọng âm (1)");
  await page.getByTestId(`lesson-${code}-1`).click();
  await expect(page).toHaveURL(/practice\?bai=1$/);
  await expect(page.getByTestId("lesson-source")).toContainText("Bộ đề 1, Bài 1");
  await expect(page.getByTestId("practice-tabs")).toHaveCount(0);
  await expect(page.getByTestId("practice-progress")).toContainText(`Đã kiểm tra ${g.questions.length}/${g.questions.length}`);
  await page.getByTestId("back-to-skill").click();
  await expect(page).toHaveURL(/type=PHAT_AM/);
  await page.goto("/student/hsg?grade=6&type=VIET");
  await expect(page.getByTestId("lesson-kind")).toHaveCount(3);
  expect(await overflowing(page, 390)).toEqual([]);
  await page.getByTestId(`lesson-${code}-6`).click();
  await page.getByTestId("next-lesson").click();
  await expect(page.getByTestId("lesson-source")).toBeVisible();
  await expect(page).not.toHaveURL(/bai=6$/);
  expect(await overflowing(page, 390)).toEqual([]);
  for (const bad of ["bai=99", "bai=", "bai=07", "bai=1&bai=2"]) expect(await (await page.request.get(`/student/hsg/${code}/practice?${bad}`)).text()).not.toContain('data-testid="practice-session"');

  // Đang thi dở Bộ đề 1: bài của bộ này tạm khóa ở mục kĩ năng, thi xong (hết giờ) mở lại
  const start = await page.request.post(`/api/v1/exams/${code}/attempts`, { headers: { origin: new URL(page.url()).origin } });
  expect(start.ok()).toBe(true);
  await page.goto("/student/hsg?grade=6&type=PHAT_AM");
  await expect(page.getByTestId(`lesson-${code}-1`)).toHaveAttribute("data-locked", "true");
  await expect(page.getByTestId(`lesson-${code}-1`)).toContainText("Nộp bài xong sẽ luyện được");
  expect(await overflowing(page, 390)).toEqual([]);
  const shotDir = process.env.LISTEN_SHOTS; if (shotDir) await page.getByTestId(`lesson-${code}-1`).screenshot({ path: `${shotDir}/lock-lesson.png` });
  await page.getByTestId(`lesson-${code}-1`).click();
  const [open] = await sql<{ id: string }>("select a.id from exam_attempts a join exam_sets s on s.id = a.exam_set_id where s.code = $1 and a.status = 'IN_PROGRESS'", [code]);
  await expect(page).toHaveURL(new RegExp(`/exam/${open.id}$`));
  await sql("delete from exam_attempts a using exam_sets s where s.id = a.exam_set_id and s.code = $1", [code]);

  // API: đề cũ không mở chế độ luyện
  const other = await sql<{ id: string }>("select q.id from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = 'HSG6-01' limit 1");
  const res = await page.request.post("/api/v1/exams/HSG6-01/practice", { data: { questionId: other[0].id, given: 0 }, headers: { origin: new URL(page.url()).origin } });
  expect(res.status()).toBe(404);
});
