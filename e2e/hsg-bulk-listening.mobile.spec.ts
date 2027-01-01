import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { q } from "./db";
import { ACCOUNTS, login } from "./helpers";

// Thêm phần Nghe cho nhiều Bộ đề đã phát hành trong một lượt; câu cũ giữ nguyên; khối 6 có mục Kĩ năng nghe (điện thoại 390px).
const CODES = ["HSG6-BD02", "HSG6-BD03"];
const read = (code: string) => JSON.parse(readFileSync(`content/hsg6/${code}.json`, "utf8"));
const file = (code: string, d: unknown) => ({ name: `${code}.json`, mimeType: "application/json", buffer: Buffer.from(JSON.stringify(d)) });
const shot = (name: string) => process.env.LISTEN_SHOTS && `${process.env.LISTEN_SHOTS}/${name}.png`;

test.afterAll(async () => { await q("delete from exam_sets where code = any($1)", [CODES]); });

test("thêm phần Nghe hàng loạt cho đề đã phát hành, rồi luyện ở mục Kĩ năng nghe lớp 6", async ({ page, browser }) => {
  test.setTimeout(180_000);
  await q("delete from exam_sets where code = any($1)", [CODES]);
  const full = CODES.map(read);
  const input = page.getByTestId("exam-import-file");
  const summary = page.getByTestId("bulk-import-summary");
  await login(page, ACCOUNTS.admin);
  await page.goto("/admin/hsg");
  await input.setInputFiles(full.map((d, i) => file(CODES[i], { ...d, groups: d.groups.filter((g: { part: string }) => g.part !== "LISTENING") })));
  await expect(summary).toContainText("sẵn sàng 2");
  await page.getByTestId("bulk-import-commit").click();
  await expect(summary).toContainText("đã nhập 2");
  await q("update exam_sets set status = 'PUBLISHED' where code = any($1)", [CODES]);
  const old = () => q("select s.code, x.id, x.prompt, x.answer from exam_questions x join exam_sets s on s.id = x.exam_set_id join exam_question_groups g on g.id = x.group_id where s.code = any($1) and g.part <> 'LISTENING' order by s.code, x.position", [CODES]);
  const before = await old();

  // Đề sai khác ở câu cũ thì không được thêm theo lượt
  const altered = structuredClone(full[1]);
  altered.groups[2].questions[0].prompt += " (sửa)";
  await input.setInputFiles([file(CODES[0], full[0]), file(CODES[1], altered)]);
  await expect(summary).toContainText("sẵn sàng 1");
  await expect(page.getByTestId("bulk-import-row").nth(1)).toContainText("Chọn riêng file này");

  await input.setInputFiles(full.map((d, i) => file(CODES[i], d)));
  await expect(summary).toContainText("sẵn sàng 2");
  await expect(page.getByTestId("bulk-import-row").first()).toContainText("Sẽ thêm 10 câu nghe");
  await page.getByTestId("bulk-import-commit").click();
  const group = page.getByTestId("bulk-import-commit-group");
  await expect(group).toContainText("Thêm phần Nghe cho 2 bộ đề đã có?");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  const s1 = shot("bulk-390"); if (s1) await page.getByTestId("bulk-import").screenshot({ path: s1 });
  expect(await q("select 1 from exam_question_groups g join exam_sets s on s.id = g.exam_set_id where s.code = any($1) and g.part = 'LISTENING'", [CODES])).toHaveLength(0); // chưa xác nhận thì chưa ghi
  // Đề thứ hai đã lưu nhưng mất phản hồi: kiểm tra lại phải nhận là đã xong
  let calls = 0;
  await page.route("**/api/v1/admin/exams/import?update=1&only=listening", async (r) => { if (++calls === 2) { await r.fetch(); await r.abort(); } else await r.continue(); });
  await page.getByTestId("bulk-import-commit-confirm").click();
  await expect(page.getByTestId("bulk-import-row").first()).toContainText("Đã thêm 10 câu nghe");
  await page.getByTestId("bulk-import-retry").click();
  await expect(summary).toContainText("đã nhập 2");
  await expect(page.getByTestId("bulk-import-commit")).toHaveCount(0);

  expect(await old()).toEqual(before);
  expect(await q("select s.code, s.status, count(*)::int n from exam_questions x join exam_sets s on s.id = x.exam_set_id join exam_question_groups g on g.id = x.group_id where s.code = any($1) and g.part = 'LISTENING' group by 1, 2 order by 1", [CODES])).toEqual(CODES.map((code) => ({ code, status: "PUBLISHED", n: 10 })));

  const student = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await login(student, ACCOUNTS.student);
  await student.goto("/student/hsg?grade=6&type=NGHE");
  const section = student.getByTestId("type-section-NGHE");
  await expect(section.getByRole("heading", { level: 2 })).toContainText("4 bài");
  await expect(section.getByTestId("listening-kind")).toHaveCount(2);
  expect(await student.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  const s2 = shot("skill6-390"); if (s2) await student.screenshot({ path: s2, fullPage: true });
  await section.getByTestId(`listening-skill-${CODES[0]}-1`).getByRole("link").click();
  await expect(student.getByTestId("listening-coach")).toBeVisible();
  const s3 = shot("coach6-390"); if (s3) await student.screenshot({ path: s3, fullPage: true });
  await student.context().close();
});
