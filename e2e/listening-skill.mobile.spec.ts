import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { CODE, hideSet, ID, publishSet } from "./listening-helpers";

test.beforeAll(async ({ browser }) => publishSet(browser));
test.afterAll(async () => { await hideSet(); });

test("mục Kĩ năng nghe song song 4 kĩ năng: dẫn tới luyện 6 bước, Bộ đề giữ nguyên, khối chưa có bài nghe thì ẩn", async ({ page }) => {
  const shot = (name: string) => (process.env.LISTEN_SHOTS ? page.screenshot({ path: `${process.env.LISTEN_SHOTS}/${name}.png`, fullPage: true }) : null);
  const content = () => q("select g.title, g.transcript, g.audio_url, g.max_plays, count(x.id)::int n from exam_question_groups g join exam_sets s on s.id = g.exam_set_id join exam_questions x on x.group_id = g.id where s.code = $1 group by g.id order by g.position", [CODE]);
  const before = await content();
  await login(page, ACCOUNTS.student);
  await page.goto("/student/hsg?grade=9");
  const filter = page.getByTestId("type-filter");
  await expect(filter.getByRole("link")).toHaveText([/Phát âm/, /Kiến thức ngôn ngữ/, /Kĩ năng nghe \(2\)/, /Kĩ năng đọc/, /Kĩ năng viết/, /Bộ đề/]);
  await filter.getByRole("link", { name: /Kĩ năng nghe/ }).click();
  await expect(page).toHaveURL(/type=NGHE/);
  const section = page.getByTestId("type-section-NGHE");
  await expect(section.getByRole("heading", { level: 2 })).toContainText("2 bài");
  await expect(section.getByTestId("listening-kind")).toHaveCount(2);
  await expect(section).toContainText("Bộ đề 3");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await expect(section).toContainText("nên thi trước");
  await shot("skill-390");
  await page.setViewportSize({ width: 1280, height: 800 });
  await shot("skill-1280");
  await page.setViewportSize({ width: 390, height: 844 });
  await section.getByTestId(`listening-skill-${ID}`).getByRole("link").click();
  await expect(page.getByTestId("listening-coach")).toBeVisible();

  await page.getByRole("link", { name: "Kĩ năng nghe", exact: true }).click();
  await expect(page).toHaveURL(/hsg\?grade=9&type=NGHE/);

  // Đang thi dở đề: cả hai bài nghe của đề đó khóa; bấm vào là về đúng bài thi đang dở, ở cả hai trang
  const [lock] = await q<{ id: string }>("insert into exam_attempts (user_id, exam_set_id, deadline_at) select u.id, s.id, now() + interval '1 hour' from users u, exam_sets s where u.email = $1 and s.code = $2 returning id", [ACCOUNTS.student, CODE]);
  try {
    await page.goto("/student/hsg?grade=all&type=NGHE");
    await expect(section.locator('[data-locked="true"]')).toHaveCount(2);
    await expect(section.locator('a[href^="/student/listening/HSG"]')).toHaveCount(0);
    await expect(section.locator('[data-locked="true"]').first()).toContainText("Em đang thi dở đề này. Nộp bài xong sẽ luyện được.");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
    if (process.env.LISTEN_SHOTS) await section.getByTestId("listening-kind").first().screenshot({ path: `${process.env.LISTEN_SHOTS}/lock-skill.png` });
    await section.locator('[data-locked="true"]').first().click();
    await expect(page).toHaveURL(new RegExp(`/exam/${lock.id}$`));
    await page.goto("/student/listening?lop=9");
    await expect(page.locator('[data-locked="true"]')).toHaveCount(2);
    if (process.env.LISTEN_SHOTS) await page.getByTestId("listening-set").first().screenshot({ path: `${process.env.LISTEN_SHOTS}/lock-hub.png` });
    await page.locator('[data-locked="true"]').first().click();
    await expect(page).toHaveURL(new RegExp(`/exam/${lock.id}$`));
  } finally {
    await q("delete from exam_attempts where id = $1", [lock.id]);
  }

  // Xem và luyện không làm đổi phần Nghe trong Bộ đề
  expect(await content()).toEqual(before);

  // Khối chưa có bài nghe: không có nút, mở dạng khác chứ không hiện trang trống
  await page.goto("/student/hsg?grade=6&type=NGHE");
  await expect(filter).not.toContainText("Kĩ năng nghe");
  await expect(filter.locator('[aria-current="true"]')).toHaveCount(1);
  await expect(page.getByTestId("exam-list")).toBeVisible();
});
