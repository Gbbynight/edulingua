import { expect, test, type Page } from "@playwright/test";
import { makeDocx, type WBlock } from "../scripts/lib/docx-writer";
import { ACCOUNTS, login } from "./helpers";

const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const docx = (name: string, blocks: WBlock[]) => ({ name, mimeType: DOCX, buffer: makeDocx(blocks) });
const saved = (page: Page) => expect(page.getByTestId("save-state")).toHaveAttribute("data-state", "saved", { timeout: 15_000 });
const mcq = (n: number): WBlock[] => [`${n}. Sentence ${n} has item${n} ______ here.`, `A. red${n}\tB. blue${n}\tC. green${n}\tD. pink${n}`];
const examId = (page: Page) => /exams\/([0-9a-f-]{36})/.exec(page.url())![1];
const pasteHtml = (page: Page, testId: string, html: string) =>
  page.getByTestId(testId).evaluate((el, h) => {
    (el as HTMLElement).focus();
    const data = new DataTransfer();
    data.setData("text/html", h);
    el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
  }, html);

test.describe("Đăng đề của giáo viên", () => {
  test("đề mẫu: 20 câu đủ đáp án, làm thử, trình chiếu, lưu nháp và mở lại", async ({ page }) => {
    await login(page, ACCOUNTS.teacher);
    await page.goto("/teacher");
    await page.getByTestId("dash-new-exam").click();
    await page.getByTestId("way-word").click();
    await page.getByTestId("try-sample").click();
    await expect(page.getByTestId("file-list").getByRole("listitem")).toHaveCount(2);
    const t = Date.now();
    await page.getByTestId("read-exam").click();
    await expect(page.getByTestId("exam-summary")).toContainText("Đề có 20 câu hỏi", { timeout: 20_000 });
    expect(Date.now() - t).toBeLessThan(20_000);
    await expect(page.getByTestId("exam-summary")).toContainText("20 câu đầy đủ");
    await expect(page.getByTestId("only-issues")).toHaveCount(0);
    await expect(page.getByTestId("question-card").first().locator("u").first()).toHaveText("ea");
    await expect(page.getByTestId("original")).toContainText("My brother enjoys");

    await page.getByTestId("next-step").click();
    const student = page.getByTestId("student-preview");
    await student.getByRole("radio", { name: /making/ }).first().check();
    await expect(student).not.toContainText("Đáp án:");
    await page.getByTestId("try-submit").click();
    await expect(page.getByTestId("try-result")).toContainText("Đúng 1 trên 20");
    await expect(student).toContainText("Đáp án:");
    await page.getByTestId("phone-view").click();
    expect((await student.boundingBox())!.width).toBeLessThanOrEqual(391);

    await page.getByTestId("present").click();
    const show = page.getByTestId("present-view");
    await page.keyboard.press("ArrowRight");
    await expect(show).toContainText("2 / 20");
    await show.getByRole("button", { name: "Hiện đáp án" }).click();
    await expect(show).toContainText("Đáp án:");
    await page.keyboard.press("Escape");
    await expect(show).toHaveCount(0);

    await page.getByTestId("step-1").click();
    await expect(page.getByTestId("exam-grade")).toHaveValue("8");
    await expect(page.getByTestId("exam-minutes")).toHaveValue("45");
    await page.getByTestId("exam-title").fill("Đề E2E của cô Lan Anh");
    await page.getByTestId("step-3").click();
    await page.getByTestId("save-draft").click();
    await expect(page).toHaveURL(/\/teacher\/exams$/);
    await expect(page.getByTestId("exam-list")).toContainText("Đề E2E của cô Lan Anh");
  });

  test("câu thiếu đáp án: lọc, chọn đáp án, sửa, hoàn tác; đóng trang mở lại vẫn còn", async ({ page }) => {
    await login(page, ACCOUNTS.teacher);
    await page.goto("/teacher/exams/new?cach=word");
    await page.getByTestId("exam-files").setInputFiles([docx("Đề số 2.docx", [1, 2, 3].flatMap(mcq)), docx("dap an so 2.docx", ["1. A", "3. C"]), { name: "de cu.doc", mimeType: "application/msword", buffer: Buffer.from("x") }]);
    await expect(page.getByText("Lưu thành (Save As)")).toBeVisible();
    await page.getByTestId("read-exam").click();
    await expect(page.getByTestId("exam-summary")).toContainText("1 câu thiếu đáp án", { timeout: 20_000 });
    await page.getByTestId("only-issues").click();
    await expect(page.getByTestId("question-card")).toHaveCount(1);
    await page.getByRole("button", { name: "Chọn B làm đáp án đúng" }).click();
    await expect(page.getByTestId("exam-summary")).toContainText("3 câu đầy đủ");
    await page.getByTestId("undo").click();
    await expect(page.getByTestId("exam-summary")).toContainText("1 câu thiếu đáp án");
    await page.getByRole("button", { name: "Chọn B làm đáp án đúng" }).click();
    await page.getByTestId("only-issues").click();
    await page.getByRole("button", { name: "Sửa câu 1" }).click();
    const prompt = page.getByTestId("q-prompt");
    await prompt.fill("A brand new sentence");
    // Gạch chân bằng nút, giáo viên không thấy ký hiệu
    await prompt.press("Control+a");
    await page.getByTestId("question-editor").getByRole("button", { name: "Gạch chân" }).first().click();
    await expect(prompt).toHaveText("A brand new sentence");
    await page.getByTestId("q-done").click();
    await expect(page.getByTestId("question-card").first().locator("u")).toHaveText("A brand new sentence");
    await saved(page);
    await page.reload();
    await expect(page.getByTestId("question-card").first()).toContainText("A brand new sentence");
    await expect(page.getByTestId("exam-summary")).toContainText("3 câu đầy đủ");
  });

  test("mất mạng khi soạn: giữ trên máy, có mạng tự lưu; đóng trang lúc mất mạng vẫn khôi phục", async ({ page, context }) => {
    await login(page, ACCOUNTS.teacher);
    await page.goto("/teacher/exams/new?cach=manual");
    await page.getByTestId("template-QUIZ20").check();
    await page.getByTestId("read-exam").click();
    await expect(page.getByTestId("exam-summary")).toContainText("Đề có 20 câu hỏi");
    const edit = async (text: string) => {
      if (!(await page.getByTestId("question-editor").count())) await page.getByRole("button", { name: "Sửa câu 1", exact: true }).click();
      await page.getByTestId("q-prompt").fill(text);
    };
    await context.setOffline(true);
    await edit("Offline edit one");
    await expect(page.getByTestId("save-state")).toHaveAttribute("data-state", "offline", { timeout: 10_000 });
    await context.setOffline(false);
    await saved(page);
    // Máy chủ không nhận được lần sửa cuối, trang bị đóng
    const url = page.url();
    await page.route("**/api/v1/teacher/exams/*", (r) => (r.request().method() === "PUT" ? r.abort() : r.continue()));
    await edit("Offline edit two");
    await expect(page.getByTestId("save-state")).toHaveAttribute("data-state", "offline", { timeout: 10_000 });
    page.on("dialog", (d) => void d.accept());
    await page.goto("/teacher").catch(() => undefined);
    await page.unroute("**/api/v1/teacher/exams/*");
    await page.goto(url);
    await expect(page.getByTestId("restored")).toBeVisible();
    await expect(page.getByTestId("question-card").first()).toContainText("Offline edit two");
    await saved(page);
  });

  test("sửa ở hai cửa sổ: bản cũ không ghi đè bản mới, giữ được cả hai", async ({ page, context }) => {
    await login(page, ACCOUNTS.teacher);
    await page.goto("/teacher/exams/new?cach=manual");
    await page.getByTestId("read-exam").click();
    await expect(page.getByTestId("step-2")).toBeVisible();
    const two = await context.newPage();
    await two.goto(page.url().replace(/\?.*/, "?buoc=1"));
    await two.getByTestId("exam-title").fill("Bản ở cửa sổ hai");
    await saved(two);
    await page.getByTestId("step-1").click();
    await page.getByTestId("exam-title").fill("Bản ở cửa sổ một");
    await expect(page.getByTestId("conflict")).toBeVisible({ timeout: 10_000 });
    await page.getByTestId("keep-mine").click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bản ở cửa sổ một (bản sao)");
    await two.reload();
    await expect(two.getByTestId("exam-title")).toHaveValue("Bản ở cửa sổ hai");
  });

  test("dán từ Google Docs và Word: giữ số thứ tự tự động, gạch chân; bỏ mã nhúng", async ({ page }) => {
    await login(page, ACCOUNTS.teacher);
    await page.goto("/teacher/exams/new?cach=paste");
    await pasteHtml(
      page,
      "paste-exam",
      `<b style="font-weight:normal"><p>Choose the word whose underlined part is different.</p><ol><li><p><span>Pick one:</span></p></li></ol><ol style="list-style-type:upper-alpha"><li><p>cl<span style="text-decoration:underline">ea</span>n</p></li><li><p>br<span style="text-decoration:underline">ea</span>d</p></li></ol>
      <p class=MsoListParagraph><span style='mso-list:Ignore'>2.<span>&nbsp;&nbsp;&nbsp;</span></span>She ____ to school.</p><p>A. go<span style='mso-tab-count:2'>&nbsp;&nbsp;</span>B. <span style="background:yellow">goes</span></p>
      <table><tr><td>Câu</td><td>1</td><td>2</td></tr><tr><td>Đáp án</td><td>B</td><td>B</td></tr></table><script>window.__bad=1</script><img src="x" onerror="window.__bad=1"></b>`,
    );
    await expect(page.getByText("Phần dán có 1 hình")).toBeVisible();
    await page.getByTestId("read-exam").click();
    await expect(page.getByTestId("exam-summary")).toContainText("Đề có 2 câu hỏi", { timeout: 15_000 });
    await expect(page.getByTestId("exam-summary")).toContainText("2 câu đầy đủ");
    await expect(page.getByTestId("question-card").first().locator("u")).toHaveText(["ea", "ea"]);
    expect(await page.evaluate(() => (window as unknown as { __bad?: number }).__bad)).toBeUndefined();
  });

  test("bấm liên tiếp chỉ tạo một đề; tên đề là mã HTML vẫn hiện thành chữ; lưu trữ, xóa hẳn", async ({ page }) => {
    await login(page, ACCOUNTS.teacher2);
    await page.goto("/teacher/exams/new?cach=manual");
    await page.getByTestId("exam-title").fill("<img src=x onerror=alert(1)> đề lạ");
    await page.getByTestId("read-exam").dblclick();
    await expect(page.getByTestId("step-2")).toBeVisible();
    await page.goto("/teacher/exams");
    const row = page.getByTestId("exam-list").getByRole("listitem");
    await expect(row).toHaveCount(1);
    await expect(row).toContainText("<img src=x onerror=alert(1)> đề lạ");
    await page.getByTestId("exam-archive").click();
    await page.getByTestId("exam-archive-confirm").click();
    await page.getByTestId("tab-ARCHIVED").click();
    await page.getByTestId("exam-delete").click();
    await page.getByTestId("exam-delete-confirm").click();
    await expect(page.getByTestId("tab-ARCHIVED")).toContainText("(0)");
  });

  test("học sinh và giáo viên khác không đọc được đề, đáp án, file", async ({ page, browser }) => {
    await login(page, ACCOUNTS.teacher);
    await page.goto("/teacher/exams/new?cach=word");
    await page.getByTestId("exam-files").setInputFiles([docx("de rieng.docx", ["Part 1. Listen and choose the best answer.", ...[1, 2].flatMap(mcq)]), { name: "Track 1.mp3", mimeType: "audio/mpeg", buffer: Buffer.concat([Buffer.from("ID3"), Buffer.alloc(1_500_000, 7)]) }]);
    await page.getByTestId("read-exam").click();
    await expect(page.getByTestId("step-2")).toBeVisible({ timeout: 20_000 });
    await expect(page).toHaveURL(/exams\/[0-9a-f-]{36}/);
    const id = examId(page);
    const e = await (await page.request.get(`/api/v1/teacher/exams/${id}`)).json();
    const track = e.files.find((f: { role: string }) => f.role === "AUDIO");
    expect(e.content.groups[0].audioId).toBe(track.id);
    const part = await page.request.get(`/api/v1/teacher/exams/${id}/files/${track.id}`, { headers: { Range: "bytes=1000000-1000099" } });
    expect([part.status(), part.headers()["content-range"]]).toEqual([206, "bytes 1000000-1000099/1500003"]);
    const paths = [`/api/v1/teacher/exams/${id}`, `/api/v1/teacher/exams/${id}/files/${e.files[0].id}`];
    for (const p of paths) expect((await page.request.get(p)).status()).toBe(200);
    for (const [who, code] of [[ACCOUNTS.student, 403], [ACCOUNTS.teacher2, 404], [ACCOUNTS.admin, 403]] as const) {
      const ctx = await browser.newContext();
      const p2 = await ctx.newPage();
      await login(p2, who);
      for (const p of paths) expect((await p2.request.get(p)).status(), `${who} ${p}`).toBe(code);
      await p2.goto(`/teacher/exams/${id}`);
      await expect(p2.getByText("item1")).toHaveCount(0);
      await ctx.close();
    }
    const anon = await browser.newContext();
    for (const p of paths) expect((await anon.request.get(p)).status()).toBe(401);
    await anon.close();
  });
});
