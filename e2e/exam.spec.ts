import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("làm đề HSG 4 phần: nghe giới hạn lượt, tự lưu, tải lại không mất bài, bài viết chờ chấm, kết quả & kho câu sai", async ({ page }) => {
  await login(page, ACCOUNTS.student2); // lớp 6
  await page.goto("/student/hsg");
  await page.getByTestId("exam-HSG6-01").click();
  await expect(page).toHaveURL(/\/student\/hsg\/HSG6-01$/);
  await expect(page.getByTestId("exam-parts")).toContainText("Nghe");
  await expect(page.getByTestId("exam-parts")).toContainText("Viết");
  await page.getByRole("button", { name: "Bắt đầu làm bài" }).click();
  await expect(page).toHaveURL(/\/exam\//);
  await expect(page.getByTestId("exam-timer")).toContainText(/5\d:\d\d|1:00:00/);
  await expect(page.getByTestId("part-tabs")).toContainText("Kiến thức ngôn ngữ");

  // Phần Nghe: chưa có lời thoại trên màn hình, còn 2 lượt nghe
  await expect(page.getByTestId("group-title")).toContainText("A new school");
  expect(await page.getByTestId("group-title").evaluate((el) => getComputedStyle(el.closest(".de-thi")!).fontFamily)).toMatch(/^"?Times New Roman/);
  await expect(page.getByTestId("plays-left")).toContainText("2");
  await expect(page.getByText("Green Valley School")).toHaveCount(0);

  // Câu 1 đúng (6B), câu 2 sai
  await page.getByRole("radio", { name: "B. 6B" }).click();
  await page.getByRole("radio", { name: "B. next to the canteen" }).click();
  await expect(page.getByTestId("save-status")).toContainText("Đã tự động lưu");

  // Tải lại trang: đáp án vẫn còn (đã lưu ở server)
  await page.reload();
  await expect(page.getByRole("radio", { name: "B. 6B" })).toHaveAttribute("aria-checked", "true");

  // Nhảy tới câu 18 (dạng đúng của từ) bằng bảng câu hỏi
  await page.getByTestId("question-palette").getByRole("button", { name: /^Câu 18 / }).click();
  await page.getByLabel("Câu trả lời của em").first().fill("Healthy");
  // Phần Viết: viết đoạn văn, đếm từ
  await page.getByTestId("part-tabs").getByRole("button", { name: /^Viết/ }).click(); // phần Viết: viết lại câu → đoạn văn
  await page.getByRole("button", { name: "Phần tiếp theo" }).click();
  await page.getByTestId("essay-input").fill("My new school is Green Hill School. It is big and beautiful. I love my teachers.");
  await expect(page.getByTestId("word-count")).toContainText("16 từ");
  await expect(page.getByTestId("save-status")).toContainText("Đã tự động lưu");
  await expect(page.getByRole("heading", { name: /4\/28 đã làm/ })).toBeVisible();

  await page.getByRole("button", { name: "Nộp bài" }).first().click();
  await expect(page.getByRole("dialog")).toContainText("24 câu chưa làm");
  await page.getByRole("button", { name: "Xác nhận nộp bài" }).click();

  await expect(page).toHaveURL(/\/student\/hsg\/result\//);
  await expect(page.getByTestId("score")).toContainText("tạm tính");
  await expect(page.getByTestId("score")).toContainText("2/32 điểm thô");
  await expect(page.getByTestId("pending-note")).toBeVisible();
  await expect(page.getByTestId("part-scores")).toContainText("Nghe");
  // Sau khi nộp mới xem được lời thoại bài nghe
  await expect(page.getByTestId("transcript").first()).toContainText("Green Valley School", { useInnerText: false });
  await expect(page.getByTestId("essay-result")).toContainText("Green Hill School");

  // Không vào lại được phòng thi của bài đã nộp
  const resultUrl = page.url();
  await page.goto(resultUrl.replace("/student/hsg/result/", "/exam/"));
  await expect(page).toHaveURL(/\/student\/hsg\/result\//);

  await page.goto("/student/hsg/mistakes");
  await expect(page.getByTestId("mistake-list").locator("li")).toHaveCount(25); // 27 câu khách quan − 2 câu đúng
  await page.goto("/student/hsg?grade=all");
  await expect(page.getByTestId("attempt-history")).toContainText("HSG6-01");
  await expect(page.getByTestId("exam-HSG6-01")).toContainText("Đã làm 1 lần");
  await page.getByTestId("curriculum-link").click();
  await expect(page.getByTestId("curriculum-table")).toContainText("My new school");
});

test("mất mạng khi đang làm: bài lưu trên máy, có mạng lại tự đồng bộ", async ({ page, context }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/hsg/HSG8-01");
  await page.getByRole("button", { name: /Bắt đầu làm bài|Tiếp tục bài đang làm/ }).click();
  await expect(page).toHaveURL(/\/exam\//);
  await context.setOffline(true);
  await page.getByRole("radio", { name: "B. every Friday afternoon" }).click();
  await expect(page.getByTestId("save-status")).toContainText("Mất mạng");
  await context.setOffline(false);
  await expect(page.getByTestId("save-status")).toContainText("Đã tự động lưu", { timeout: 15_000 });
  await page.reload();
  await expect(page.getByRole("radio", { name: "B. every Friday afternoon" })).toHaveAttribute("aria-checked", "true");
});

test("đề chưa có câu hỏi không vào được phòng thi; giáo viên không làm bài", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/hsg/HSG9-02");
  await expect(page.getByText("Bộ đề chưa mở làm bài")).toBeVisible();
  await expect(page.getByRole("button", { name: "Bắt đầu làm bài" })).toHaveCount(0);
  const res = await page.request.post("/api/v1/exams/HSG9-02/attempts", { headers: { origin: new URL(page.url()).origin } });
  expect(res.status()).toBe(409);

  await page.context().clearCookies();
  await login(page, ACCOUNTS.teacher);
  const t = await page.request.post("/api/v1/exams/HSG8-01/attempts", { headers: { origin: new URL(page.url()).origin } });
  expect(t.status()).toBe(403);
  await page.goto("/exam/00000000-0000-0000-0000-000000000000");
  await expect(page).toHaveURL(/\/forbidden$/);
});

test("flashcard: ôn sớm, lật thẻ, chấm Nhớ / Chưa nhớ", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/dictionary");
  for (const w of ["habit", "skill"]) {
    await page.getByTestId("dict-input").fill(w);
    const card = page.getByTestId("dict-results").locator("li").first();
    await expect(card).toContainText(w);
    await card.getByRole("button", { name: "Lưu vào sổ tay" }).click();
    await expect(card.getByRole("button", { name: "Đã lưu vào sổ tay" })).toBeVisible();
  }
  await page.goto("/student/notebook");
  await expect(page.getByText("Không có thẻ đến hạn hôm nay")).toBeVisible();
  await page.getByRole("link", { name: /Ôn sớm tất cả/ }).click();
  await expect(page).toHaveURL(/review\?all=1/);
  await expect(page.getByRole("button", { name: "Nhớ rồi" })).toBeDisabled();
  const card = page.getByTestId("flashcard");
  await expect(page.getByTestId("flashcard-counter")).toHaveText("Thẻ 1/2");
  const first = await card.getAttribute("data-entry");
  await card.click();
  await expect(page.getByTestId("flashcard-meaning")).toBeVisible();
  await page.getByRole("button", { name: "Nhớ rồi" }).click();
  // Chờ THẺ MỚI xuất hiện (đã lưu xong, ở mặt trước) rồi mới lật – không dùng thời gian chờ cố định
  await expect(page.getByTestId("flashcard-counter")).toHaveText("Thẻ 2/2");
  await expect(card).not.toHaveAttribute("data-entry", first!);
  await expect(card).toHaveAttribute("data-flipped", "false");
  await card.click();
  await expect(page.getByTestId("flashcard-meaning")).toBeVisible();
  await page.getByRole("button", { name: "Chưa nhớ" }).click();
  await expect(page.getByTestId("review-done")).toContainText("Nhớ 1/2 thẻ");
});

/** Mở trang ôn sớm với 2 thẻ đã lưu sẵn trong sổ tay (dùng sau bài kiểm thử phía trên). */
async function openEarlyReview(page: import("@playwright/test").Page) {
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/notebook/review?all=1");
  await expect(page.getByTestId("flashcard-counter")).toHaveText(/Thẻ 1\/\d+/);
}

test("flashcard – mạng chậm: đang lưu thì khóa lật thẻ & nút chấm, hiện 'Đang lưu', lưu xong sang đúng thẻ tiếp theo", async ({ page }) => {
  await openEarlyReview(page);
  let release!: () => void;
  const gate = new Promise<void>((r) => (release = r));
  await page.route("**/api/v1/notebook/review", async (route) => {
    await gate; // giữ yêu cầu cho tới khi kiểm tra xong trạng thái "đang lưu"
    await route.continue();
  });
  const card = page.getByTestId("flashcard");
  const first = await card.getAttribute("data-entry");
  await card.click();
  await page.getByRole("button", { name: "Nhớ rồi" }).click();
  await expect(page.getByTestId("flashcard-saving")).toBeVisible();
  await expect(card).toBeDisabled();
  await expect(page.getByRole("button", { name: "Nhớ rồi" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Chưa nhớ" })).toBeDisabled();
  await expect(card).toHaveAttribute("data-flipped", "true"); // vẫn là thẻ cũ, không bị lật ngược
  release();
  await expect(page.getByTestId("flashcard-saving")).toHaveCount(0);
  await expect(page.getByTestId("flashcard-counter")).toHaveText(/Thẻ 2\//);
  await expect(card).not.toHaveAttribute("data-entry", first!);
  await expect(card).toHaveAttribute("data-flipped", "false");
  await expect(card).toBeEnabled();
});

test("flashcard – bấm nhanh liên tiếp: mỗi thẻ chỉ gửi 1 kết quả", async ({ page }) => {
  await openEarlyReview(page);
  const posts: string[] = [];
  page.on("request", (r) => {
    if (r.method() === "POST" && r.url().endsWith("/api/v1/notebook/review")) posts.push(JSON.parse(r.postData() ?? "{}").entryId);
  });
  const card = page.getByTestId("flashcard");
  const first = await card.getAttribute("data-entry");
  await card.click();
  // 3 lần bấm liên tiếp trong cùng một nhịp (trước khi giao diện kịp cập nhật)
  await page.getByRole("button", { name: "Nhớ rồi" }).evaluate((b: HTMLButtonElement) => {
    b.click();
    b.click();
    b.click();
  });
  await expect(page.getByTestId("flashcard-counter")).toHaveText(/Thẻ 2\//);
  await expect.poll(() => posts.length).toBeGreaterThan(0);
  expect(posts.filter((e) => e === first)).toHaveLength(1);
});

test("flashcard – mất mạng giữa lượt ôn: lưu tạm, vẫn học tiếp, có mạng lại tự gửi", async ({ page, context }) => {
  await openEarlyReview(page);
  const total = Number((await page.getByTestId("flashcard-counter").innerText()).split("/")[1]);
  const card = page.getByTestId("flashcard");
  const first = await card.getAttribute("data-entry");
  await context.setOffline(true);
  await card.click();
  await page.getByRole("button", { name: "Chưa nhớ" }).click();
  await expect(page.getByTestId("flashcard-counter")).toHaveText(`Thẻ 2/${total}`);
  await expect(page.getByTestId("review-sync")).toContainText("Mất kết nối");
  const sent = page.waitForResponse((r) => r.url().endsWith("/api/v1/notebook/review") && r.request().method() === "POST" && JSON.parse(r.request().postData() ?? "{}").entryId === first);
  await context.setOffline(false);
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  const res = await sent;
  expect(res.status()).toBe(200);
  await expect(page.getByTestId("review-sync")).toHaveCount(0);
});
