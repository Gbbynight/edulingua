import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { ensureStudent, ensureMistakes, uid, eventsOf, REVIEW_CLASS_CODE } from "./review-helpers";

/**
 * v0.13 Smart Review – luồng thật trên trình duyệt với tài khoản kiểm thử riêng (dữ liệu giả lập *@edulingua.local):
 * - học sinh chưa có câu sai: trạng thái trống ở Hôm nay và trang Smart Review;
 * - nộp bài thi trống → câu sai vào Smart Review; số liệu Hôm nay khớp CSDL;
 * - phiên ôn: không lộ đáp án trước khi nộp, phản hồi + lần ôn tiếp theo;
 * - mất mạng khi nộp: không ghi nhận, bấm lại dùng đúng mã yêu cầu → chỉ tính 1 lần;
 * - chuyển tài khoản trên cùng máy không thấy câu sai của người trước;
 * - giáo viên: gắn nhãn kiến thức, xem phân tích lớp mình; giáo viên khác bị chặn.
 */
const SR = { email: "hs.smartreview@edulingua.local", name: "Đỗ Ôn Tập" };
const EMPTY = { email: "hs.smartempty@edulingua.local", name: "Vũ Chưa Sai" };

test.beforeAll(async () => {
  await ensureStudent(SR, true);
  await ensureStudent(EMPTY, false);
});

test("học sinh chưa có câu sai: trạng thái trống có lời động viên", async ({ page }) => {
  await login(page, EMPTY.email);
  await page.goto("/student");
  await expect(page.getByTestId("review-today-empty")).toBeVisible();
  await page.goto("/student/review");
  await expect(page.getByTestId("review-empty")).toBeVisible();
  await expect(page.getByTestId("review-start")).toHaveCount(0);
});

test("câu sai từ bài thi vào Smart Review: số liệu Hôm nay khớp CSDL, tab và bộ lọc", async ({ page }) => {
  await login(page, SR.email);
  await ensureMistakes(page, SR.email);
  const [db] = await q<{ fresh: string; total: string }>(
    `select count(*) filter (where m.review_stage = 0 and m.mastered_at is null) fresh, count(*) total
     from mistake_entries m join exam_questions eq on eq.id = m.question_id join exam_sets s on s.id = eq.exam_set_id
     where m.user_id = $1 and eq.type <> 'ESSAY' and s.status <> 'ARCHIVED'`,
    [await uid(SR.email)],
  );
  expect(Number(db.total)).toBeGreaterThan(5);
  await page.goto("/student");
  const card = page.getByTestId("review-today");
  await expect(card.getByTestId("review-new")).toContainText(db.fresh);
  await expect(card.getByTestId("review-mastered")).toContainText("0");
  await expect(card.getByTestId("review-start")).toBeVisible();

  await page.goto("/student/review?tab=all");
  await expect(page.getByTestId("review-tabs").getByRole("link", { name: /Tất cả/ })).toHaveAttribute("aria-current", "page");
  await expect(page.getByTestId("review-item").first()).toBeVisible();
  // Không có đáp án trong danh sách
  const html = await page.content();
  expect(html).not.toContain("correctIndex");
  // Lọc theo nhóm kiến thức (giá trị đầu tiên có trong dữ liệu)
  const group = page.getByTestId("review-filters").locator("select[name=group]");
  const firstGroup = await group.locator("option").nth(1).getAttribute("value");
  await group.selectOption(firstGroup!);
  await page.getByTestId("review-filters").getByRole("button", { name: "Lọc" }).click();
  await expect(page).toHaveURL(new RegExp(`group=${firstGroup}`));
  await expect(page.getByTestId("review-item").first()).toBeVisible();
  await page.goto("/student/review?tab=mastered");
  await expect(page.getByTestId("review-list-empty")).toBeVisible();
});

test("phiên ôn 5 câu: chưa lộ đáp án trước khi kiểm tra, phản hồi và lần ôn tiếp theo; mất mạng không ghi nhận, bấm lại chỉ tính 1 lần", async ({ page }) => {
  test.setTimeout(90_000);
  await login(page, SR.email);
  await ensureMistakes(page, SR.email);
  await page.goto("/student/review/session?n=5");
  const session = page.getByTestId("review-session");
  await expect(session.getByTestId("review-progress")).toContainText("1/5");
  await expect(page.getByTestId("review-feedback")).toHaveCount(0);

  const answer = async () => {
    const opts = session.getByTestId("review-option");
    if (await opts.count()) await opts.first().click();
    else await session.getByTestId("review-input").fill("abc");
  };

  // Câu 1: mất mạng khi nộp
  await answer();
  const before = await eventsOf(SR.email);
  const ids: string[] = [];
  page.on("request", (r) => {
    if (r.url().endsWith("/api/v1/review/answer") && r.method() === "POST") ids.push(JSON.parse(r.postData() ?? "{}").requestId);
  });
  await page.route("**/api/v1/review/answer", (route) => route.abort("internetdisconnected"));
  await session.getByTestId("review-check").click();
  await expect(page.getByTestId("review-error")).toContainText("CHƯA được ghi");
  await expect(page.getByTestId("review-feedback")).toHaveCount(0);
  expect(await eventsOf(SR.email)).toBe(before);
  await page.unroute("**/api/v1/review/answer");
  await session.getByTestId("review-check").click();
  const fb = page.getByTestId("review-feedback");
  await expect(fb).toBeVisible();
  await expect(fb.getByTestId("review-next-time")).toBeVisible();
  expect(await eventsOf(SR.email)).toBe(before + 1);
  expect(ids.length).toBe(2);
  expect(ids[0]).toBe(ids[1]);

  // Câu 2
  await session.getByTestId("review-next").click();
  await expect(session.getByTestId("review-progress")).toContainText("2/5");
  await expect(page.getByTestId("review-feedback")).toHaveCount(0);
  await answer();
  await session.getByTestId("review-check").click();
  await expect(page.getByTestId("review-feedback")).toBeVisible();
  expect(await eventsOf(SR.email)).toBe(before + 2);
  await session.getByTestId("review-end").click();
  await expect(page.getByTestId("review-summary")).toBeVisible();
});

test("chuyển tài khoản trên cùng máy: học sinh khác không thấy câu sai của người trước", async ({ page }) => {
  await login(page, SR.email);
  await page.goto("/student/review?tab=all");
  await expect(page.getByTestId("review-item").first()).toBeVisible();
  await page.getByRole("button", { name: `Tài khoản: ${SR.name}` }).click();
  await page.getByRole("menuitem", { name: "Đăng xuất" }).click();
  await expect(page).toHaveURL(/\/login/);
  await login(page, EMPTY.email);
  await page.goto("/student/review?tab=all");
  await expect(page.getByTestId("review-item")).toHaveCount(0);
  await expect(page.getByText(SR.name)).toHaveCount(0);
  // API cũng chỉ trả dữ liệu của người đang đăng nhập
  const res = await page.request.get("/api/v1/review/summary");
  expect((await res.json()).summary.total).toBe(0);
});

test("giáo viên: gắn nhãn kiến thức (chỉ siêu dữ liệu) và xem phân tích lỗi sai của lớp mình; giáo viên khác bị chặn", async ({ page }) => {
  await login(page, ACCOUNTS.teacher);
  await page.goto("/teacher/hsg/labels/HSG8-01");
  const row = page.getByTestId("label-row").first();
  await row.getByTestId("label-group").selectOption("GRAMMAR");
  await row.getByTestId("label-topic").selectOption("GRAMMAR.TENSES");
  const saved = page.waitForResponse((r) => r.url().includes("/knowledge") && r.request().method() === "PUT");
  await row.getByTestId("label-save").click();
  expect((await saved).status()).toBe(200);
  await expect(row.getByTestId("label-effective")).toContainText("Các thì");

  const [cls] = await q<{ id: string }>(`select id from classes where join_code = $1`, [REVIEW_CLASS_CODE]);
  await page.goto(`/teacher/classes/${cls.id}`);
  await page.getByTestId("mistake-analysis-link").click();
  await expect(page).toHaveURL(/\/mistakes$/);
  await expect(page.getByTestId("analysis-students")).toContainText(SR.name);
  await expect(page.getByTestId("analysis-topics")).toBeVisible();
  await page.getByTestId("analysis-filters").locator("select[name=days]").selectOption("7");
  await page.getByTestId("analysis-filters").getByRole("button", { name: "Xem" }).click();
  await expect(page).toHaveURL(/days=7/);

  await page.context().clearCookies();
  await login(page, ACCOUNTS.teacher2);
  await page.goto(`/teacher/classes/${cls.id}/mistakes`);
  await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
  await expect(page.getByText(SR.name)).toHaveCount(0);
  await page.context().clearCookies();
  await login(page, SR.email);
  await page.goto(`/teacher/classes/${cls.id}/mistakes`);
  await expect(page).toHaveURL(/\/forbidden$/);
});
