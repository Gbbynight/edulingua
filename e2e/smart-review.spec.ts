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
  // Cùng quy tắc "câu cần ôn" với máy chủ: câu khách quan, đề đang dùng, đã vào lịch hoặc chưa khắc phục; mới sai + đến hạn
  const [db] = await q<{ fresh: string; due: string; learning: string; total: string }>(
    `select count(*) filter (where m.review_stage = 0 and m.mastered_at is null) fresh,
            count(*) filter (where m.review_stage > 0 and m.mastered_at is null and m.next_review_at <= now()) due,
            count(*) filter (where m.review_stage > 0 and m.mastered_at is null and m.next_review_at > now()) learning,
            count(*) total
     from mistake_entries m join exam_questions eq on eq.id = m.question_id join exam_sets s on s.id = eq.exam_set_id
     where m.user_id = $1 and eq.type <> 'ESSAY' and s.status in ('IN_REVIEW', 'PUBLISHED') and (m.review_enrolled_at is not null or not m.resolved)`,
    [await uid(SR.email)],
  );
  expect(Number(db.total)).toBeGreaterThan(5);
  await page.goto("/student");
  const card = page.getByTestId("review-today");
  // Hôm nay chỉ nói về một lượt ôn vừa sức; số liệu cả kho ở trang Smart Review
  const need = Number(db.fresh) + Number(db.due);
  await expect(card.getByTestId("review-start")).toHaveText(`Ôn ${Math.min(10, need)} câu`);
  await page.goto("/student/review");
  const stat = (label: string) => page.locator("dl > div").filter({ has: page.getByText(label, { exact: true }) }).locator("dd");
  await expect(stat("Cần ôn hôm nay")).toHaveText(String(need));
  await expect(stat("Mới làm sai")).toHaveText(db.fresh);
  await expect(stat("Đang củng cố")).toHaveText(db.learning);
  await expect(stat("Đã ghi nhớ")).toHaveText("0");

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

test("Kho câu sai: câu cần ôn thu gọn đáp án; Tự làm lại; Xem đáp án → lượt có hỗ trợ không tăng mốc", async ({ page }) => {
  test.setTimeout(90_000);
  await login(page, SR.email);
  await ensureMistakes(page, SR.email);
  await page.goto("/student/hsg/mistakes");
  const item = page.locator('[data-testid="mistake-item"][data-status="NEEDS_REVIEW"]').first();
  await expect(item.getByTestId("mistake-collapsed")).toBeVisible();
  await expect(item).not.toContainText("Đáp án đúng");
  // Tự làm lại → phiên ôn chỉ một câu
  const retryHref = await item.getByTestId("mistake-retry").getAttribute("href");
  const qid = new URL(retryHref!, "http://x").searchParams.get("q")!;
  // Xem đáp án và lời giải → máy chủ ghi nhận
  await item.getByTestId("mistake-reveal").click();
  await expect(item.getByTestId("mistake-solution")).toContainText("Đáp án đúng");
  await expect(item.getByTestId("assist-note")).toContainText("có hỗ trợ");
  const [row] = await q<{ assisted: boolean }>(`select assisted_until > now() assisted from mistake_entries where question_id = $1 and user_id = $2`, [qid, await uid(SR.email)]);
  expect(row.assisted).toBe(true);
  await page.goto(retryHref!);
  await expect(page.getByTestId("review-progress")).toContainText("1/1");
  await expect(page.getByTestId("review-assisted")).toBeVisible();
  const [ans] = await q<{ answer: { correctIndex?: number; accepted?: string[] }; type: string }>(`select answer, type from exam_questions where id = $1`, [qid]);
  if (ans.type === "MCQ") await page.getByTestId("review-option").nth(ans.answer.correctIndex!).click();
  else await page.getByTestId("review-input").fill(ans.answer.accepted![0]);
  await page.getByTestId("review-check").click();
  await expect(page.getByTestId("review-feedback")).toHaveAttribute("data-correct", "true");
  await expect(page.getByTestId("review-next-time")).toContainText("Lượt có hỗ trợ");
  await expect(page.getByTestId("review-stage")).toContainText("0/6");
  await page.getByTestId("review-next").click();
  await expect(page.getByTestId("sum-answered")).toContainText("1");
  await expect(page.getByTestId("sum-advanced")).toContainText("0");
  await expect(page.getByTestId("sum-advanced")).toContainText("1 lượt có hỗ trợ");
  await expect(page.getByTestId("review-home")).toHaveAttribute("href", "/student");
  await expect(page.getByTestId("review-continue")).toBeVisible();
});

test("tổng kết phiên ôn dùng số liệu thật; câu nghe không có nút luyện câu tương tự", async ({ page }) => {
  test.setTimeout(90_000);
  await login(page, SR.email);
  await ensureMistakes(page, SR.email);
  // Câu nghe đang cần ôn
  const [lq] = await q<{ id: string }>(
    `select q.id from mistake_entries m join exam_questions q on q.id = m.question_id join exam_question_groups g on g.id = q.group_id
     where m.user_id = $1 and g.part = 'LISTENING' and q.type = 'MCQ' and m.review_stage = 0 and m.mastered_at is null limit 1`,
    [await uid(SR.email)],
  );
  await page.goto(`/student/review/session?q=${lq.id}`);
  const [ans] = await q<{ answer: { correctIndex: number }; options: string[] }>(`select answer, options from exam_questions where id = $1`, [lq.id]);
  await page.getByTestId("review-option").nth((ans.answer.correctIndex + 1) % ans.options.length).click();
  await page.getByTestId("review-check").click();
  await expect(page.getByTestId("review-feedback")).toHaveAttribute("data-correct", "false");
  await expect(page.getByTestId("review-similar")).toHaveCount(0);
  await page.getByTestId("review-next").click();
  await expect(page.getByTestId("sum-answered")).toContainText("1");
  await expect(page.getByTestId("sum-wrong")).toContainText("1");
  await expect(page.getByTestId("sum-needwork")).toContainText("1");
});
