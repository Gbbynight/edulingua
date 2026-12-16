import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { encodeWav } from "../src/lib/wav";

test("đọc truyện: chữ chạy, tra từ, ghi âm câu/từ – chưa cấu hình AI thì báo rõ, không có điểm", async ({ page }) => {
  await login(page, ACCOUNTS.student2);
  await page.goto("/student/stories");
  await page.getByTestId("story-card").filter({ hasText: "The Clever Crow" }).getByTestId("read-story").click();
  await expect(page).toHaveURL(/\/student\/stories\/the-clever-crow$/);
  await expect(page.getByTestId("story-title")).toHaveText("The Clever Crow");
  await expect(page.getByTestId("sync-mode")).toContainText("Giọng máy");
  await expect(page.getByTestId("read-progress")).toContainText("Đã xem");

  // Chạm vào từ → bảng tra từ
  await page.getByTestId("story-text").getByRole("button", { name: "pitcher", exact: true }).first().click();
  await expect(page.getByTestId("word-popup")).toContainText("pitcher");
  await page.getByTestId("practice-word").click();
  await expect(page.getByTestId("ra-target")).toHaveText("pitcher");
  await page.getByRole("button", { name: "Đóng" }).click();

  // Luyện đọc câu 1: ghi âm bằng micro giả lập
  await page.getByTestId("practice-sentence").first().click();
  await expect(page.getByTestId("ra-target")).toContainText("It was a hot summer day.");
  await page.getByTestId("start-record").click();
  await expect(page.getByTestId("stop-record")).toBeVisible();
  await page.waitForTimeout(1500);
  await page.getByTestId("stop-record").click();
  await expect(page.getByTestId("ai-status")).toContainText("chưa được cấu hình");
  await expect(page.getByTestId("ra-result")).toHaveCount(0); // không có điểm giả
  await expect(page.getByTestId("my-recording")).toBeVisible();
  await page.getByRole("button", { name: "Đóng" }).click();
  // v0.8.5: câu hiển thị trên màn hình được ghi là "đã xem" (ghi âm tính riêng ở "luyện đọc"), lưu ở máy chủ
  await expect(page.getByTestId("read-progress")).not.toContainText("Đã xem 0/");
  await expect(page.getByTestId("progress-sync")).toHaveCount(0); // đã gửi xong, không còn mục chờ
  const seen = async () => Number((await page.getByTestId("read-progress").innerText()).match(/Đã xem (\d+)/)![1]);
  const before = await seen();
  await page.reload();
  // Không mất tiến độ sau khi tải lại (có thể nhiều hơn vì câu mới hiển thị tiếp tục được ghi nhận)
  await expect.poll(seen).toBeGreaterThanOrEqual(before);
  await page.goto("/student/stories");
  await expect(page.getByTestId("story-card").filter({ hasText: "The Clever Crow" }).getByTestId("story-progress")).toBeVisible();
});

test("GV tải truyện + audio → Admin duyệt → HS đọc với audio mẫu (tua được)", async ({ browser }) => {
  const t = await (await browser.newContext()).newPage();
  await login(t, ACCOUNTS.teacher);
  await t.goto("/teacher/stories");
  const f = t.getByTestId("story-upload");
  await f.getByLabel("Tên truyện (tiếng Anh)").fill("The Lost Kite");
  await f.getByLabel("Tên tiếng Việt").fill("Chiếc diều bị mất");
  await f.getByLabel("Trình độ CEFR").fill("A2");
  await f.getByLabel("Tóm tắt (tiếng Việt)").fill("Nam làm mất chiếc diều và cùng bạn đi tìm.");
  await f.getByLabel(/Nội dung truyện/).fill("Nam had a red kite. One windy afternoon, the string broke and the kite flew away.\n\nHe looked for it everywhere. Finally, his friend Mai found it in a tall tree.");
  await expect(f.getByTestId("upload-stats")).toContainText("4 câu");
  await f.getByTestId("upload-audio").setInputFiles({ name: "kite.wav", mimeType: "audio/wav", buffer: Buffer.from(encodeWav(new Float32Array(16000 * 3).fill(0.02))) });
  await f.getByLabel("Nguồn gốc truyện").fill("Tự biên soạn");
  // Chưa xác nhận quyền sử dụng → trình duyệt chặn gửi
  await f.getByRole("button", { name: /Tải lên & gửi duyệt/ }).click();
  await expect(f.getByRole("status")).toHaveCount(0);
  await f.getByRole("checkbox").check();
  await f.getByRole("button", { name: /Tải lên & gửi duyệt/ }).click();
  await expect(f.getByRole("status")).toContainText("chờ quản trị viên duyệt");
  await expect(t.locator('tr[data-story="the-lost-kite"]')).toContainText("Chờ rà soát");

  // HS chưa đọc được
  const s = await (await browser.newContext()).newPage();
  await login(s, ACCOUNTS.student);
  expect((await s.request.get("/api/v1/stories/the-lost-kite/audio")).status()).toBe(404);
  await s.goto("/student/stories/the-lost-kite");
  await expect(s.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
  // HS không được tải truyện, GV không được xuất bản
  const origin = { origin: new URL(s.url()).origin };
  expect((await s.request.post("/api/v1/stories", { headers: origin, multipart: { title: "x" } })).status()).toBe(403);

  // Admin duyệt
  const a = await (await browser.newContext()).newPage();
  await login(a, ACCOUNTS.admin);
  await a.goto("/admin/stories");
  await a.locator('tr[data-story="the-lost-kite"]').getByRole("button", { name: /^Xuất bản/ }).click();
  await expect(a.locator('tr[data-story="the-lost-kite"]')).toContainText("Đã xuất bản");

  await s.goto("/student/stories/the-lost-kite");
  await expect(s.getByTestId("sync-mode")).toHaveAttribute("data-mode", "none"); // v0.8.8: audio chưa căn mốc → không tô sáng giả
  const ranged = await s.request.get("/api/v1/stories/the-lost-kite/audio", { headers: { range: "bytes=0-99" } });
  expect(ranged.status()).toBe(206);
  expect(ranged.headers()["content-range"]).toMatch(/^bytes 0-99\//);
});

test("Admin xuất bản truyện mẫu chưa xác nhận quyền: phải đánh dấu xác nhận, rồi học sinh mở được", async ({ page }) => {
  const { q } = await import("./db");
  await q(`update stories set status = 'DRAFT', rights_confirmed = false where slug = 'green-eco-market'`);
  await login(page, ACCOUNTS.admin);
  await page.goto("/admin/stories");
  const row = page.getByTestId("story-table").getByRole("row").filter({ hasText: "Green Eco Market" });
  await expect(row.getByTestId("confirm-rights")).toBeVisible();
  // Bấm Xuất bản khi chưa đánh dấu → nhắc, không gửi
  await row.getByRole("button", { name: "Xuất bản Green Eco Market" }).click();
  await expect(row).toContainText("Hãy đánh dấu xác nhận quyền sử dụng");
  await row.getByRole("checkbox", { name: "Xác nhận quyền sử dụng Green Eco Market" }).check();
  await row.getByRole("button", { name: "Xuất bản Green Eco Market" }).click();
  await expect(row.getByRole("button", { name: "Gỡ xuất bản Green Eco Market" })).toBeVisible();
  await expect(row.getByTestId("confirm-rights")).toHaveCount(0);
  expect((await q<{ status: string; rights_confirmed: boolean }>(`select status, rights_confirmed from stories where slug = 'green-eco-market'`))[0]).toEqual({ status: "PUBLISHED", rights_confirmed: true });
  await page.request.post("/api/v1/auth/logout", { headers: { Origin: new URL(page.url()).origin } });
  await login(page, ACCOUNTS.student);
  await page.goto("/student/stories/green-eco-market");
  await expect(page.getByTestId("story-text")).toBeVisible();
});
