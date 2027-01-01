import { test, expect } from "@playwright/test";
import family from "../content/vocab/maps/family.json";
import { ACCOUNTS, login } from "./helpers";

const map = family.find((m) => m.slug === "act")!;

test("mind map từ vựng: xem sơ đồ, điền lại, đặt vào câu, có lịch ôn", async ({ page }) => {
  test.setTimeout(120_000);
  const shot = (name: string) => (process.env.VOCAB_SHOTS ? page.screenshot({ path: `${process.env.VOCAB_SHOTS}/${name}.png` }) : null);
  const noOverflow = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await login(page, ACCOUNTS.student);
  await page.goto("/student/vocab");
  await shot("m0-vocab");
  await page.getByTestId("vocab-maps-link").click();
  await expect(page.getByTestId("map-link")).toHaveCount(family.length);
  await noOverflow();
  await shot("m1-hub");
  await page.locator('[data-testid=map-link][href$="/act"]').click();

  const node = (w: string) => page.locator(`[data-testid=map-node][data-word="${w}"]`);
  await expect(page.getByTestId("map-node")).toHaveCount(map.words.length + 1);
  await node("activity").click();
  await expect(page.getByTestId("map-detail")).toContainText("hoạt động (vui chơi, học tập)");
  await noOverflow();
  await shot("m2-look");
  await page.getByRole("button", { name: "Sang bước Điền lại" }).click();

  // Gõ sai, xin gợi ý, xem đáp án; từ đang hỏi không lộ trên sơ đồ
  const fill = page.getByTestId("map-fill");
  const first = (await fill.getAttribute("data-word"))!;
  await expect(node(first)).not.toContainText(first);
  await fill.getByRole("textbox").fill("sai");
  await fill.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(fill).toContainText("chưa đúng");
  await fill.getByRole("button", { name: "Gợi ý" }).click();
  await shot("m3-fill");
  await fill.getByRole("button", { name: "Xem đáp án" }).click();
  await expect(fill).toContainText(`Đáp án: ${first}`);
  for (let i = 0; i < map.words.length; i++) {
    const w = (await fill.getAttribute("data-word"))!;
    await fill.getByRole("textbox").fill(w);
    await fill.getByRole("textbox").press("Enter");
    await expect(node(w)).toContainText(w);
  }
  await expect(page.getByText("1 từ phải xem đáp án")).toBeVisible();
  await shot("m4-filled");
  await page.getByRole("button", { name: "Sang bước Đặt vào câu" }).click();

  for (const w of map.words) await page.locator(`[data-testid=vocab-write][data-word="${w.word}"]`).getByRole("textbox").fill(w.word === "actor" ? "acter" : w.word);
  await shot("m5-gap");
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByTestId("vocab-score")).toContainText(`đúng ${map.words.length - 1}/${map.words.length} từ`);
  await expect(page.getByTestId("vocab-score")).toContainText("Hẹn em ôn lại");
  await noOverflow();
  await shot("m6-result");
  await page.getByTestId("back-link").click();
  await expect(page.getByText(`Đã học 1/${family.length} sơ đồ`)).toBeVisible();
  await expect(page.locator('[data-testid=map-link][href$="/act"]')).toContainText("Ôn lại ngày");

  // Chữ không tràn khỏi ô ở sơ đồ có từ dài
  for (const slug of ["environment", "communicate", "photograph", "disappoint"]) {
    await page.goto(`/student/vocab/so-do/${slug}`);
    await expect(page.getByTestId("map-node").first()).toBeVisible();
    expect(await page.getByTestId("map-node").evaluateAll((els) => els.filter((e) => e.scrollWidth > e.clientWidth + 1).length), slug).toBe(0);
    await noOverflow();
    await shot(`m7-${slug}`);
  }
});
