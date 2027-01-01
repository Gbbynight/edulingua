import { test, expect, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

/** Ghi lại từ được đọc thay vì phát tiếng (máy kiểm thử không có giọng đọc). */
async function captureSpeech(page: Page) {
  await page.addInitScript(() => {
    const spoken: string[] = [];
    Object.defineProperty(window, "__spoken", { value: spoken });
    Object.defineProperty(window, "speechSynthesis", { value: { cancel() {}, getVoices: () => [], speak: (u: SpeechSynthesisUtterance) => { spoken.push(u.text); u.onend?.(new Event("end") as SpeechSynthesisEvent); } } });
  });
}
const lastSpoken = (page: Page) => page.evaluate(() => (window as unknown as { __spoken: string[] }).__spoken.at(-1));

test("bảng âm IPA: mở từ mục Luyện, xem khẩu hình, nghe từ mẫu, mở Chạm để Nói", async ({ page }) => {
  await captureSpeech(page);
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/practice");
  await page.getByRole("link", { name: /Học phát âm/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Học phát âm");
  await expect(page.getByRole("heading", { name: /^Bảng 44 âm/ })).toBeVisible();
  await expect(page.getByTestId("sound")).toHaveCount(44);
  const th = page.getByTestId("sound").filter({ hasText: "/θ/" }).first();
  await th.locator("summary").click();
  await expect(th).toContainText("đầu lưỡi giữa hai hàm răng");
  await th.getByRole("button", { name: /^1\.0x.*: think$/ }).click();
  expect(await lastSpoken(page)).toBe("think");
  await th.getByTestId("practice-entry").first().click();
  const dlg = page.getByTestId("pron-practice");
  await expect(dlg.getByTestId("ra-target")).toHaveText("think");
  await expect(dlg.getByTestId("practice-ipa")).toHaveText("/θɪŋk/");
  await expect(dlg.getByRole("button", { name: "Anh – Anh" })).toHaveAttribute("aria-pressed", "true");
});

test("cặp âm dễ nhầm: trả lời đúng, sai đều báo rõ và đếm đúng", async ({ page }) => {
  await captureSpeech(page);
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/practice/sounds#l-n");
  const card = page.locator("#l-n");
  await card.getByTestId("pair-start").click();
  await card.getByTestId("pair-option").filter({ hasText: new RegExp(`^${await lastSpoken(page)}$`) }).click();
  await expect(card.getByTestId("pair-result")).toContainText("Đúng rồi");
  await expect(card.getByTestId("pair-tally")).toContainText("Đúng 1/1");
  await card.getByTestId("pair-next").click();
  const word = await lastSpoken(page);
  await card.getByTestId("pair-option").filter({ hasNotText: new RegExp(`^${word}$`) }).click();
  await expect(card.getByTestId("pair-result")).toContainText(`Từ vừa đọc là ${word}`);
  await expect(card.getByTestId("pair-tally")).toContainText("Đúng 1/2");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
});

test("máy không đọc được tiếng Anh: báo rõ, không chấm lựa chọn đoán mò", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "speechSynthesis", { value: { cancel() {}, getVoices: () => [{ lang: "vi-VN" }], speak() {} } });
  });
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/practice/sounds");
  const card = page.locator("#th-s");
  await card.getByTestId("pair-start").click();
  await expect(card.getByRole("alert")).toContainText("Máy chưa đọc được");
  await expect(card.getByTestId("pair-option")).toHaveCount(0);
});

test("giáo viên không mở được trang của học sinh", async ({ page }) => {
  await login(page, ACCOUNTS.teacher);
  await page.goto("/student/practice/sounds");
  await expect(page).toHaveURL(/\/forbidden/);
});
