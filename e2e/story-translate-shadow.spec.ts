import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { seedSyncStory, SYNC_SLUG } from "./karaoke-helpers";

/** v0.8.8 – dịch tiếng Việt từng câu (3 chế độ), giáo viên sửa & duyệt bản dịch, luyện đọc nhại (shadowing). */
test.describe.configure({ mode: "serial" });
test.use({ launchOptions: { executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined, args: ["--autoplay-policy=no-user-gesture-required", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] } });

test("học sinh: mặc định chỉ thấy bản dịch ĐÃ DUYỆT (bản nháp bị ẩn)", async ({ page }) => {
  await q(`delete from app_settings where key = 'translations.showDrafts'`);
  await login(page, ACCOUNTS.student);
  await page.goto("/student/stories/the-gift-of-the-magi");
  await expect(page.getByTestId("no-translation")).toContainText("chưa có bản dịch tiếng Việt đã duyệt");
  await expect(page.getByTestId("translate-sentence")).toHaveCount(0);
});

test("khi quản trị viên cho phép bản tham khảo: bấm Dịch hiện nghĩa dưới câu, bấm lần nữa thu gọn; song ngữ; ghi nhớ lựa chọn", async ({ page }) => {
  await q(`insert into app_settings (key, value) values ('translations.showDrafts', 'true'::jsonb) on conflict (key) do update set value = 'true'::jsonb`);
  try {
    await login(page, ACCOUNTS.student);
    await page.goto("/student/stories/the-clever-crow");
    await expect(page.getByTestId("tr-mode-on-demand")).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByTestId("translation")).toHaveCount(0);
    const s0 = page.locator('[data-sentence="0"]');
    await s0.getByTestId("translate-sentence").click();
    await expect(s0.getByTestId("translation")).toContainText("Đó là một ngày hè nóng nực.");
    await expect(s0.getByTestId("translation")).toContainText("chưa được giáo viên duyệt");
    await s0.getByTestId("translate-sentence").click();
    await expect(page.getByTestId("translation")).toHaveCount(0);
    // Mỗi câu có 3 nút: nghe, luyện nói, dịch
    await expect(s0.getByTestId("play-sentence")).toBeVisible();
    await expect(s0.getByTestId("practice-sentence")).toBeVisible();
    await page.getByTestId("tr-mode-bilingual").click();
    await expect(page.getByTestId("translation")).toHaveCount(22);
    await page.reload();
    await expect(page.getByTestId("translation")).toHaveCount(22); // nhớ chế độ song ngữ
    await page.getByTestId("tr-mode-en").click();
    await expect(page.getByTestId("translation")).toHaveCount(0);
    await expect(page.getByTestId("translate-sentence")).toHaveCount(0);
    // Không gọi dịch lại: bản dịch có sẵn trong trang, không có yêu cầu mạng khi bấm
    await page.getByTestId("tr-mode-on-demand").click();
    const calls: string[] = [];
    page.on("request", (r) => r.url().includes("/api/") && calls.push(r.url()));
    await page.locator('[data-sentence="3"]').getByTestId("translate-sentence").click();
    await expect(page.locator('[data-sentence="3"]').getByTestId("translation")).toBeVisible();
    expect(calls.filter((u) => /translat/i.test(u))).toEqual([]);
  } finally {
    await q(`delete from app_settings where key = 'translations.showDrafts'`);
  }
});

test("giáo viên sửa & duyệt bản dịch; học sinh thấy bản đã duyệt (không còn nhãn tham khảo)", async ({ page, browser }) => {
  await login(page, ACCOUNTS.teacher);
  await page.goto("/teacher/stories");
  await page.getByTestId("story-sync-table").locator('[data-sync-story="the-clever-crow"]').getByTestId("manage-sync").click();
  await expect(page.getByTestId("speech-not-configured")).toContainText("chưa được cấu hình"); // không có nút tạo giọng giả
  const row = page.locator('[data-testid="tr-row"][data-index="0"]');
  await row.locator("textarea").fill("Hôm ấy là một ngày hè oi ả.");
  await row.getByTestId("save-approve").click();
  await expect(page.getByTestId("sync-msg")).toContainText("Đã lưu và duyệt câu 1");
  await expect(row.getByTestId("tr-status")).toHaveText("Đã duyệt");
  expect((await q<{ status: string; origin: string }>(`select t.status, t.origin from story_translations t join stories s on s.id = t.story_id where s.slug = 'the-clever-crow' and t.sentence_index = 0`))[0]).toEqual({ status: "APPROVED", origin: "teacher" });

  const ctx = await browser.newContext();
  const st = await ctx.newPage();
  await login(st, ACCOUNTS.student2);
  await st.goto("/student/stories/the-clever-crow");
  await st.locator('[data-sentence="0"]').getByTestId("translate-sentence").click();
  await expect(st.locator('[data-sentence="0"]').getByTestId("translation")).toHaveText("Hôm ấy là một ngày hè oi ả.");
  await expect(st.getByTestId("translate-sentence")).toHaveCount(1); // chỉ câu đã duyệt
  await ctx.close();
});

test("đổi văn bản gốc → bản dịch đã duyệt bị ẩn với học sinh và giáo viên phải DUYỆT LẠI", async ({ page, browser }) => {
  const [{ body }] = await q<{ body: string }>(`select body from stories where slug = 'the-clever-crow'`);
  await q(`update stories set body = replace(body, 'It was a hot summer day.', 'It was a very hot summer day.') where slug = 'the-clever-crow'`);
  try {
    const ctx = await browser.newContext();
    const st = await ctx.newPage();
    await login(st, ACCOUNTS.student2);
    await st.goto("/student/stories/the-clever-crow");
    await expect(st.getByTestId("translate-sentence")).toHaveCount(0);
    await login(page, ACCOUNTS.teacher);
    await page.goto("/teacher/stories/the-clever-crow");
    await page.getByTestId("only-todo").check();
    const row = page.locator('[data-testid="tr-row"][data-index="0"]');
    await expect(row.getByTestId("tr-status")).toHaveText("Câu gốc đã thay đổi – cần duyệt lại");
    await expect(row.getByTestId("tr-old-source")).toContainText("It was a hot summer day.");
    await row.getByTestId("approve-one").click();
    await expect(page.getByTestId("sync-msg")).toContainText("Đã duyệt lại câu 1");
    await st.reload();
    await expect(st.getByTestId("translate-sentence")).toHaveCount(1);
    await ctx.close();
  } finally {
    await q(`update stories set body = $1 where slug = 'the-clever-crow'`, [body]);
  }
});

test("luyện đọc nhại: nghe câu (lặp lại), tự dừng, đến lượt em ghi âm & nghe lại, sang câu tiếp", async ({ page }) => {
  await seedSyncStory();
  try {
    await login(page, ACCOUNTS.student2);
    await page.goto(`/student/stories/${SYNC_SLUG}`);
    await page.locator('[data-sentence="4"]').getByTestId("play-sentence").click(); // chọn câu bắt đầu
    await expect(page.locator("[data-k-active]")).toHaveAttribute("data-sentence", "4");
    await page.getByTestId("start-shadowing").click();
    const sh = page.getByTestId("shadowing");
    await expect(sh.getByTestId("shadow-text")).toHaveText("Everyone cheered.");
    await expect(sh).toHaveAttribute("data-phase", "listening");
    await expect(sh.getByTestId("shadow-status")).toContainText("lần 2/2");
    await expect(sh).toHaveAttribute("data-phase", "your-turn"); // tự dừng sau 2 lần nghe
    const audioT = await page.evaluate(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.paused);
    expect(audioT).toBe(true);
    await sh.getByTestId("start-record").click();
    await expect(sh.getByTestId("stop-record")).toBeVisible();
    await expect(sh.getByText(/Đang ghi… [1-9]/)).toBeVisible();
    await sh.getByTestId("stop-record").click();
    await expect(sh.getByTestId("my-recording")).toBeVisible(); // nghe lại giọng của em
    await expect(sh.getByTestId("ai-status")).toContainText("chưa được cấu hình"); // không có điểm giả
    await sh.getByTestId("shadow-next").click();
    await expect(sh.getByTestId("shadow-counter")).toHaveText("Câu 6/6");
    await expect(sh.getByTestId("shadow-text")).toHaveText("The light shone over the dark sea.");
    await expect(page.locator("[data-k-active]")).toHaveAttribute("data-sentence", "5");
    await sh.getByRole("button", { name: "Hoàn thành" }).click();
    await expect(page.getByTestId("shadowing")).toHaveCount(0);
  } finally {
    await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
  }
});

test("audio chưa có mốc thời gian: báo rõ, không tô sáng giả theo lời đọc", async ({ page }) => {
  await seedSyncStory();
  try {
    await q(`delete from story_audio_timings where audio_path = 'story-audio/sync-test.mp3'`);
    await login(page, ACCOUNTS.student);
    await page.goto(`/student/stories/${SYNC_SLUG}`);
    await expect(page.getByTestId("sync-mode")).toHaveAttribute("data-mode", "none");
    await expect(page.getByTestId("sync-note")).toContainText("chưa được căn mốc thời gian");
    await page.getByTestId("play-toggle").click();
    await page.waitForFunction(() => document.querySelector<HTMLAudioElement>("[data-testid=story-audio]")!.currentTime > 2);
    await expect(page.locator("[data-word][data-k]")).toHaveCount(0);
    await page.getByTestId("play-toggle").click();
  } finally {
    await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
  }
});
