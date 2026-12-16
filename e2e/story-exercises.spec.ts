import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("HS làm bài tập truyện (đọc hiểu, từ vựng, kể lại có ghi âm) → GV xem lớp, nghe bản ghi, nhận xét → HS thấy nhận xét", async ({ browser }) => {
  const s = await (await browser.newContext()).newPage();
  await login(s, ACCOUNTS.student); // HS thuộc lớp 8A1 của GV Lan Anh
  await s.goto("/student/stories/the-windmill-dream");
  const ex = s.getByTestId("story-exercises");
  await expect(ex).toContainText("Bài tập sau truyện");
  await ex.getByRole("radio", { name: "B. His house had no electricity." }).click();
  await ex.getByRole("radio", { name: "C. In a science magazine in the school library" }).click();
  await ex.getByRole("button", { name: "Từ vựng" }).click();
  await ex.getByLabel(/Điền từ: “Every mistake ___ you something/).fill("teaches");
  await ex.getByRole("button", { name: "Kể lại" }).click();
  await ex.getByTestId("retell-text").fill("Khoa lived in a village with no electricity. He read about a windmill in a magazine and built one from an old bicycle and plastic pipes. His first windmills failed, but his teacher said every mistake teaches you something. Finally the light came on.");
  await expect(ex.getByTestId("retell-words")).toContainText("/60 từ");
  await ex.getByTestId("retell-record").click();
  await s.waitForTimeout(1500);
  await ex.getByTestId("retell-record").click();
  await expect(ex.getByTestId("retell-audio")).toBeVisible();
  await expect(ex.getByTestId("ex-progress")).toContainText("Đã hoàn thành 3/9");
  await ex.getByTestId("ex-submit").click();
  // Cảnh báo câu chưa trả lời trước khi nộp
  const dlg = s.getByTestId("unanswered-dialog");
  await expect(dlg).toContainText("Còn 6 câu chưa trả lời");
  await expect(dlg).toContainText("Đọc hiểu: câu 3, 4, 5");
  await dlg.getByTestId("submit-anyway").click();
  const res = ex.getByTestId("ex-result");
  await expect(res.getByTestId("score-comprehension")).toContainText("2/5");
  await expect(res.getByTestId("score-vocabulary")).toContainText("1/4");
  await expect(res).toContainText("6 câu bỏ trống");
  await expect(res.getByTestId("encouragement")).toContainText("Cố lên");
  await ex.getByRole("button", { name: /^Đọc hiểu/ }).click();
  const items = ex.getByTestId("ex-item");
  await expect(items.nth(0)).toHaveAttribute("data-state", "correct");
  await expect(items.nth(0).getByTestId("key-badge")).toContainText("Đáp án đúng • Em chọn");
  await expect(items.nth(2)).toHaveAttribute("data-state", "unanswered");
  await expect(items.nth(2).getByTestId("state-label")).toHaveText("Chưa trả lời");
  await expect(items.nth(2).getByRole("radio", { name: /Plastic pipes/ })).toContainText("✓ Đáp án đúng");
  await expect(items.nth(2).getByTestId("evidence")).toContainText("He cut the pipes into blades");
  // Xem dẫn chứng trong truyện → câu được làm nổi bật
  await items.nth(2).getByRole("button", { name: "Xem trong truyện" }).click();
  await expect(s.locator('[data-flash="true"]')).toContainText("He cut the pipes into blades");
  // Chỉ xem câu sai / bỏ trống
  await ex.getByTestId("only-wrong").click();
  await expect(items).toHaveCount(3);

  // Giáo viên
  const t = await (await browser.newContext()).newPage();
  await login(t, ACCOUNTS.teacher);
  await t.getByTestId("teacher-classes").getByRole("link").first().click();
  await t.getByTestId("story-results-link").click();
  const row = t.locator('tr[data-student="Lê Minh Anh"]');
  const cell = row.getByTestId("story-cell").filter({ hasText: "Đọc hiểu 2/5" });
  await expect(cell).toContainText("Từ vựng 1/4");
  await expect(cell).toContainText("Chờ nhận xét");
  await expect(cell.getByTestId("status-chip")).not.toContainText("Chưa bắt đầu");
  await expect(t.getByTestId("story-summary")).toContainText("Hoàn thành");
  const [xlsx] = await Promise.all([t.waitForEvent("download"), t.getByTestId("story-export").click()]);
  expect(xlsx.suggestedFilename()).toMatch(/^Ket-qua-doc-truyen-.*\.xlsx$/);
  await cell.click();
  await expect(t.getByTestId("detail-metrics")).toContainText("Số lần làm bài");
  await expect(t.getByTestId("detail-student")).toHaveText("Lê Minh Anh");
  await expect(t.getByTestId("retell-view")).toContainText("windmill");
  const src = await t.getByTestId("retell-audio-teacher").first().getAttribute("src");
  const audio = await t.request.get(src!);
  expect(audio.status()).toBe(200);
  expect(audio.headers()["content-type"]).toBe("audio/wav");
  const form = t.getByTestId("story-review-form").first();
  await form.getByRole("radio", { name: "Nội dung & mức độ hiểu truyện: mức 4" }).click();
  await form.getByRole("radio", { name: "Từ vựng: mức 3" }).click();
  await form.getByRole("radio", { name: "Ngữ pháp: mức 3" }).click();
  await form.getByRole("button", { name: "Lưu nhận xét" }).click();
  await expect(form.getByRole("status")).toContainText("đủ 4 tiêu chí");
  await form.getByRole("radio", { name: "Mạch lạc & diễn đạt: mức 2" }).click();
  await expect(form.getByTestId("rubric-total")).toHaveText("12/16");
  await form.getByLabel("Nhận xét").fill("Bài kể lại đủ ý, phát âm rõ. Cố gắng dùng thêm từ nối nhé!");
  await form.getByRole("button", { name: "Lưu nhận xét" }).click();
  const view = t.getByTestId("story-review-view").first();
  await expect(view).toContainText("Rubric 12/16");
  // Sửa nhận xét
  await view.getByTestId("edit-review").click();
  const form2 = t.getByTestId("story-review-form").first();
  await form2.getByRole("radio", { name: "Mạch lạc & diễn đạt: mức 3" }).click();
  await form2.getByRole("button", { name: "Cập nhật nhận xét" }).click();
  await expect(t.getByTestId("story-review-view").first()).toContainText("Rubric 13/16");

  // GV khác không nghe được
  const t2 = await (await browser.newContext()).newPage();
  await login(t2, ACCOUNTS.teacher2);
  expect((await t2.request.get(src!)).status()).toBe(404);

  await s.reload();
  await expect(s.getByTestId("teacher-feedback")).toContainText("Cố gắng dùng thêm từ nối");
  await expect(s.getByTestId("teacher-feedback")).toContainText("13/16");
  await expect(s.getByTestId("rubric-view")).toContainText("Mạch lạc & diễn đạt: 3/4");
  await expect(s.getByTestId("ex-history")).toContainText("Đã làm 1 lần");
});
