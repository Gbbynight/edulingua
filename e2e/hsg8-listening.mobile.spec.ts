import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { q } from "./db";
import { ACCOUNTS, login } from "./helpers";
import { hideSet, publishSet } from "./listening-helpers";

// Phần Nghe lớp 8 có ở hai nơi: trong Bộ đề và ở mục Kĩ năng nghe. Đề đã phát hành từ trước thì thêm được mà câu cũ giữ nguyên.
const CODE = "HSG8-BD02";
const full = JSON.parse(readFileSync(`content/hsg8/${CODE}.json`, "utf8"));
const written = { ...full, durationMinutes: 75, groups: full.groups.filter((g: { part: string }) => g.part !== "LISTENING").map((g: { title: string }, i: number) => ({ ...g, title: g.title.replace(/^Bài \d+/, `Bài ${i + 1}`) })) };
const clean = () => q("delete from exam_sets where code = $1", [CODE]);

test.beforeAll(async ({ browser }) => { await clean(); await publishSet(browser); });
test.afterAll(async () => { await clean(); await hideSet(); });

test("Bộ đề lớp 8: thêm phần Nghe, làm trong đề và luyện ở mục Kĩ năng nghe", async ({ page, browser }) => {
  test.setTimeout(150_000);
  const shot = async (p: typeof page, name: string) => { if (process.env.LISTEN_SHOTS) await p.screenshot({ path: `${process.env.LISTEN_SHOTS}/${name}.png`, fullPage: true }); };
  await login(page, ACCOUNTS.admin);
  await page.goto("/admin/hsg");
  const pick = (d: unknown) => page.getByTestId("exam-import-file").setInputFiles({ name: `${CODE}.json`, mimeType: "application/json", buffer: Buffer.from(JSON.stringify(d)) });
  await pick(written);
  await page.getByTestId("import-commit").click();
  await expect(page.getByTestId("exam-row").filter({ hasText: CODE })).toBeVisible();
  await q("update exam_sets set status = 'PUBLISHED' where code = $1", [CODE]);
  const old = () => q("select x.id, x.prompt, x.answer from exam_questions x join exam_sets s on s.id = x.exam_set_id join exam_question_groups g on g.id = x.group_id where s.code = $1 and g.part <> 'LISTENING' order by x.id", [CODE]);
  const before = await old();
  expect(before).toHaveLength(60);

  await pick(full);
  await expect(page.getByTestId("import-update-box")).toContainText("File thêm 11 câu nghe");
  await page.getByTestId("import-update").click();
  await page.getByTestId("import-update-confirm").click();
  await expect(page.getByRole("status")).toContainText("thêm 11 câu nghe");
  expect(await old()).toEqual(before);

  const student = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  const fits = async () => expect(await student.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await login(student, ACCOUNTS.student);

  // Nơi thứ nhất: mục Kĩ năng nghe lớp 8
  await student.goto("/student/hsg?grade=8&type=NGHE");
  const section = student.getByTestId("type-section-NGHE");
  await expect(section.getByRole("heading", { level: 2 })).toContainText("2 bài");
  await expect(section.getByTestId("listening-kind")).toHaveCount(2);
  await fits();
  await shot(student, "skill8");
  await section.getByTestId(`listening-skill-${CODE}-1`).getByRole("link").click();
  await expect(student.getByTestId("listening-coach")).toBeVisible();
  await fits();
  await shot(student, "coach8");

  // Trang Luyện nghe 6 bước: chọn lớp thì chỉ hiện bài của lớp đó
  await student.goto("/student/listening?lop=8");
  await expect(student.getByTestId("listening-set")).toHaveCount(1);
  await expect(student.getByTestId(`listening-${CODE}-2`)).toBeVisible();
  await fits();
  await shot(student, "hub8");
  await student.getByTestId("listening-grades").getByRole("link", { name: "Lớp 9" }).click();
  await expect(student.getByTestId(`listening-${CODE}-2`)).toHaveCount(0);
  await expect(student.getByTestId("listening-set")).toHaveCount(1);

  // Nơi thứ hai: hai bài Nghe đứng đầu Bộ đề, phát bằng file
  const r = await student.request.post(`/api/v1/exams/${CODE}/attempts`, { headers: { origin: new URL(student.url()).origin } });
  expect(r.ok(), await r.text()).toBe(true);
  await student.goto(`/exam/${(await r.json()).attemptId}`);
  const player = student.getByTestId("listening-player");
  await expect(player).toBeVisible();
  await expect(player).not.toContainText("giọng máy của trình duyệt");
  await player.getByRole("button").click();
  await expect.poll(() => player.locator("audio").evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(0.5);
  expect(await player.locator("audio").evaluate((a: HTMLAudioElement) => a.duration)).toBeGreaterThan(40);
  await fits();
  await shot(student, "exam8");
  await student.context().close();
});
