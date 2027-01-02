import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

const LESSONS = ["8/linking-verbs", "8/modal-equivalents", "9/used-to", "8/negative-words", "9/inversion", "6/articles", "7/noun-check", "8/the-places-people", "9/verb-gerund", "7/indefinite-pronouns", "8/noun-modifiers", "8/coordinating-linkers", "9/subject-verb-agreement"];

test("hòa hợp chủ ngữ – động từ: ghép từ, tìm từ quyết định, chọn nhanh, ghép câu", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar/7/indefinite-pronouns");
  const maker = page.getByTestId("word-maker"), made = page.getByTestId("word-made");
  await expect(made).toContainText("Everyone is at the gate.");
  await maker.getByRole("button", { name: /^no-/ }).click();
  await expect(made).toContainText("No one is at the gate.");
  await maker.getByRole("button", { name: /^-thing/ }).click();
  await expect(made).toContainText("Nothing is on the stove.");
  const drill = page.getByTestId("choice-drill");
  await drill.getByRole("button", { name: "love", exact: true }).click();
  await expect(drill.getByTestId("choice-result")).toContainText("Chưa đúng.");
  await drill.getByRole("button", { name: "loves", exact: true }).click();
  await expect(drill).toContainText("Everybody loves ice cream.");
  await drill.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(drill).toContainText("Câu 2/8");

  await page.goto("/student/grammar/9/subject-verb-agreement");
  const finder = page.getByTestId("subject-finder");
  await finder.getByRole("button", { name: "of oranges" }).click();
  await expect(finder.getByTestId("finder-result")).toContainText("Chưa đúng.");
  await finder.getByRole("button", { name: "The basket" }).click();
  await expect(finder).toContainText("The basket of oranges is on the chair.");

  await page.goto("/student/grammar/8/coordinating-linkers");
  await page.getByTestId("choice-drill").getByRole("button", { name: "dấu chấm phẩy ;" }).click();
  await expect(page.getByTestId("choice-result")).toContainText("Đúng rồi!");
  const puzzle = page.getByTestId("sentence-puzzle");
  for (const w of ["It was hot,", "so", "I opened the window."]) await puzzle.getByTestId("puzzle-tiles").getByRole("button", { name: w, exact: true }).click();
  await puzzle.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(puzzle.getByTestId("puzzle-result")).toContainText("It was hot, so I opened the window.");
});

test("đảo ngữ: đổi ba trật tự câu, luyện đảo hay không đảo", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar/9/inversion");
  const box = page.getByTestId("form-switch"), view = page.getByTestId("form-view");
  await expect(view).toContainText("He can cook.");
  await box.getByRole("button", { name: "Đảo ngữ", exact: true }).click();
  await expect(view).toContainText("He can't sew, nor can he cook.");
  await box.getByRole("button", { name: "mượn does", exact: true }).click();
  await expect(view).toContainText("Rarely does she eat sweets.");
  await box.getByRole("button", { name: "Câu hỏi", exact: true }).click();
  await expect(view).toContainText("Does she eat sweets?");
  const drill = page.getByTestId("choice-drill");
  await drill.getByRole("button", { name: "it likes", exact: true }).click();
  await expect(drill.getByTestId("choice-result")).toContainText("Chưa đúng.");
  await drill.getByRole("button", { name: "does it like", exact: true }).click();
  await expect(drill).toContainText("Our cat doesn't like fish, nor does it like milk.");
});

test("khung đổi dạng câu: used to, be able to, động từ nối", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  const box = page.getByTestId("form-switch"), view = page.getByTestId("form-view");
  const press = (name: string) => box.getByRole("button", { name, exact: true }).click();
  await page.goto("/student/grammar/9/used-to");
  await press("drive");
  await press("Quen với");
  await expect(view).toContainText("She is used to driving at night.");
  await page.goto("/student/grammar/8/modal-equivalents");
  await press("must");
  await press("Quá khứ");
  await expect(view).toContainText("We had to clean the yard yesterday.");
  await page.goto("/student/grammar/8/linking-verbs");
  await press("taste");
  await press("Hành động");
  await expect(view).toContainText("She tasted the tea slowly.");
});

test("nhìn trước, ngó sau: đổi từ đứng trước và đuôi, xem câu đúng hay sai", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar/7/noun-check");
  const box = page.getByTestId("noun-checker"), verdict = page.getByTestId("noun-verdict");
  await expect(verdict).toContainText("I need book.");
  await expect(verdict).toContainText("Chưa đúng.");
  await box.getByRole("button", { name: "these", exact: true }).click();
  await box.getByRole("button", { name: "có -s", exact: true }).click();
  await expect(verdict).toContainText("I need these books.");
  await expect(verdict).toContainText("Đúng rồi!");
  await box.getByRole("button", { name: /^money/ }).click();
  await expect(verdict).toContainText("không thêm -s");

  await page.goto("/student/grammar/6/articles");
  const drill = page.getByTestId("choice-drill");
  await drill.getByRole("button", { name: "a", exact: true }).click();
  await expect(drill.getByTestId("choice-result")).toContainText("Chưa đúng.");
  await drill.getByRole("button", { name: "an", exact: true }).click();
  await expect(drill).toContainText("an elephant");
});

test("hòa hợp chủ ngữ – động từ: mười ba bài không tràn ngang ở 360 px và 390 px", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  for (const lesson of LESSONS) for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/student/grammar/${lesson}`);
    await expect(page.getByTestId("choice-drill")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${lesson} ${width}px`).toBeLessThanOrEqual(1);
  }
});
