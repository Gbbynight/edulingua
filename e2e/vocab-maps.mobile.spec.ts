import { test, expect } from "@playwright/test";
import family from "../content/vocab/maps/family.json";
import { ACCOUNTS, login } from "./helpers";

const map = family.find((m) => m.slug === "act")!;

test("mind map từ vựng: xem sơ đồ, điền lại, đặt vào câu, có lịch ôn", async ({ page }) => {
  test.setTimeout(120_000);
  const shot = (name: string) => (process.env.VOCAB_SHOTS ? page.screenshot({ path: `${process.env.VOCAB_SHOTS}/${name}.png` }) : null);
  const noOverflow = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await login(page, ACCOUNTS.student);
  // Vào được từ trang Luyện và từ liên kết nhỏ cuối trang Từ vựng theo chủ đề
  await page.goto("/student/vocab");
  await expect(page.getByTestId("vocab-maps-link")).toHaveAttribute("href", "/student/vocab/so-do");
  await noOverflow();
  await shot("m0-vocab");
  await page.goto("/student/practice");
  await noOverflow();
  await shot("m0-practice");
  await page.getByRole("link", { name: /Từ vựng bằng mind map/ }).click();
  await expect(page.getByTestId("back-link")).toHaveAttribute("href", "/student/practice");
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
  await expect(page.getByText(`Đã học 1/${family.length} sơ đồ từ cùng gốc`)).toBeVisible();
  await expect(page.locator('[data-testid=map-link][href$="/act"]')).toContainText("Ôn lại ngày");

  // Chữ không tràn khỏi ô ở sơ đồ có từ dài
  for (const slug of ["environment", "communicate", "photograph", "disappoint", "employ"]) {
    await page.goto(`/student/vocab/so-do/${slug}`);
    await expect(page.getByTestId("map-node").first()).toBeVisible();
    // Mỗi từ nằm gọn trên một dòng, không tràn khỏi ô, kể cả điện thoại hẹp 360px và máy tính bảng, nơi sơ đồ chia cột với thẻ nghĩa
    for (const width of [390, 360, 768, 1024]) {
      await page.setViewportSize({ width, height: 844 });
      expect(await page.getByTestId("map-word").evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().width > e.parentElement!.clientWidth || e.getBoundingClientRect().height > parseFloat(getComputedStyle(e).fontSize) * 2).map((e) => e.textContent)), `${slug} ${width}`).toEqual([]);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await noOverflow();
    await shot(`m7-${slug}`);
  }
});

test("mind map từ vựng: chưa đăng nhập, sai vai trò và sai nguồn đều bị chặn", async ({ page, request, baseURL }) => {
  const url = "/api/v1/vocab-maps/act", data = { answers: { actor: "actor" } }, headers = { origin: baseURL! };
  expect((await request.post(url, { data, headers })).status()).toBe(401);
  await login(page, ACCOUNTS.admin);
  expect((await page.request.post(url, { data, headers })).status()).toBe(403);
  await page.goto("/student/vocab/so-do/act");
  await expect(page.getByTestId("map-session")).toHaveCount(0);
  await page.context().clearCookies();
  await login(page, ACCOUNTS.student);
  expect((await page.request.post(url, { data, headers: { origin: "https://evil.example" } })).status()).toBe(403);
});
