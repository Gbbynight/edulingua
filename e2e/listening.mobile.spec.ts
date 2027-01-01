import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { audio, CLIPS, hideSet, ID, publishSet, QUESTIONS, skipToEnd, watchAudio } from "./listening-helpers";

test.beforeAll(async ({ browser }) => publishSet(browser));
test.afterAll(async () => { await hideSet(); });

test("luyện nghe 6 bước: nghe thử, kèm lời, nghe lại, chép, đổi tốc độ, nghe lại đúng hạn", async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const shot = (name: string, fullPage = false) => (process.env.LISTEN_SHOTS ? page.screenshot({ path: `${process.env.LISTEN_SHOTS}/${name}.png`, fullPage }) : null);
  const noOverflow = async () => expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  const step = (name: string) => page.getByRole("list", { name: "Sáu bước luyện nghe" }).getByRole("button", { name });
  await watchAudio(page);
  await login(page, ACCOUNTS.student);
  await page.goto("/student/practice");
  await page.getByRole("link", { name: /Luyện nghe 6 bước/ }).click();
  await expect(page.getByTestId("listening-set")).toHaveCount(1);
  await noOverflow();
  await shot("1-hub", true);
  await page.getByRole("link", { name: "Cách luyện nghe" }).click();
  await expect(page.getByTestId("listening-guide")).toBeVisible();
  await noOverflow();
  await shot("2-guide", true);
  await page.goBack();
  await page.getByTestId(`listening-${ID}`).getByRole("link").click();

  // Bước 1: bước sau còn khóa, lời bài nghe chưa có trong trang; nghe tối đa hai lần
  const quiz = page.getByTestId("listening-test");
  await expect(quiz).toBeVisible();
  await expect(step("Nghe kèm lời")).toBeDisabled();
  expect(await page.content()).not.toContain("three in the morning");
  await noOverflow();
  await shot("3-test", true);
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "chưa trả lời câu nào" })).toBeVisible();
  for (const n of [1, 2]) {
    await page.getByRole("button", { name: `Nghe lần ${n}` }).click();
    await skipToEnd(page);
  }
  await expect(page.getByRole("button", { name: "Đã nghe đủ hai lần" })).toBeDisabled();
  for (const [i, x] of QUESTIONS.entries()) {
    if (i === 4) break;
    await page.getByTestId("listening-question").nth(i).getByRole("radio").nth(i === 0 ? (x.correctIndex + 1) % 4 : x.correctIndex).check();
  }
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "còn 1 câu" })).toBeVisible();
  await step("Nghe thử").click(); // chạm nhầm bước đang học: câu đã chọn vẫn còn
  await expect(page.getByTestId("listening-question").nth(1).getByRole("radio").nth(QUESTIONS[1].correctIndex)).toBeChecked();
  await page.getByRole("button", { name: "Nộp luôn" }).click();
  await expect(page.getByTestId("listening-score")).toContainText("Em đúng 3/5 câu");
  await expect(page.getByTestId("listening-question").first()).toHaveAttribute("data-correct", "false");
  await noOverflow();
  await shot("4-result", true);

  // Bước 2: nghe riêng một câu thì dừng đúng cuối câu; câu đang phát được tô
  await page.getByRole("button", { name: "Sang bước Nghe kèm lời" }).click();
  const lines = page.getByTestId("listening-line");
  await expect(lines).toHaveCount(CLIPS.length);
  await page.getByText("Xem lại đáp án (3/5)").click();
  await expect(page.getByTestId("answer-review")).toContainText("He doesn't have to share a room");
  await page.getByText("Xem lại đáp án (3/5)").click();
  await page.getByRole("button", { name: "Nghe câu 3", exact: true }).click();
  await expect(lines.nth(2)).toHaveAttribute("data-on", "true");
  await expect(lines.nth(2)).not.toHaveAttribute("data-on", "true", { timeout: 15_000 });
  const a = (await audio(page))!;
  expect(a.paused).toBe(true);
  expect(Math.abs(a.t - CLIPS[2][3])).toBeLessThan(0.15);
  await page.getByRole("button", { name: "Nghe cả bài" }).click();
  await expect(lines.nth(0)).toHaveAttribute("data-on", "true");
  // Đang phát cả bài mà bấm nghe câu khác thì chuyển ngay sang câu đó
  await expect.poll(async () => (await audio(page))!.t).toBeGreaterThan(0.8);
  await page.getByRole("button", { name: "Nghe câu 7", exact: true }).click();
  await page.waitForTimeout(400);
  await expect(lines.nth(6)).toHaveAttribute("data-on", "true");
  expect((await audio(page))!.paused).toBe(false);
  await page.getByRole("button", { name: "Nghe cả bài" }).click();
  await shot("5-text");
  await page.getByRole("button", { name: "Dừng" }).click();
  await lines.nth(0).getByRole("button").nth(3).click();
  await expect(page.getByTestId("word-popup")).toBeVisible();
  await shot("6-word");
  await page.keyboard.press("Escape");
  // Dạng biến đổi ra từ gốc kèm ghi chú; từ ngoài từ điển Oxford lấy ở bảng nghĩa bổ sung (không có nút lưu sổ tay); tên riêng được báo rõ
  const popup = page.getByTestId("word-popup");
  const tap = async (line: number, word: string, texts: string[]) => {
    await lines.nth(line).getByRole("button", { name: word, exact: true }).click();
    for (const t of texts) await expect(popup).toContainText(t);
    await noOverflow();
    await shot(`6-word-${word.replace(/\W/g, "")}`);
    await page.keyboard.press("Escape");
    await expect(popup).toHaveCount(0);
  };
  await tap(1, "bigger", ["big", "so sánh hơn của “big”", "Lưu sổ tay"]);
  await tap(3, "bakery", ["/ˈbeɪkəri/", "tiệm bánh"]);
  await tap(3, "it's", ["đại từ", "Lưu sổ tay"]);
  await tap(18, "stay", ["ở lại"]);
  await tap(0, "Sam!", ["Tên riêng trong bài"]);
  await noOverflow();
  await page.getByRole("button", { name: "Sang bước Nghe lại" }).click();

  // Bước 3: chữ ẩn cho tới khi em mở; câu chưa nghe ra sẽ được chép ở bước 4
  const blind = page.getByTestId("blind-line");
  await expect(blind.nth(1)).not.toContainText(CLIPS[1][1]);
  for (const i of [0, 1]) {
    await page.getByRole("button", { name: `Hiện chữ câu ${i + 1}`, exact: true }).click();
    await expect(blind.nth(i)).toContainText(CLIPS[i][1]);
    await blind.nth(i).getByRole("button", { name: i === 0 ? "Nghe ra rồi" : "Chưa nghe ra" }).click();
  }
  await expect(page.getByTestId("heard-count")).toContainText("Nghe ra 1, chưa ra 1");
  await noOverflow();
  await shot("7-blind");
  await page.getByRole("button", { name: "Sang bước Chép, nói theo" }).click();

  // Bước 4
  const dictation = page.getByTestId("listening-dictation");
  await expect(dictation.getByRole("button", { name: "Ghi giọng em" })).toBeVisible();
  await noOverflow();
  await shot("8-mic", true);
  for (let i = 0; i < 5; i++) {
    const sentence = (await dictation.getAttribute("data-sentence"))!;
    if (i === 0) {
      expect(sentence).toBe(CLIPS[1][1]);
      await dictation.getByRole("button", { name: "Nghe chậm" }).click();
      await expect.poll(async () => (await audio(page))?.rate).toBe(0.75);
      await dictation.getByRole("textbox").fill(sentence.split(" ").slice(1).join(" "));
      await dictation.getByRole("button", { name: "Kiểm tra" }).click();
      await expect(dictation).toContainText("Từ tô đỏ");
      await expect(page.getByTestId("say-along")).toBeVisible();
      await noOverflow();
      await shot("8-dictation", true);
      await dictation.getByRole("button", { name: "Chép lại" }).click();
    }
    await dictation.getByRole("textbox").fill(sentence.toLowerCase());
    await dictation.getByRole("textbox").press("Enter");
    await expect(dictation).toContainText("Em chép đúng cả câu");
    await dictation.getByRole("button", { name: "Tiếp" }).click();
  }
  await page.getByRole("button", { name: "Sang bước Đổi tốc độ" }).click();

  // Bước 5: nghe hết mới được đánh dấu
  const slow = page.getByTestId("speed-row").first();
  await slow.getByRole("button").click();
  await expect.poll(async () => (await audio(page))?.rate).toBe(0.75);
  await expect(slow).not.toContainText("Đã nghe hết");
  await skipToEnd(page);
  await expect(slow).toContainText("Đã nghe hết");
  await noOverflow();
  await shot("9-speed");
  await page.getByRole("button", { name: "Sang bước Nghe cách ngày" }).click();
  await expect(page.getByTestId("listening-later")).toContainText("Hẹn em nghe lại bài này vào ngày");
  await noOverflow();
  await shot("10-later");

  // Đến hạn: danh sách nhắc, vào thẳng bước 6, nộp xong vẫn thấy kết quả
  await q("update learning_activities set activity_date = activity_date - 2 where kind = 'listening.test'");
  await page.goto("/student/listening");
  await page.getByTestId("listening-due").getByRole("link").click();
  await expect(step("Nghe cách ngày")).toHaveAttribute("aria-current", "step");
  await expect(page.getByText("Hôm nay đến hạn nghe lại")).toBeVisible();
  for (const [i, x] of QUESTIONS.entries()) await page.getByTestId("listening-question").nth(i).getByRole("radio").nth(x.correctIndex).check();
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByTestId("listening-score")).toContainText("Em đúng 5/5 câu");
  await expect(page.getByTestId("listening-score")).toContainText("Hẹn em nghe lại");
  await shot("11-review");
  await page.getByRole("link", { name: "Về danh sách bài nghe" }).click();
  await expect(page.getByTestId("listening-due")).toHaveCount(0);
  await expect(page.getByTestId(`listening-${ID}`)).toContainText("Cao nhất 5/5 câu");
  await shot("12-hub-done");
  expect(errors).toEqual([]);
});
