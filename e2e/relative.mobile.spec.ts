import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

const LESSONS = ["6/there-is-there-are", "8/object-adjective", "9/relative-pronouns", "9/defining-relative-clauses", "9/non-defining-relative-clauses", "9/relative-adverbs"];

test("đại từ quan hệ: trả lời hai câu hỏi thì hiện từ nối, sai thì được nhắc", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar/9/relative-pronouns");
  const box = page.getByTestId("relative-steps"), sentence = page.getByTestId("relative-sentence"), result = page.getByTestId("relative-result");
  const press = (name: string) => box.getByRole("button", { name, exact: true }).click();
  await expect(box.getByRole("button", { name: "Thiếu chủ ngữ" })).toBeDisabled();
  await press("Vật");
  await expect(box).toContainText("Danh từ này chỉ người.");
  await press("Người");
  await press("Thiếu tân ngữ");
  await expect(result).toContainText("Chưa đúng.");
  await expect(sentence).toContainText("_____");
  await press("Thiếu chủ ngữ");
  await expect(sentence).toHaveText("The woman who sold me this hat was kind.");
  await expect(result).toContainText("who hoặc that");
  await press("Câu tiếp theo");
  await press("Vật");
  await press("Thiếu tân ngữ");
  await expect(result).toContainText("cũng có thể bỏ");

  const puzzle = page.getByTestId("sentence-puzzle");
  await expect(puzzle).toContainText("The boy won the race. He is my cousin.");
  for (const w of ["The boy", "who", "won the race", "is my cousin."]) await puzzle.getByTestId("puzzle-tiles").getByRole("button", { name: w, exact: true }).click();
  await puzzle.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(puzzle.getByTestId("puzzle-result")).toContainText("The boy who won the race is my cousin.");
});

test("khung đổi câu: where hay which, dấu phẩy, there is, make và keep", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  const box = page.getByTestId("form-switch"), view = page.getByTestId("form-view");
  for (const [lesson, name, kind, text] of [
    ["9/relative-adverbs", "the reason", "Đã đủ ý", "That is the reason why he left."],
    ["9/non-defining-relative-clauses", "the cakes", "Không dấu phẩy", "The cakes which had cream on top were sweet."],
    ["9/defining-relative-clauses", "the man", "Bỏ từ nối", "The man we met is a baker."],
    ["8/object-adjective", "the tea", "Giữ cho", "This pot keeps the tea hot."],
    ["6/there-is-there-are", "milk", "Hỏi", "Is there any milk in the jug?"],
  ]) {
    await page.goto(`/student/grammar/${lesson}`);
    await box.getByRole("button", { name, exact: true }).click();
    await box.getByRole("button", { name: kind, exact: true }).click();
    await expect(view).toContainText(text);
  }
});

test("sáu bài không tràn ngang ở 360 px và 390 px", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  for (const lesson of LESSONS) for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/student/grammar/${lesson}`);
    await expect(page.getByTestId("choice-drill")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${lesson} ${width}px`).toBeLessThanOrEqual(1);
  }
});
