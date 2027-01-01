import { expect, test, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import type { PronunciationStage } from "../src/lib/pronunciation-lessons";
import data from "../content/pronunciation/lessons.json";

const lessons = (data as unknown as PronunciationStage[]).flatMap((s) => s.lessons);
const noOverflow = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
/** Ghi lại file được phát; fail = true: cả file lẫn giọng trình duyệt đều hỏng. */
async function captureAudio(page: Page, fail = false) {
  await page.addInitScript((bad) => {
    const played: string[] = [];
    Object.defineProperty(window, "__played", { value: played });
    HTMLMediaElement.prototype.play = function () {
      played.push(decodeURIComponent(new URL(this.src).pathname.split("/").pop()!.replace(".mp3", "")));
      if (bad) return Promise.reject(new DOMException("x", "NotSupportedError"));
      setTimeout(() => this.dispatchEvent(new Event("ended")), 10);
      return Promise.resolve();
    };
    if (bad) Object.defineProperty(window, "speechSynthesis", { value: undefined });
  }, fail);
}
const lastPlayed = (page: Page) => page.evaluate(() => (window as unknown as { __played: string[] }).__played.at(-1)!);

test("mở bài từ mục Luyện, nghe, thử tai, nộp bài và thấy kết quả ở danh sách", async ({ page }) => {
  await captureAudio(page);
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/practice");
  await page.getByRole("link", { name: /Học phát âm/ }).click();
  await expect(page.getByTestId("lesson-link")).toHaveCount(24);
  await noOverflow(page);
  await page.getByTestId("lesson-link").first().click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Bed hay bad?");
  await expect(page.getByTestId("mouth")).toHaveCount(2);
  await page.getByRole("button", { name: "Nghe chậm: bad" }).click();
  expect(await lastPlayed(page)).toBe("bad");

  await page.getByTestId("ear-start").click();
  const n = lessons[0].pairs.length;
  for (let i = 0; i < n; i++) {
    const word = await lastPlayed(page);
    // Câu đầu cố ý chọn sai
    const option = page.getByTestId("ear-option").filter(i === 0 ? { hasNotText: new RegExp(`^${word}$`) } : { hasText: new RegExp(`^${word}$`) });
    await option.click();
    await expect(page.getByTestId("ear-result")).toContainText(i === 0 ? "Chưa đúng" : "Đúng rồi");
    await expect(page.getByTestId("ear-result")).toContainText(word);
    await page.getByTestId("ear-next").click();
  }
  await expect(page.getByTestId("ear-done")).toContainText(`Em nghe đúng ${n - 1}/${n} từ`);

  const q = page.getByTestId("lesson-question");
  await expect(q).toHaveCount(lessons[0].questions.length);
  await q.nth(0).getByRole("radio").nth(lessons[0].questions[0].answer).check();
  await page.getByRole("button", { name: "Nộp bài" }).click();
  await expect(page.getByTestId("lesson-quiz").getByRole("alert")).toContainText("chưa làm");
  await page.getByRole("button", { name: "Nộp luôn" }).click();
  await expect(page.getByTestId("lesson-score")).toHaveText(`Em đúng 1/${lessons[0].questions.length} câu`);
  await expect(q.nth(0)).toHaveAttribute("data-correct", "true");
  await expect(q.nth(1).getByTestId("lesson-explain")).toContainText("Em chưa trả lời");
  await noOverflow(page);
  await page.getByRole("link", { name: "Học phát âm" }).first().click();
  await expect(page.getByTestId("lesson-link").first()).toContainText(`Tốt nhất 1/${lessons[0].questions.length}`);
});

test("không phát được tiếng: báo rõ, không tính câu đoán mò", async ({ page }) => {
  await captureAudio(page, true);
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/practice/sounds/l-r");
  await page.getByTestId("ear-start").click();
  await expect(page.getByTestId("ear-result")).toContainText("không tính");
  await page.getByTestId("ear-option").first().click({ force: true }); // nút đang khóa
  await expect(page.getByTestId("ear-result")).toContainText("không tính");
  await page.getByTestId("ear-next").click();
  await expect(page.getByTestId("ear-test")).toContainText("Câu 2/");
});

test("mọi bài mở được, không tràn ngang; ghi âm được từ có trong từ điển", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  for (const l of lessons) {
    await page.goto(`/student/practice/sounds/${l.slug}`);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(l.title);
    await noOverflow(page);
  }
  await page.goto("/student/practice/sounds/th-dh");
  await page.getByTestId("practice-entry").first().click();
  await expect(page.getByTestId("pron-practice")).toBeVisible();
});

test("giáo viên không mở được bài; chưa đăng nhập không nộp được bài; bài không có trả 404", async ({ page, request }) => {
  await login(page, ACCOUNTS.teacher);
  await page.goto("/student/practice/sounds/e-ae");
  await expect(page).toHaveURL(/\/forbidden/);
  const post = (ctx: typeof request, slug: string) => ctx.post(`/api/v1/pronunciation/${slug}`, { data: { answers: { c1: 0 } }, headers: { Origin: new URL(page.url()).origin } });
  expect((await post(request, "e-ae")).status()).toBe(401);
  await page.context().clearCookies();
  await login(page, ACCOUNTS.student2);
  expect((await post(page.request, "khong-co")).status()).toBe(404);
  expect((await page.goto("/student/practice/sounds/khong-co"))!.status()).toBe(404);
});
