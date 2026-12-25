import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";

/** v0.11.0 – Khám phá Xứ Lạng: học sinh khám phá, nộp bài nói; giáo viên chấm; hộ chiếu đóng dấu theo dữ liệu thật. */
const SLUG = "ls-a-bowl-of-grass-jelly";

test.beforeAll(async () => {
  await q(`delete from tour_guide_talks where story_id = (select id from stories where slug = $1)`, [SLUG]);
  // Bài địa phương nạp ở trạng thái CHỜ DUYỆT; xuất bản bằng luồng duyệt Kho truyện (đã kiểm thử riêng) – ở đây đặt trực tiếp
  await q(`update stories set status = 'PUBLISHED', rights_confirmed = true where slug = $1`, [SLUG]);
});
test.afterAll(async () => {
  await q(`update stories set status = 'IN_REVIEW' where slug = $1`, [SLUG]);
});

test("học sinh: lối vào → sơ đồ → chặng → nộp bài nói; giáo viên chấm; hộ chiếu có dấu Hướng dẫn viên", async ({ page, browser }) => {
  test.setTimeout(90_000);
  await login(page, ACCOUNTS.student);
  await page.goto("/student");
  // Lối vào trên trang chủ mở ứng dụng Xứ Lạng riêng ở tab mới; trang cũ vẫn giữ để giáo viên chấm bài đã nộp
  await expect(page.getByTestId("discover-entry")).toHaveAttribute("href", /^https:\/\/discover-langson-ai\.vercel\.app/);
  await expect(page.getByTestId("discover-entry")).toHaveAttribute("target", "_blank");
  await expect(page.getByTestId("discover-entry")).toHaveAttribute("rel", /noopener/);
  // Thanh điều hướng máy tính: mục Xứ Lạng cũng mở ứng dụng riêng
  const navXl = page.getByRole("navigation", { name: "Điều hướng chính" }).getByRole("link", { name: /Xứ Lạng/ });
  if (await navXl.isVisible()) {
    await expect(navXl).toHaveAttribute("href", /^https:\/\/discover-langson-ai\.vercel\.app/);
    await expect(navXl).toHaveAttribute("target", "_blank");
    await expect(navXl).toHaveAttribute("rel", /noopener/);
  }
  // Các chặng cũ vẫn vào được từ Thư viện
  await page.goto("/student/library");
  await expect(page.getByRole("link", { name: /Chặng Xứ Lạng trong EduLingua/ })).toHaveAttribute("href", "/student/discover-lang-son");
  await page.goto("/student/discover-lang-son");
  await expect(page.getByRole("heading", { level: 1, name: "Discover Lang Son" })).toBeVisible();
  // Chỉ bài đã xuất bản hiện ra (4 bài còn chờ duyệt không có)
  await expect(page.getByTestId("map-point")).toHaveCount(1);
  await expect(page.getByTestId("passport-stamps")).toHaveText("0/2");

  await page.getByTestId("discover-card").first().click();
  await expect(page).toHaveURL(new RegExp(`/student/discover-lang-son/${SLUG}$`));
  await expect(page.getByTestId("lesson-sources")).toContainText("nntm.langson.gov.vn");
  await expect(page.getByTestId("lesson-words").getByRole("link", { name: "harvest" })).toHaveAttribute("href", "/student/dictionary?q=harvest");

  // Đọc & nghe dùng trình đọc truyện chung, có đường quay về chặng
  await page.getByTestId("go-read").click();
  await expect(page.getByTestId("story-title")).toHaveText("A Bowl of Grass Jelly");
  await page.getByTestId("back-discover").click();

  // Em là hướng dẫn viên: bài mẫu, ghi âm (micro giả lập), nộp
  const guide = page.getByTestId("tour-guide");
  await guide.getByTestId("show-model").click();
  await expect(guide.getByTestId("model-talk")).toContainText("grass jelly");
  await guide.getByTestId("talk-record").click();
  const stop = guide.getByTestId("talk-stop");
  await expect(stop).toBeVisible();
  await expect.poll(async () => Number(((await stop.innerText()).match(/\((\d+)s\)/) ?? [])[1] ?? 0), { timeout: 15_000 }).toBeGreaterThanOrEqual(6);
  await stop.click();
  await expect(guide.getByTestId("talk-preview")).toBeVisible();
  await guide.getByTestId("talk-submit").click();
  await expect(guide.getByTestId("talk-msg")).toContainText("Đã nộp");
  await expect(guide.getByTestId("talk-item")).toHaveCount(1);
  await expect(guide.getByTestId("talk-item")).toContainText("Chờ chấm");
  await page.goto("/student/discover-lang-son");
  await expect(page.getByTestId(`stop-${SLUG}`)).toContainText("chờ thầy cô chấm");
  await expect(page.getByTestId("passport-stamps")).toHaveText("0/2"); // nộp chưa chấm: chưa có dấu

  // Giáo viên phụ trách chấm rubric
  const tctx = await browser.newContext();
  const t = await tctx.newPage();
  await login(t, ACCOUNTS.teacher);
  await t.getByRole("link", { name: "Xứ Lạng" }).first().click();
  const item = t.getByTestId("staff-talk").first();
  await expect(item).toContainText("Chờ chấm");
  for (const k of ["content", "vocabulary", "grammar", "pronunciation", "fluency"]) await item.getByTestId(`rubric-${k}`).selectOption("4");
  await item.getByTestId("talk-comment").fill("Giới thiệu tự tin, rõ ràng.");
  await item.getByTestId("talk-save").click();
  await expect(item.getByTestId("staff-talk-status")).toHaveText("Đã chấm 20/25");
  const xlsx = await t.request.get("/api/v1/discover/talks/export");
  expect(xlsx.status()).toBe(200);
  expect(xlsx.headers()["content-type"]).toContain("spreadsheetml");
  await tctx.close();

  // Giáo viên lớp khác không thấy bài nói này
  const t2ctx = await browser.newContext();
  const t2 = await t2ctx.newPage();
  await login(t2, ACCOUNTS.teacher2);
  await t2.goto("/teacher/discover-lang-son");
  await expect(t2.getByTestId("no-talks")).toBeVisible();
  await t2ctx.close();

  await page.reload();
  await expect(page.getByTestId(`stop-${SLUG}`)).toContainText("✓ Hướng dẫn viên");
  await expect(page.getByTestId("passport-stamps")).toHaveText("1/2");
  await page.goto(`/student/discover-lang-son/${SLUG}`);
  await expect(page.getByTestId("talk-item")).toContainText("Đã chấm: 20/25");
  await expect(page.getByTestId("talk-item")).toContainText("Giới thiệu tự tin");
});

test("phân quyền: học sinh không vào trang giáo viên, không nghe bài của bạn; bài chưa xuất bản → không tìm thấy", async ({ page }) => {
  const [talk] = await q<{ id: string }>(`select t.id from tour_guide_talks t join stories s on s.id = t.story_id where s.slug = $1 limit 1`, [SLUG]);
  await login(page, ACCOUNTS.student2);
  await page.goto("/teacher/discover-lang-son");
  expect(page.url()).not.toContain("/teacher/discover-lang-son");
  if (talk) expect((await page.request.get(`/api/v1/discover/talks/${talk.id}/audio`)).status()).toBe(404);
  // Trang có loading (streaming) nên mã HTTP vẫn 200 – kiểm tra nội dung "Không tìm thấy" và không lộ bài
  await page.goto("/student/discover-lang-son/ls-more-than-a-song");
  await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
  await expect(page.getByText("More Than a Song")).toHaveCount(0);
});

test("mất mạng khi nộp bài nói: bản ghi không mất, tải lại trang vẫn còn, có mạng nộp lại được (một bài duy nhất)", async ({ page, context }) => {
  test.setTimeout(90_000);
  await q(`update stories set status = 'PUBLISHED', rights_confirmed = true where slug = $1`, [SLUG]);
  const count = async () => Number((await q<{ n: number }>(`select count(*)::int n from tour_guide_talks t join stories s on s.id = t.story_id join users u on u.id = t.user_id where s.slug = $1 and u.email = $2`, [SLUG, ACCOUNTS.student]))[0].n);
  const before = await count();
  await login(page, ACCOUNTS.student);
  await page.goto(`/student/discover-lang-son/${SLUG}`);
  const guide = page.getByTestId("tour-guide");
  await guide.getByTestId("talk-record").click();
  const stop = guide.getByTestId("talk-stop");
  await expect.poll(async () => Number(((await stop.innerText()).match(/\((\d+)s\)/) ?? [])[1] ?? 0), { timeout: 15_000 }).toBeGreaterThanOrEqual(6);
  await stop.click();
  await expect(guide.getByTestId("talk-preview")).toBeVisible();
  await context.setOffline(true);
  await guide.getByTestId("talk-submit").click();
  await expect(guide.getByTestId("talk-msg")).toContainText("giữ trên máy", { timeout: 30_000 });
  await context.setOffline(false);
  expect(await count()).toBe(before);
  await page.reload();
  await expect(page.getByTestId("talk-restored")).toBeVisible();
  await page.getByTestId("talk-submit").click();
  await expect(page.getByTestId("talk-msg")).toContainText("Đã nộp");
  await expect.poll(count).toBe(before + 1);
  await page.reload();
  await expect(page.getByTestId("talk-restored")).toHaveCount(0);
});
