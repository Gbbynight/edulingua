import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

const LESSONS = ["6/place-prepositions", "6/time-prepositions", "7/prepositions-time", "7/prepositions-place", "8/prepositions-place", "8/prepositions-time", "9/preposition-phrases"];

test("giới từ: hình tháp, ghép câu, luyện trộn, trục thời gian, vai trò trong câu", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar/6/place-prepositions");
  const pyramid = page.getByTestId("prep-pyramid");
  await pyramid.getByRole("button", { name: /^in / }).click();
  await expect(pyramid.getByTestId("prep-detail")).toContainText("in the box");
  await pyramid.getByRole("button", { name: "Thời gian" }).click();
  await expect(pyramid.getByTestId("prep-detail")).toContainText("in summer");
  const puzzle = page.getByTestId("sentence-puzzle");
  for (const w of ["The shoes", "are", "under", "the bed."]) await puzzle.getByTestId("puzzle-tiles").getByRole("button", { name: w, exact: true }).click();
  await puzzle.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(puzzle.getByTestId("puzzle-result")).toContainText("The shoes are under the bed.");
  await expect(page.getByTestId("prep-drill")).toHaveCount(0);

  await page.goto("/student/grammar/7/prepositions-time");
  const drill = page.getByTestId("prep-drill");
  await drill.getByRole("button", { name: "in", exact: true }).click();
  await expect(drill.getByTestId("drill-result")).toContainText("Chưa đúng. On là một ngày");
  await drill.getByRole("button", { name: "on", exact: true }).click();
  await expect(drill).toContainText("Our school trip is on 14 March.");
  await drill.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(drill).toContainText("Câu 2/10");

  await page.goto("/student/grammar/8/prepositions-time");
  const line = page.getByTestId("prep-deadline");
  await expect(line).toContainText("Finish it by Friday.");
  await line.getByRole("button", { name: "before Friday" }).click();
  await expect(line).toContainText("không tính thứ Sáu");

  await page.goto("/student/grammar/9/preposition-phrases");
  const roles = page.getByTestId("prep-roles");
  await roles.getByRole("button", { name: /^Động từ/ }).click();
  await expect(roles).toContainText("Chưa đúng. Cho biết cái bánh nào");
  await roles.getByRole("button", { name: /^Danh từ/ }).click();
  await expect(roles).toContainText("Đúng rồi!");
});

test("giới từ: bảy bài không tràn ngang ở 360 px và 390 px", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  for (const lesson of LESSONS) for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/student/grammar/${lesson}`);
    await expect(page.getByTestId("prep-contrasts")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${lesson} ${width}px`).toBeLessThanOrEqual(1);
  }
});
