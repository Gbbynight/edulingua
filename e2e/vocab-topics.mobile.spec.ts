import { test, expect } from "@playwright/test";
import grade6 from "../content/vocab/grade6.json";
import { ACCOUNTS, login } from "./helpers";

const group = grade6.topics[0].groups[0];

test("từ vựng theo chủ đề: học 5 bước, nộp bài, có lịch ôn, kiểm tra, có phiếu in", async ({ page }) => {
  const shot = (name: string, fullPage = false) => (process.env.VOCAB_SHOTS ? page.screenshot({ path: `${process.env.VOCAB_SHOTS}/${name}.png`, fullPage }) : null);
  const noOverflow = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await login(page, ACCOUNTS.student);
  await page.goto("/student/practice");
  await page.getByRole("link", { name: /Từ vựng theo chủ đề/ }).click();
  await expect(page.getByTestId("vocab-goal")).toContainText("Hôm nay: 0/1 nhóm");
  await page.getByRole("link", { name: "Cách học từ vựng" }).click();
  await expect(page.getByTestId("vocab-guide")).toBeVisible();
  await noOverflow();
  await shot("0-guide", true);
  await page.goBack();
  await page.getByRole("button", { name: "2 nhóm mỗi ngày" }).click();
  await expect(page.getByTestId("vocab-goal")).toContainText("Hôm nay: 0/2 nhóm");
  await expect(page.getByTestId("vocab-topic")).toHaveCount(12);
  await page.getByRole("link", { name: "Lớp 6", exact: true }).click();
  await expect(page.getByRole("list", { name: "Chủ đề lớp 6" })).toBeVisible();
  await shot("1-hub");
  await page.getByTestId("vocab-topic").first().click();
  await expect(page.getByTestId("vocab-group")).toHaveCount(3);
  await noOverflow();
  await shot("2-topic", true);
  await page.getByRole("link", { name: `Học ${group.words.length} từ` }).first().click();

  await expect(page.getByTestId("vocab-card")).toHaveCount(group.words.length);
  await noOverflow();
  await shot("3-meet");
  await page.getByRole("button", { name: "Sang bước Nhớ lại" }).click();

  // "Chưa nhớ" đưa thẻ xuống cuối hàng
  const flip = page.getByTestId("vocab-flip");
  await page.getByRole("button", { name: "Lật thẻ" }).click();
  await shot("4-recall");
  await page.getByRole("button", { name: "Chưa nhớ" }).click();
  for (const w of [...group.words.slice(1), group.words[0]]) {
    if ("image" in w) await page.getByRole("button", { name: "Xem nghĩa" }).click();
    await expect(flip).toContainText(w.meaning);
    await expect(flip).not.toContainText(w.word);
    await page.getByRole("button", { name: "Lật thẻ" }).click();
    await expect(flip).toContainText(w.word);
    await page.getByRole("button", { name: "Nhớ rồi" }).click();
  }
  await page.getByRole("button", { name: "Sang bước Luyện" }).click();

  // Chọn sai câu đầu: từ đó quay lại ở cuối
  const drill = page.getByTestId("vocab-drill");
  const firstWord = (await drill.getAttribute("data-word"))!;
  await drill.locator("div[lang=en] button").filter({ hasNotText: new RegExp(`^${firstWord}$`) }).first().click();
  await expect(drill).toContainText("Chưa đúng");
  await drill.getByRole("button", { name: "Tiếp" }).click();
  let last = "";
  for (let i = 0; i < group.words.length; i++) {
    last = (await drill.getAttribute("data-word"))!;
    if (i === 1) await shot("5-drill");
    await drill.getByRole("button", { name: last, exact: true }).click();
    await drill.getByRole("button", { name: "Tiếp" }).click();
  }
  expect(last).toBe(firstWord);
  await page.getByRole("button", { name: "Sang bước Nghe chép" }).click();

  // Chép thiếu một từ thì tô đỏ và cho chép lại
  const dictation = page.getByTestId("vocab-dictation");
  for (let i = 0; i < 3; i++) {
    const sentence = (await dictation.getAttribute("data-sentence"))!;
    if (i === 0) {
      await dictation.getByRole("textbox").fill(sentence.split(" ").slice(1).join(" "));
      await dictation.getByRole("button", { name: "Kiểm tra" }).click();
      await expect(dictation).toContainText("Từ tô đỏ");
      await shot("5b-dictation");
      await dictation.getByRole("button", { name: "Chép lại" }).click();
    }
    await dictation.getByRole("textbox").fill(sentence.toLowerCase());
    await dictation.getByRole("button", { name: "Kiểm tra" }).click();
    await expect(dictation).toContainText("Em chép đúng cả câu");
    await dictation.getByRole("button", { name: "Tiếp" }).click();
  }
  await page.getByRole("button", { name: "Sang bước Tự viết" }).click();

  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "chưa viết từ nào" })).toBeVisible();
  for (const [i, w] of group.words.entries()) await page.locator(`[data-testid=vocab-write][data-word="${w.word}"]`).getByRole("textbox").fill(i === 1 ? "compas" : ` ${w.word.toUpperCase()} `);
  await shot("6-write");
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByTestId("vocab-score")).toContainText("đúng 7/8 từ");
  await expect(page.getByTestId("vocab-score")).toContainText("Hẹn em ôn lại");
  await expect(page.locator('[data-testid=vocab-write][data-word="compass"]')).toHaveAttribute("data-correct", "false");
  await noOverflow();
  await shot("7-result");
  await page.getByTestId("back-link").click();
  await expect(page.getByTestId("vocab-group").first()).toContainText("Viết đúng nhiều nhất 7/8 từ");

  // Kiểm tra cuối chủ đề: bỏ trống phải xác nhận, giữ điểm cao nhất
  await page.getByRole("link", { name: "Vào kiểm tra" }).click();
  await page.getByRole("button", { name: "Bắt đầu" }).click();
  const rows = page.getByTestId("vocab-write");
  await expect(rows).toHaveCount(15);
  await shot("8-test");
  for (let i = 0; i < 14; i++) await rows.nth(i).getByRole("textbox").fill((await rows.nth(i).getAttribute("data-word"))!);
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "còn 1 từ" })).toBeVisible();
  await page.getByRole("button", { name: "Nộp luôn" }).click();
  await expect(page.getByTestId("vocab-score")).toContainText("Em đúng 14/15 câu. Đạt.");
  await page.getByTestId("back-link").click();
  await expect(page.getByText("Điểm cao nhất 14/15")).toBeVisible();

  await page.getByRole("link", { name: "Phiếu giấy để in" }).click();
  await expect(page.getByTestId("vocab-sheet")).toHaveCount(3);
  if (process.env.VOCAB_SHOTS) await page.pdf({ path: `${process.env.VOCAB_SHOTS}/phieu.pdf`, format: "A4", printBackground: true, margin: { top: "12mm", bottom: "12mm", left: "12mm", right: "12mm" } });
});
