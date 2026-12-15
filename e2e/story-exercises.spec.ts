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
  await ex.getByTestId("ex-submit").click();
  await expect(ex.getByTestId("ex-result")).toContainText("3/9");
  await ex.getByRole("button", { name: "Đọc hiểu" }).click();
  await expect(ex.getByTestId("ex-item").first()).toContainText("Đúng.");
  await expect(ex.getByTestId("ex-item").nth(2)).toContainText("Đáp án: Plastic pipes");

  // Giáo viên
  const t = await (await browser.newContext()).newPage();
  await login(t, ACCOUNTS.teacher);
  await t.getByTestId("teacher-classes").getByRole("link").first().click();
  await t.getByTestId("story-results-link").click();
  const row = t.locator('tr[data-student="Lê Minh Anh"]');
  await expect(row).toContainText("Bài tập 3/9");
  await expect(row).toContainText("Chờ nhận xét");
  await row.getByTestId("story-cell").filter({ hasText: "3/9" }).click();
  await expect(t.getByTestId("detail-student")).toHaveText("Lê Minh Anh");
  await expect(t.getByTestId("retell-view")).toContainText("windmill");
  const src = await t.getByTestId("retell-audio-teacher").first().getAttribute("src");
  const audio = await t.request.get(src!);
  expect(audio.status()).toBe(200);
  expect(audio.headers()["content-type"]).toBe("audio/wav");
  const form = t.getByTestId("story-review-form").first();
  await form.getByRole("radio", { name: "5 sao" }).click();
  await form.getByLabel("Nhận xét").fill("Bài kể lại đủ ý, phát âm rõ. Cố gắng dùng thêm từ nối nhé!");
  await form.getByRole("button", { name: "Lưu nhận xét" }).click();
  await expect(form.getByRole("status")).toContainText("Đã lưu nhận xét");

  // GV khác không nghe được
  const t2 = await (await browser.newContext()).newPage();
  await login(t2, ACCOUNTS.teacher2);
  expect((await t2.request.get(src!)).status()).toBe(404);

  await s.reload();
  await expect(s.getByTestId("teacher-feedback")).toContainText("Cố gắng dùng thêm từ nối");
  await expect(s.getByTestId("ex-history")).toContainText("Đã làm 1 lần");
});
