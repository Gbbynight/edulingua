import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { seedSyncStory, SYNC_SLUG, type Truth } from "./karaoke-helpers";
import { parseStory } from "../src/lib/story-text";

/** v0.8.9 – Karaoke: nghe từng câu (lặp 1/2/3/5, nghỉ giữa câu), nghe lại câu, bật/tắt đổi màu, tùy chọn cá nhân theo tài khoản. */
test.describe.configure({ mode: "serial" });
test.use({ launchOptions: { executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined, args: ["--autoplay-policy=no-user-gesture-required"] } });

let truth: Truth;
test.beforeAll(async () => {
  truth = await seedSyncStory();
});
test.afterAll(async () => {
  await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
});
const audioTime = (page: import("@playwright/test").Page) => page.evaluate(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.currentTime * 1000);

test("nghe từng câu: lặp 2 lần, nghỉ 1 giây giữa câu, tự sang câu sau; ghi nhớ tùy chọn sau khi tải lại", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  await page.getByTestId("listen-sentence").click();
  await page.getByTestId("repeat-select").selectOption("2");
  await page.getByTestId("gap-select").selectOption("1");
  await expect(page.getByTestId("play-toggle")).toContainText("Nghe từng câu");
  await page.getByTestId("play-toggle").click();
  await expect(page.getByTestId("seq-info")).toHaveText("Câu 1/6 • lần 1/2");
  await expect(page.getByTestId("seq-info")).toHaveText("Câu 1/6 • nghỉ 1 giây");
  // Đang nghỉ: audio tạm dừng ở cuối câu 1
  const s = parseStory(truth.body).sentences;
  const end1 = truth.words[s[0].startWord + s[0].words.length - 1].endMs;
  expect(await page.evaluate(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.paused)).toBe(true);
  expect(await audioTime(page)).toBeGreaterThanOrEqual(end1);
  await expect(page.getByTestId("seq-info")).toHaveText("Câu 1/6 • lần 2/2");
  await expect(page.getByTestId("seq-info")).toHaveText("Câu 2/6 • lần 1/2", { timeout: 15_000 });
  await expect(page.locator("[data-k-active]")).toHaveAttribute("data-sentence", "1");
  await page.getByTestId("play-toggle").click(); // dừng
  await expect(page.getByTestId("seq-info")).toHaveCount(0);
  await page.reload();
  await expect(page.getByTestId("listen-sentence")).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("repeat-select")).toHaveValue("2");
  await expect(page.getByTestId("gap-select")).toHaveValue("1");
  // Lặp 5 lần có trong lựa chọn
  await expect(page.getByTestId("repeat-select").locator("option")).toHaveText(["1 lần", "2 lần", "3 lần", "5 lần"]);
});

test("tùy chọn là của từng tài khoản (máy dùng chung): học sinh khác thấy mặc định", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  await expect(page.getByTestId("listen-story")).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("rate-picker").locator('[data-rate="0.85"]')).toHaveAttribute("aria-pressed", "true");
});

test("nghe lại câu: phát lại đúng câu đang đọc rồi dừng; tắt đổi màu thì chữ giữ màu gốc", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto(`/student/stories/${SYNC_SLUG}`);
  const s = parseStory(truth.body).sentences;
  await page.getByTestId("play-toggle").click();
  await expect(page.locator("[data-k-active]")).toHaveAttribute("data-sentence", "1", { timeout: 15_000 });
  await page.getByTestId("play-toggle").click();
  await page.getByTestId("replay-sentence").click();
  await expect(page.getByTestId("play-toggle")).toContainText("Tạm dừng");
  await expect(page.getByTestId("play-toggle")).toContainText("Nghe đọc", { timeout: 15_000 }); // tự dừng cuối câu
  const t = await audioTime(page);
  expect(t).toBeGreaterThanOrEqual(truth.words[s[1].startWord + s[1].words.length - 1].endMs);
  expect(t).toBeLessThan(truth.words[s[2].startWord].startMs);

  await page.getByTestId("highlight-toggle").uncheck();
  await expect(page.getByTestId("story-text")).toHaveAttribute("data-highlight", "off");
  await page.getByTestId("play-toggle").click();
  await expect(page.locator('[data-k="current"]')).toHaveCount(1);
  const bg = await page.locator('[data-k="current"]').evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).toBe("rgba(0, 0, 0, 0)"); // không tô vàng
  await page.getByTestId("play-toggle").click();
  await page.reload();
  await expect(page.getByTestId("highlight-toggle")).not.toBeChecked();
  await page.getByTestId("highlight-toggle").check();
});
