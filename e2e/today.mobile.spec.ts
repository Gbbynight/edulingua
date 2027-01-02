import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { overflowing } from "./overflow-helpers";

// Học sinh riêng: tên gọi dài, kĩ năng Đọc yếu → việc đầu tiên là một truyện có lời giải thích dài
const EMAIL = "hs.homnay@edulingua.local";
const ME = `(select id from users where email = '${EMAIL}')`;
const clean = () => q("delete from users where email = $1", [EMAIL]);
test.beforeAll(async () => {
  await clean();
  await q("insert into users (email, password_hash, full_name, role, grade, consent_accepted_at) select $1, password_hash, 'Nghiêm Thị Khánh Phương', role, 7, consent_accepted_at from users where email = $2", [EMAIL, ACCOUNTS.student2]);
  await q(`insert into placement_attempts (user_id, source_code, test, status, submitted_at, profile) select ${ME}, 'E2E', '{"items":[]}', 'SUBMITTED', now(), '{"gradeLevel":7,"vocabLevel":"A2","skills":[{"skill":"READING","correct":1,"total":5,"percent":20,"band":"WEAK"}]}'`);
  await q(`insert into mistake_entries (user_id, question_id, wrong_count, synced_wrong_count) select ${ME}, x.id, 1, 1 from exam_questions x join exam_sets s on s.id = x.exam_set_id where s.status in ('PUBLISHED', 'IN_REVIEW') and x.type = 'MCQ' limit 30`);
});
test.afterAll(clean);

test("Hôm nay: nút chính hiện trọn, không đè lời chào, không tràn ở mọi cỡ màn hình", async ({ page }) => {
  await login(page, EMAIL);
  for (const w of [320, 390, 768, 1024, 1280, 1440, 1900]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.goto("/student");
    expect(await overflowing(page, w), `@${w}`).toEqual([]);
    const box = async (id: string) => (await page.getByTestId(id).boundingBox())!;
    const [card, cta, level] = [await box("next-card"), await box("next-cta"), await box("level-chip")];
    const hero = (await page.locator("section[aria-labelledby=hello]").boundingBox())!;
    expect(card.y, `thẻ đè lời chào @${w}`).toBeGreaterThanOrEqual(level.y + level.height);
    expect(cta.y + cta.height, `nút bị cắt @${w}`).toBeLessThanOrEqual(hero.y + hero.height);
    if (process.env.LISTEN_SHOTS) await page.screenshot({ path: `${process.env.LISTEN_SHOTS}/today-${w}.png`, fullPage: true });
  }
});

test("Hôm nay: chọn 5, 10, 20 câu để ôn; có bảng kĩ năng, lịch tuần, bốn chặng", async ({ page }) => {
  await login(page, EMAIL);
  await page.goto("/student");
  await expect(page.getByTestId("skill-progress")).toBeVisible();
  await expect(page.getByTestId("week-card").getByRole("listitem")).toHaveCount(7);
  await expect(page.getByTestId("journey-strip")).toContainText("1/4 chặng");
  await expect(page.getByTestId("strip-badges")).toHaveText("0/6 huy hiệu");
  const card = page.getByTestId("review-today");
  await expect(card.getByTestId("review-start")).toHaveText("Ôn 10 câu");
  await expect(card.getByRole("link", { name: "Ôn 20 câu" })).toHaveAttribute("href", "/student/review/session?n=20");
  await card.getByRole("link", { name: "Ôn 5 câu" }).click();
  await expect(page.getByTestId("review-progress")).toContainText("1/5");
});
