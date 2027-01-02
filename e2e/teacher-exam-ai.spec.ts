import { expect, test, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

const saved = (page: Page) => expect(page.getByTestId("save-state")).toHaveAttribute("data-state", "saved", { timeout: 15_000 });
const q = (n: number, text: string, answer = "") => `${n}. ${text}\nA. go${n}\nB. goes${n}\nC. going${n}\nD. gone${n}${answer ? `\nĐáp án: ${answer}` : ""}`;
/** Tạo đề bằng cách dán, như giáo viên làm. */
async function paste(page: Page, text: string) {
  await login(page, ACCOUNTS.teacher);
  await page.goto("/teacher/exams/new?cach=paste");
  await page.getByTestId("paste-exam").evaluate((el, t) => {
    (el as HTMLElement).focus();
    const data = new DataTransfer();
    data.setData("text/plain", t);
    data.setData("text/html", t.split("\n").map((l) => `<p>${l}</p>`).join(""));
    el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
  }, text);
  await page.getByTestId("read-exam").click();
  await expect(page.getByTestId("exam-summary")).toContainText("câu hỏi", { timeout: 20_000 });
  await expect(page.getByTestId("ai-panel")).toBeVisible();
}
const item = (page: Page, text: string | RegExp) => page.getByTestId("ai-item").filter({ hasText: text });

test("AI soát đề: đáp án khác nhau thì hỏi giáo viên, không tự đổi", async ({ page }) => {
  await paste(page, [q(1, "Lan ______ to school every day.", "B"), q(2, "Nam ______ to school on foot.", "A"), q(3, "Mai [ai:mơ hồ] ______ there.", "B"), q(4, "Hoa ______ to the market.", "D")].join("\n"));
  await page.getByTestId("ai-CHECK").click();
  await expect(page.getByTestId("ai-cost")).toContainText("4 câu");
  await expect(page.getByTestId("ai-plan")).toContainText("Chi phí dự kiến khoảng");
  await page.getByTestId("ai-go").click();
  await expect(page.getByTestId("ai-check-sum")).toContainText("AI đã soát 4 câu: 1 câu khớp", { timeout: 20_000 });
  const two = item(page, "Cần kiểm tra lại câu 2.");
  await expect(two).toContainText("Đáp án giáo viên:A");
  await expect(two).toContainText("Đáp án AI đề xuất:B");
  await expect(two).toContainText("Lý do:");
  await expect(item(page, "Câu 3 có thể có vấn đề")).toContainText("Hai phương án đều hợp nghĩa");
  const card = (n: number) => page.getByTestId("question-card").nth(n - 1);
  await expect(card(2).locator(".bg-success-container")).toContainText("go2");
  await two.getByTestId("ai-skip").click();
  await expect(two).toHaveCount(0);
  await expect(card(2).locator(".bg-success-container")).toContainText("go2");
  await item(page, "Cần kiểm tra lại câu 4.").getByTestId("ai-use").click();
  await expect(card(4).locator(".bg-success-container")).toContainText("goes4");
  await saved(page);
  await page.reload();
  await expect(card(4).locator(".bg-success-container")).toContainText("goes4");
  await expect(page.getByTestId("ai-item")).toHaveCount(1);
  await page.getByTestId("ai-tools").click();
  await page.getByTestId("ai-CHECK").click();
  await expect(page.getByTestId("ai-plan")).toContainText("mở lại không tốn tiền");
});

test("AI bổ sung phần thiếu rồi nhận một lượt; hoàn tác được", async ({ page }) => {
  await paste(page, [q(1, "Lan ______ to school every day."), q(2, "Nam ______ to school on foot.")].join("\n"));
  await expect(page.getByTestId("exam-summary")).toContainText("2 câu thiếu đáp án");
  await page.getByTestId("ai-FILL").click();
  await page.getByTestId("ai-go").click();
  await expect(page.getByTestId("ai-count")).toContainText("2 gợi ý", { timeout: 20_000 });
  await expect(page.getByTestId("exam-summary")).toContainText("2 câu thiếu đáp án");
  await page.getByTestId("ai-accept-all").click();
  await page.getByTestId("ai-accept-all-confirm").click();
  await expect(page.getByTestId("exam-summary")).not.toContainText("thiếu đáp án");
  await expect(page.getByTestId("question-card").first()).toContainText("Vì sao các phương án khác sai");
  await page.getByTestId("undo").click();
  await expect(page.getByTestId("exam-summary")).toContainText("2 câu thiếu đáp án");
});

test("đề tương tự: bản nháp mới, chưa thay hết thì chưa giao được, đề gốc giữ nguyên", async ({ page }) => {
  await paste(page, [q(1, "Lan ______ to school every day.", "B"), q(2, "Nam ______ to school on foot.", "A")].join("\n"));
  await saved(page);
  const source = page.url();
  await page.getByTestId("ai-similar").click();
  await page.getByTestId("ai-similar-go").click();
  await expect(page.getByTestId("ai-SIMILAR")).toContainText("2 câu nguyên văn", { timeout: 15_000 });
  expect(page.url()).not.toBe(source);
  await page.getByTestId("step-3").click();
  await expect(page.getByTestId("blockers")).toContainText("2 câu còn nguyên văn đề tham khảo");
  await page.getByTestId("step-2").click();
  await page.getByTestId("ai-SIMILAR").click();
  await page.getByLabel("Độ khó so với đề tham khảo").selectOption("HARDER");
  await page.getByTestId("ai-go").click();
  await expect(item(page, "Nội dung mới")).toContainText("Fresh sentence 1", { timeout: 20_000 });
  await item(page, "Nội dung mới").getByTestId("ai-use").click();
  await expect(page.getByTestId("question-card").first()).toContainText("Fresh sentence 1");
  await expect(page.getByTestId("ai-SIMILAR")).toHaveCount(0);
  await saved(page);
  await page.goto(source);
  await page.getByTestId("step-2").click();
  await expect(page.getByTestId("question-card").first()).toContainText("Lan ______ to school");
});

test("AI hỏng: báo rõ, cho làm tiếp, đề vẫn lưu và xem trước được; AI chưa bật thì không có nút chết", async ({ page }) => {
  await paste(page, [q(1, "Lan [ai:lỗi] ______ to school.", "B"), q(2, "Nam ______ to school.", "A")].join("\n"));
  await page.getByTestId("ai-CHECK").click();
  await page.getByTestId("ai-go").click();
  await expect(page.getByTestId("ai-error")).toContainText("Dịch vụ AI đang không trả lời được", { timeout: 20_000 });
  await expect(page.getByTestId("ai-retry")).toBeVisible();
  await saved(page);
  await page.getByTestId("step-3").click();
  await expect(page.getByTestId("student-preview")).toContainText("Nam");
  await page.route("**/ai", (r) => r.fulfill({ json: { ready: false, budget: { used: 0, limit: 20, mine: 0, myLimit: 10, left: 10, calls: 0 }, suggestions: [] } }));
  await page.getByTestId("step-2").click();
  await expect(page.getByTestId("ai-off")).toContainText("AI chưa được bật");
  await expect(page.getByTestId("ai-CHECK")).toHaveCount(0);
  await expect(page.getByTestId("ai-one-explain")).toHaveCount(0);
});
