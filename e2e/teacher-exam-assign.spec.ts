import { readFile } from "node:fs/promises";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { api, createExam, sampleExam } from "./given-exam-helpers";
import { ACCOUNTS, login } from "./helpers";

const as = async (browser: Browser, who: string) => {
  const ctx = await browser.newContext({ permissions: ["microphone"] });
  const page = await ctx.newPage();
  await login(page, who);
  return page;
};
const saved = (p: Page) => expect(p.getByTestId("save-state")).toHaveAttribute("data-state", "saved", { timeout: 15_000 });
const shot = async (p: Page, name: string) => { if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/${name}.png`, fullPage: true }); };
const pick = (p: Page, text: string, nth = 0) => p.getByTestId("option").filter({ hasText: text }).nth(nth).getByRole("radio").check();
/** Mọi dữ liệu mạng học sinh nhận được trong lúc làm bài. */
function spy(page: Page) {
  const seen: string[] = [];
  page.on("response", (r) => { if (/text|json|component/.test(r.headers()["content-type"] ?? "")) void r.text().then((t) => seen.push(t)).catch(() => undefined); });
  return () => seen.join("\n");
}

test("kiểm tra: giao cho lớp, làm bài, đáp án kín, chấm tự luận, công bố, xem lại, làm lại câu sai", async ({ browser }) => {
  test.setTimeout(120_000);
  const gv = await as(browser, ACCOUNTS.teacher);
  const { id } = await createExam(gv, "Kiểm tra E2E một tiết");
  await gv.goto(`/teacher/exams/${id}?buoc=3`);
  await gv.getByTestId("go-assign").click();
  const boxes = gv.getByTestId("a-class");
  if (!(await boxes.first().isChecked())) await boxes.first().check();
  await gv.getByTestId("a-mode-TEST").check();
  await expect(gv.getByTestId("a-duration")).toHaveValue("45");
  await expect(gv.getByTestId("a-attempts")).toHaveValue("1");
  await gv.getByTestId("a-shuffle-q").check();
  await gv.getByTestId("a-shuffle-o").check();
  await shot(gv, "giao-de");
  await gv.getByTestId("a-send").dblclick();
  await expect(gv.getByTestId("assigned-ok")).toBeVisible();
  const url = new URL(gv.url()).pathname;

  const hs = await as(browser, ACCOUNTS.student);
  await hs.goto("/student");
  await hs.getByTestId("given").filter({ hasText: "Kiểm tra E2E một tiết" }).getByRole("link").click();
  const network = spy(hs);
  await hs.getByTestId("start").click();
  await expect(hs.getByTestId("timer")).toBeVisible();
  for (const w of ["happy", "quickly", "beautiful"]) await pick(hs, w);
  await hs.getByTestId("question").filter({ hasText: "(carefully)" }).getByTestId("option").filter({ hasText: "table" }).getByRole("radio").check();
  await saved(hs);
  await shot(hs, "lam-bai");
  await hs.getByTestId("next-group").click();
  await expect(hs.getByText("Nam lives in Lang Son")).toBeVisible();
  await pick(hs, "In Lang Son");
  await hs.getByTestId("next-group").click();
  // Mất mạng giữa chừng: câu vừa viết giữ trên máy, có mạng tự gửi
  await saved(hs);
  await hs.context().setOffline(true);
  await hs.getByLabel("Trả lời câu 7").fill("i were tall.");
  await hs.getByLabel("Bài làm câu 8").fill("My school is near the river and I love it");
  await expect(hs.getByTestId("word-count")).toContainText("10 từ");
  await expect(hs.getByTestId("save-state")).toHaveAttribute("data-state", "offline", { timeout: 15_000 });
  await hs.context().setOffline(false);
  await saved(hs);
  await hs.reload();
  await hs.getByTestId("next-group").click();
  await hs.getByTestId("next-group").click();
  await expect(hs.getByLabel("Bài làm câu 8")).toHaveValue(/near the river/);
  await hs.getByTestId("next-group").click();
  await hs.getByTestId("speak-start").click();
  await hs.waitForTimeout(2500);
  await hs.getByTestId("speak-stop").click();
  await expect(hs.getByTestId("speak-saved")).toBeVisible({ timeout: 15_000 });
  await shot(hs, "cau-noi");
  await hs.getByTestId("submit").click();
  await expect(hs.getByTestId("submit-box")).toContainText("chưa làm");
  await hs.getByTestId("submit-yes").dblclick();
  await expect(hs.getByTestId("answers-locked")).toBeVisible();
  await expect(hs.getByTestId("wait-grade")).toBeVisible();
  await expect(hs.locator("main")).not.toContainText("Giải thích câu");
  // Kịch bản 21: cả trang, API lẫn gói dữ liệu đều không có đáp án
  const wire = network();
  expect(wire).toContain("She looks");
  expect(wire).not.toMatch(/Giải thích câu|Dịch nghĩa câu|I were tall|My school is small|"correct"|\\"correct\\"|explanation|accepted/);
  const resultUrl = new URL(hs.url()).pathname;

  await gv.goto("/teacher/grading");
  await gv.getByTestId("to-grade").getByRole("listitem").filter({ hasText: "Kiểm tra E2E một tiết" }).getByRole("link").click();
  await gv.getByTestId("g-points-8").fill("2,5");
  await gv.getByTestId("g-save").click();
  await expect(gv.getByTestId("g-msg")).toContainText("Xem lại điểm câu 8");
  await gv.getByTestId("g-points-8").fill("1,5");
  await gv.getByTestId("g-comment-8").fill("Viết tốt, thêm một ý nữa nhé.");
  await gv.getByTestId("g-points-9").fill("1");
  await gv.getByTestId("g-feedback").fill("Em làm khá.");
  const total = /Tổng ([\d,]+)\/10/.exec(await gv.getByTestId("g-total").innerText())![1];
  await shot(gv, "cham-bai");
  await gv.getByTestId("g-save").click();
  await expect(gv.getByTestId("g-msg")).toContainText(`Tổng điểm ${total}/10`);

  await gv.goto(url);
  await expect(gv.getByTestId("summary")).toContainText("1/");
  await shot(gv, "ket-qua-lop");
  const dl = await Promise.all([gv.waitForEvent("download"), gv.getByTestId("export").click()]);
  expect(dl[0].suggestedFilename()).toMatch(/\.xlsx$/);
  expect((await readFile((await dl[0].path())!)).subarray(0, 2).toString()).toBe("PK");
  await gv.getByTestId("reveal").click();
  await gv.getByTestId("reveal-confirm").click();
  await expect(gv.getByTestId("reveal-state")).toContainText("đã được xem đáp án");

  await hs.goto(resultUrl);
  await expect(hs.getByTestId("score")).toContainText(`${total}/10`);
  await expect(hs.locator("main")).toContainText("Viết tốt, thêm một ý nữa nhé.");
  await expect(hs.locator("main")).toContainText("Giải thích câu 1");
  await shot(hs, "ket-qua-hs");
  await hs.getByTestId("redo").click();
  await hs.getByTestId("redo-check").click();
  await expect(hs.getByTestId("redo-score")).toContainText("đúng 0/");
  await shot(hs, "lam-lai");
});

test("trình chiếu: chuyển câu tự ẩn đáp án, phím tắt, chọn câu, không có tên học sinh", async ({ browser }) => {
  const gv = await as(browser, ACCOUNTS.teacher);
  const { id } = await createExam(gv, "Đề trình chiếu E2E");
  await gv.goto(`/teacher/exams/${id}/present`);
  const show = gv.getByTestId("present-view");
  await expect(show).toContainText("1 / 9");
  // Phím tắt chỉ chạy khi trang đã sẵn sàng
  await expect(async () => {
    await gv.keyboard.press("d");
    await expect(gv.getByTestId("p-answer-box")).toBeVisible({ timeout: 700 });
  }).toPass();
  await gv.keyboard.press("g");
  await expect(show).toContainText("Giải thích câu 1");
  await gv.keyboard.press("n");
  await expect(show).toContainText("Dịch nghĩa câu 1");
  await gv.keyboard.press("ArrowRight");
  await expect(show).toContainText("2 / 9");
  await expect(gv.getByTestId("p-answer-box")).toHaveCount(0);
  await expect(show).not.toContainText("Giải thích câu");
  await gv.getByTestId("p-pick").click();
  await gv.getByTestId("p-list").getByRole("button", { name: "5", exact: true }).click();
  await expect(show).toContainText("Nam lives in Lang Son");
  const before = await show.getByText("Where does Nam live?").evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
  await gv.keyboard.press("+");
  await gv.keyboard.press("+");
  expect(await show.getByText("Where does Nam live?").evaluate((e) => parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThan(before);
  await gv.setViewportSize({ width: 1920, height: 1080 }); // TV lớp học
  if (process.env.SHOTS) { await gv.keyboard.press("d"); await gv.screenshot({ path: `${process.env.SHOTS}/trinh-chieu-tv.png` }); }
  expect(await gv.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1920);
  await gv.getByTestId("p-full").click();
  await expect.poll(() => gv.evaluate(() => document.fullscreenElement !== null)).toBe(true);
  await expect(show).not.toContainText(/Minh Anh|Bảo Khang/);
  await gv.getByRole("button", { name: "Thoát trình chiếu" }).click();
  await expect(gv).toHaveURL(new RegExp(`/teacher/exams/${id}`));
});

test("kho chung: gửi duyệt, quản trị yêu cầu sửa rồi duyệt, học sinh tự luyện; người ngoài không mở được", async ({ browser }) => {
  test.setTimeout(90_000);
  const gv = await as(browser, ACCOUNTS.teacher);
  const ad = await as(browser, ACCOUNTS.admin);
  const exam = await createExam(gv, "Đề chia sẻ E2E", { notes: [], groups: sampleExam().groups.slice(0, 1).map((g) => ({ ...g, questions: g.questions.map((q) => ({ ...q, points: 2.5 })) })) });
  const ask = async () => {
    await gv.goto(`/teacher/exams/${exam.id}?buoc=3`);
    await gv.getByTestId("share-request").click();
    await gv.getByTestId("share-request-confirm").click();
    await expect(gv.getByTestId("share-status")).toHaveText("Chờ duyệt");
  };
  const open = async () => {
    await ad.goto("/admin/teacher-exams");
    await ad.getByTestId("share-queue").getByRole("listitem").filter({ hasText: "Đề chia sẻ E2E" }).filter({ hasText: "Chờ duyệt" }).getByRole("link").click();
    await expect(ad.getByTestId("release-view")).toContainText("Giải thích câu 1");
  };
  await ask();
  await open();
  await ad.getByTestId("rv-changes").click();
  await expect(ad.getByRole("alert").filter({ hasText: "ghi lý do" })).toBeVisible();
  await ad.getByTestId("rv-note").fill("Đổi tên phần I cho rõ hơn.");
  await ad.getByTestId("rv-changes").click();
  await expect(ad.getByTestId("share-status")).toHaveText("Cần chỉnh sửa");
  await gv.goto(`/teacher/exams/${exam.id}?buoc=3`);
  await expect(gv.locator("main")).toContainText("Đổi tên phần I cho rõ hơn.");
  await gv.getByTestId("step-1").click();
  await gv.getByTestId("exam-title").fill("Đề chia sẻ E2E bản 2");
  await saved(gv);
  await ask();
  await open();
  await shot(ad, "duyet-de");
  await ad.getByTestId("rv-publish").click();
  await ad.getByTestId("rv-publish-confirm").click();
  await expect(ad.getByTestId("share-status")).toHaveText("Đã vào kho chung");

  const hs = await as(browser, ACCOUNTS.student2);
  await hs.goto("/student/exams?khoi=8");
  await hs.getByTestId("shared-exams").getByRole("listitem").filter({ hasText: "Đề chia sẻ E2E bản 2" }).getByRole("link").click();
  await hs.getByTestId("start").click();
  await pick(hs, "happy");
  await hs.getByTestId("submit").click();
  await hs.getByTestId("submit-yes").click();
  await expect(hs.getByTestId("score")).toContainText("2,5/10");
  await hs.getByTestId("f-blank").click();
  await expect(hs.locator("main")).toContainText("Chưa làm.");

  // Kịch bản 22: giáo viên khác và học sinh gõ thẳng đường dẫn đề riêng
  const gv2 = await as(browser, ACCOUNTS.teacher2);
  for (const p of ["", "/assign", "/present", "/versions"]) {
    await gv2.goto(`/teacher/exams/${exam.id}${p}`);
    await expect(gv2.locator("body")).not.toContainText("Đề chia sẻ E2E");
  }
  expect((await api(hs, "GET", `/api/v1/teacher/exams/${exam.id}`)).status).toBe(403);
  await gv2.goto("/teacher/exams/new?cach=copy");
  await gv2.getByTestId("copy-release").click();
  await expect(gv2.locator("main")).toContainText("Đề chia sẻ E2E bản 2");
  await gv.goto(`/teacher/exams/${exam.id}/versions`);
  await expect(gv.getByTestId("versions").locator("> li")).toHaveCount(2);
  await shot(gv, "phien-ban");
});

test("làm trên hai trang, ghi âm rồi chuyển phần, mất mạng tới khi bị thu bài: không mất bài âm thầm", async ({ browser }) => {
  test.setTimeout(120_000);
  const gv = await as(browser, ACCOUNTS.teacher);
  const title = "Kiểm tra E2E hai trang";
  const { id, version } = await createExam(gv, title);
  await gv.goto("/teacher");
  await gv.goto(`/teacher/exams/${id}/assign`);
  const classId = (await api<{ classes: { id: string }[] }>(gv, "GET", "/api/v1/teacher/classes")).body.classes[0].id;
  const give = async () => (await api<{ assignments: { id: string }[] }>(gv, "POST", `/api/v1/teacher/exams/${id}/assign`, { version, assign: { clientKey: crypto.randomUUID(), classIds: [classId], mode: "TEST", durationMinutes: null, maxAttempts: 1, opensAt: null, dueAt: null, revealWhen: "MANUAL" } })).body.assignments[0].id;
  // Giao nhầm thì hủy được khi chưa ai làm
  const wrong = await give();
  await gv.goto(`/teacher/assigned/${wrong}`);
  await gv.getByTestId("cancel-assign").click();
  await gv.getByTestId("cancel-assign-confirm").click();
  await gv.waitForURL("**/teacher/assigned");
  await expect(gv.locator(`a[href*="${wrong}"]`)).toHaveCount(0);

  const aid = await give();
  const old = await as(browser, ACCOUNTS.student);
  const sid = (await api<{ submissionId: string }>(old, "POST", `/api/v1/student/exams/${aid}/start`)).body.submissionId;
  await old.goto(`/exam/giao/${sid}`);
  await pick(old, "happy");
  await saved(old);
  // Cùng em ấy mở ở máy khác và đổi câu 1
  const hs = await as(browser, ACCOUNTS.student);
  await hs.goto(`/exam/giao/${sid}`);
  const q1 = (p: Page, text: string) => p.getByTestId("question").filter({ hasText: "(happy)" }).getByTestId("option").filter({ hasText: text }).getByRole("radio");
  await q1(hs, "table").check();
  await saved(hs);
  // Ghi âm: đang ghi thì không chuyển phần; gửi xong, chuyển đi rồi quay lại vẫn còn bản ghi
  for (let i = 0; i < 3; i++) await hs.getByTestId("next-group").click();
  await hs.getByTestId("speak-start").click();
  await expect(hs.getByTestId("speak-stop")).toBeVisible();
  await hs.getByRole("button", { name: "Phần trước" }).click();
  await expect(hs.getByTestId("hold")).toBeVisible();
  await hs.waitForTimeout(1500);
  await hs.getByTestId("speak-stop").click();
  await expect(hs.getByTestId("speak-saved")).toBeVisible({ timeout: 15_000 });
  await hs.getByRole("button", { name: "Phần trước" }).click();
  await hs.getByTestId("next-group").click();
  await expect(hs.getByTestId("speak-saved")).toBeVisible();
  // Mất mạng, viết thêm; thầy cô thu bài trong lúc đó
  await hs.getByRole("button", { name: "Phần trước" }).click();
  await hs.context().setOffline(true);
  await hs.getByLabel("Trả lời câu 7").fill("I were tall");
  await expect(hs.getByTestId("save-state")).toHaveAttribute("data-state", "offline", { timeout: 15_000 });
  // Trang mở từ lâu bấm nộp: không được đưa câu 1 về đáp án cũ
  await old.getByTestId("submit").click();
  await old.getByTestId("submit-yes").click();
  await expect(old.getByTestId("answers-locked")).toBeVisible();
  await hs.context().setOffline(false);
  await expect(hs.getByTestId("late-notice")).toContainText("Có 1 câu", { timeout: 20_000 });
  await shot(hs, "cau-gui-muon");
  await gv.goto(`/teacher/assigned/${aid}`);
  await gv.getByTestId("reveal").click();
  await gv.getByTestId("reveal-confirm").click();
  await expect(gv.getByTestId("reveal-state")).toContainText("đã được xem đáp án");
  await hs.goto(`/student/exams/ket-qua/${sid}`);
  await expect(hs.getByTestId("f-wrong")).toContainText("(1)"); // câu 1 giữ lựa chọn sửa sau cùng
});
