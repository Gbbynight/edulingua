import { test, expect, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { overflowing } from "./overflow-helpers";

const shot = async (p: Page, name: string) => { if (process.env.LISTEN_SHOTS) await p.screenshot({ path: `${process.env.LISTEN_SHOTS}/${name}.png`, fullPage: true }); };

test("Hành trình: bốn chặng, nút việc nên làm trước, chọn lớp được nhớ", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/journey");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hành trình của em");
  await expect(page.getByTestId("journey-stages").getByRole("listitem")).toHaveCount(4);
  // Nút chính nằm trọn trong màn hình đầu của điện thoại, trên thanh điều hướng dưới
  const cta = (await page.getByTestId("journey-cta").boundingBox())!;
  const bar = (await page.getByRole("navigation", { name: "Điều hướng di động" }).boundingBox())!;
  expect(cta.y + cta.height).toBeLessThanOrEqual(bar.y);

  const grades = page.getByTestId("journey-grades");
  await grades.getByRole("button", { name: "Lớp 9" }).click();
  await expect(grades.getByRole("button", { name: "Lớp 9" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByTestId("skill-LISTENING")).toHaveAttribute("href", "/student/listening?lop=9");
  await page.reload();
  await expect(grades.getByRole("button", { name: "Lớp 9" })).toHaveAttribute("aria-pressed", "true");
  await page.getByTestId("skill-GRAMMAR").click();
  await expect(page).toHaveURL(/\/student\/grammar\?grade=9$/);
  await page.goBack();
  await grades.getByRole("button", { name: "Lớp 7" }).click();
  await page.getByTestId("skill-GRAMMAR").click();
  await expect(page).toHaveURL(/grade=7$/);
  await page.goBack();
  await expect(grades.getByRole("button", { name: "Lớp 7" })).toHaveAttribute("aria-pressed", "true");
});

// Học sinh riêng của tệp này: các bài kiểm thử khác không làm đổi số chặng
const EMAIL = "hs.hanhtrinh@edulingua.local";
const ME = `(select id from users where email = '${EMAIL}')`;
const clean = () => q("delete from users where email = $1", [EMAIL]);
const create = async () => {
  await clean();
  await q("insert into users (email, password_hash, full_name, role, grade, consent_accepted_at) select $1, password_hash, 'Hoàng Hành Trình', role, 7, consent_accepted_at from users where email = $2", [EMAIL, ACCOUNTS.student2]);
};
/** Kết quả học giả lập để đi từ chặng này sang chặng kế tiếp. */
const STEPS = [
  async () => {},
  () => q(`insert into placement_attempts (user_id, source_code, test, status, submitted_at, profile) select ${ME}, 'E2E', '{"items":[]}', 'SUBMITTED', now(), '{"gradeLevel":7,"skills":[{"skill":"LISTENING","correct":2,"total":4,"percent":50,"band":"OK"}]}'`),
  () => q(`insert into review_events (user_id, question_id, request_id, mode, given, correct) select ${ME}, id, gen_random_uuid(), 'REVIEW', 'e2e', true from exam_questions limit 30`),
  async () => {
    await q(`insert into learning_activities (user_id, module, kind, resource_ref, activity_date) select ${ME}, 'UTILITIES', k, 'e2e', current_date from unnest(array['listening.test','pronunciation.lesson','vocab.write','grammar.check','story.exercise']) k`);
    await q(`insert into learning_activities (user_id, module, kind, resource_ref, activity_date) select ${ME}, 'HSG', 'practice.answer', x.id::text, current_date from exam_questions x join exam_question_groups g on g.id = x.group_id where g.part = 'WRITING' and x.type <> 'ESSAY'`);
  },
  () => q(`insert into exam_attempts (user_id, exam_set_id, status, answers, deadline_at, submitted_at) select ${ME}, id, 'SUBMITTED', '{"e2e":"a"}', now(), now() from exam_sets limit 1`),
];

test.describe("bản đồ", () => {
  test.beforeAll(create);
  test.afterAll(clean);
  test("mọi nhãn nằm trong màn hình, không đè nhau ở từng chặng, 320–1440 px", async ({ page }) => {
    test.setTimeout(150_000);
    await login(page, EMAIL);
    for (const [step, go] of STEPS.entries()) {
      await go();
      for (const w of step === 0 ? [320, 360, 390, 430, 700, 768, 1024, 1280, 1440] : [320, 390, 768, 1280]) {
        const where = `chặng ${step} @${w}`;
        await page.setViewportSize({ width: w, height: 844 });
        await page.goto("/student/journey");
        expect(await overflowing(page, w), where).toEqual([]);
        const map = page.getByTestId(w < 768 ? "journey-map-phone" : "journey-map-wide");
        const boxes = await map.getByRole("link").evaluateAll((els) => els.flatMap((e) => Array.from(e.children).map((c) => { const r = c.getBoundingClientRect(); return { t: (c.textContent || "nút").slice(0, 20), l: r.left, r: r.right, top: r.top, b: r.bottom }; })));
        expect(boxes).toHaveLength(8);
        for (const [t, el, pad] of [["việc nên làm", page.getByTestId("journey-task"), 0], ["tiêu đề", page.getByRole("heading", { level: 1 }), 0], ["số chặng", page.getByTestId("journey-count"), 0], ["linh vật", map.locator("[data-mascot]"), 5]] as const) {
          const r = (await el.boundingBox())!;
          boxes.push({ t, l: r.x + pad, r: r.x + r.width - pad, top: r.y + pad, b: r.y + r.height - pad });
        }
        for (const [i, a] of boxes.entries()) {
          expect(a.l, `${a.t} ${where}`).toBeGreaterThanOrEqual(0);
          expect(a.r, `${a.t} ${where}`).toBeLessThanOrEqual(w);
          for (const b of boxes.slice(i + 1)) expect(a.l < b.r && b.l < a.r && a.top < b.b && b.top < a.b, `${a.t} đè ${b.t}, ${where}`).toBe(false);
        }
        await shot(page, `journey-${step}-${w}`);
      }
      const count = page.getByTestId("journey-stages").locator('[data-done="true"]');
      await expect(count).toHaveCount(step);
      await expect(page.getByTestId("badge-count")).toHaveText(`Đã nhận ${[0, 0, 1, 2, 4][step]}/6`);
    }
    await expect(page.getByTestId("journey-cta")).toHaveText("Chọn đề mới");
  });
});
