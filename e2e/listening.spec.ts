import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { audio, hideSet, ID, publishSet, QUESTIONS, watchAudio } from "./listening-helpers";

test.beforeAll(async ({ browser }) => publishSet(browser));
test.afterAll(async () => { await hideSet(); });

test("luyện nghe trên máy tính: mạng lỗi thì báo, không mất lượt; điền từ; ghi giọng chỉ trên máy", async ({ page }) => {
  const shot = (name: string) => (process.env.LISTEN_SHOTS ? page.screenshot({ path: `${process.env.LISTEN_SHOTS}/${name}.png`, fullPage: true }) : null);
  await watchAudio(page);
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/listening");
  await shot("d1-hub");
  await page.goto(`/student/listening/${ID}`);
  await page.route("**/audio/hsg9/*.mp3", (r) => r.abort());
  await page.getByRole("button", { name: "Nghe lần 1" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Không phát được bài nghe" })).toBeVisible();
  await page.unroute("**/audio/hsg9/*.mp3");
  await page.getByRole("button", { name: "Nghe lần 1" }).click();
  await expect(page.getByRole("button", { name: "Đang phát" })).toBeVisible();
  await expect(page.getByRole("alert").filter({ hasText: "Không phát được" })).toHaveCount(0);
  await page.getByTestId("listening-question").first().getByRole("radio").nth(QUESTIONS[0].correctIndex).check();
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await page.getByRole("button", { name: "Nộp luôn" }).click();
  await expect(page.getByTestId("listening-score")).toContainText("1/5");
  await page.getByRole("button", { name: /Bước 2/ }).click();
  await shot("d2-text");

  const uploads: string[] = [];
  page.on("request", (r) => { if (r.method() === "POST") uploads.push(r.url()); });
  await page.getByRole("button", { name: /Bước 4/ }).click();
  const d = page.getByTestId("listening-dictation");
  // Micro có ngay từ đầu bước, chưa cần chép xong; bản ghi còn nguyên sau khi kiểm tra câu chép
  const voice = page.getByTestId("my-voice");
  await d.getByRole("button", { name: "Ghi giọng em" }).click();
  await expect(page.getByTestId("mic-live")).toContainText(/[1-9]\d*\/20 giây/);
  await shot("d2-mic");
  await d.getByRole("button", { name: "Dừng ghi" }).click();
  await expect(voice).toBeVisible();
  await d.getByRole("textbox").fill((await d.getAttribute("data-sentence"))!);
  await d.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(voice).toBeVisible();
  // Đang ghi mà bấm nghe câu thì tự dừng ghi, không thu lẫn tiếng mẫu
  await d.getByRole("button", { name: "Ghi lại" }).click();
  await expect(page.getByTestId("mic-live")).toContainText(/[1-9]\d*\/20 giây/);
  await d.getByRole("button", { name: "Nghe câu" }).click();
  await expect(page.getByTestId("mic-live")).toHaveCount(0);
  await expect(voice).toBeVisible();
  // Bấm nghe câu trong lúc micro còn đang mở: bắt đầu ghi thì tiếng mẫu phải tắt
  await page.evaluate(() => { const m = navigator.mediaDevices, real = m.getUserMedia.bind(m); m.getUserMedia = async (c) => { await new Promise((r) => setTimeout(r, 700)); return real(c); }; });
  await d.getByRole("button", { name: "Ghi lại" }).click();
  await d.getByRole("button", { name: "Nghe câu" }).click();
  await expect(page.getByTestId("mic-live")).toBeVisible();
  expect((await audio(page))!.paused).toBe(true);
  await expect(page.getByTestId("mic-live")).toContainText(/[1-9]\d*\/20 giây/);
  await d.getByRole("button", { name: "Dừng ghi" }).click();
  await expect(voice).toBeVisible();
  // Khung ghi âm vừa màn hình điện thoại 390 px
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await d.getByRole("button", { name: "Ghi lại" }).click();
  await expect(page.getByTestId("mic-live")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await shot("d2-mic-390");
  await page.setViewportSize({ width: 1280, height: 720 });
  // Sang câu khác thì bỏ bản ghi cũ
  await d.getByRole("button", { name: "Tiếp" }).click();
  await expect(voice).toHaveCount(0);
  expect(uploads).toEqual([]);

  // Bài điền từ
  await page.goto(`/student/listening/${ID.replace(/1$/, "2")}`);
  await expect(page.getByTestId("listening-question")).toHaveCount(6);
  await page.getByTestId("listening-question").first().getByRole("textbox").fill("zzz");
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await page.getByRole("button", { name: "Nộp luôn" }).click();
  await expect(page.getByTestId("listening-score")).toContainText("0/6");
  await shot("d3-fill");
});
