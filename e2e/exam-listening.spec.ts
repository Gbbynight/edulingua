import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { ACCOUNTS, login } from "./helpers";

// v0.13.9: thêm phần Nghe vào bộ đề đã phát hành; học sinh nghe bằng file MP3, kết quả cũ còn nguyên.
test("thêm phần Nghe vào bộ đề đã phát hành, nghe được bằng file", async ({ browser }) => {
  test.skip(test.info().project.name !== "desktop-chromium", "luồng nhiều vai, chạy 1 lần");
  test.setTimeout(150_000);
  const code = `NGHE${Date.now().toString(36).toUpperCase()}`.slice(0, 20);
  const full = JSON.parse(readFileSync("content/hsg9/HSG9-BD19.json", "utf8"));
  full.code = code;
  full.title = `Đề nghe ${code}`;
  for (const g of full.groups) for (const q of g.questions) q.prompt = `${q.prompt} [${code}]`;
  const old = JSON.parse(JSON.stringify(full));
  old.groups = old.groups.filter((g: { part: string }) => g.part !== "LISTENING");
  old.durationMinutes = 90;

  const admin = await (await browser.newContext()).newPage();
  await login(admin, ACCOUNTS.admin);
  await admin.goto("/admin/hsg");
  const pick = (d: unknown) => admin.getByTestId("exam-import-file").setInputFiles({ name: "de.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(d)) });
  await pick(old);
  await admin.getByTestId("import-commit").click();
  const row = admin.getByTestId("exam-row").filter({ hasText: code });
  await row.getByTestId("exam-set-PUBLISHED").click();
  await expect(row.getByTestId("exam-status")).toHaveText("Đã phát hành");

  const student = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await login(student, ACCOUNTS.student);
  const start = async () => {
    const r = await student.request.post(`/api/v1/exams/${code}/attempts`, { headers: { origin: new URL(student.url()).origin } });
    expect(r.ok(), await r.text()).toBe(true);
    return (await r.json()).attemptId as string;
  };
  const first = await start();

  // Đang có học sinh làm dở → báo rõ lý do, chưa thêm
  await pick(full);
  await expect(admin.getByTestId("import-update-box")).toContainText("File thêm 11 câu nghe");
  await admin.getByTestId("import-update").click();
  await admin.getByTestId("import-update-confirm").click();
  await expect(admin.getByText("lượt làm dở")).toBeVisible();

  const done = await student.request.post(`/api/v1/attempts/${first}/submit`, { data: { answers: {} }, headers: { origin: new URL(student.url()).origin } });
  expect(done.ok(), await done.text()).toBe(true);
  await pick(full);
  await admin.getByTestId("import-update").click();
  await admin.getByTestId("import-update-confirm").click();
  await expect(admin.getByRole("status")).toContainText("thêm 11 câu nghe");

  await student.goto(`/student/hsg/result/${first}`);
  await expect(student.getByTestId("score")).toContainText("0/62");
  await expect(student.getByTestId("transcript")).toHaveCount(0);

  await student.goto(`/exam/${await start()}`);
  const player = student.getByTestId("listening-player");
  await expect(player).toBeVisible();
  await expect(player).not.toContainText("giọng máy của trình duyệt");
  // Mạng hỏng: báo lỗi, nghe lại không mất thêm lượt
  await student.route("**/audio/hsg9/*.mp3", (r) => r.abort());
  await player.getByRole("button").click();
  await expect(player.getByRole("alert")).toContainText("không mất thêm lượt");
  await expect(student.getByTestId("plays-left")).toHaveText("1");
  await student.unroute("**/audio/hsg9/*.mp3");
  await player.getByRole("button", { name: "Nghe lại" }).click();
  await expect(player.getByRole("button")).toContainText("Đang phát");
  await expect.poll(() => player.locator("audio").evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(1);
  expect(await player.locator("audio").evaluate((a: HTMLAudioElement) => a.duration)).toBeGreaterThan(50);
  await expect(student.getByTestId("plays-left")).toHaveText("1");
  await expect(player.getByRole("alert")).toHaveCount(0);
  // Máy tự dừng (có cuộc gọi), rồi chuyển sang bài khác và quay lại: nghe tiếp từ chỗ dừng, số lượt vẫn đúng
  await player.locator("audio").evaluate((a: HTMLAudioElement) => a.pause());
  await expect(player.getByRole("button")).toHaveText("Nghe tiếp");
  const tabs = student.getByTestId("part-tabs");
  await tabs.getByRole("button", { name: /^Đọc/ }).click();
  await expect(player).toHaveCount(0);
  await tabs.getByRole("button", { name: /^Nghe/ }).click();
  await expect(student.getByTestId("plays-left")).toHaveText("1");
  await player.getByRole("button", { name: "Nghe tiếp" }).click();
  await expect(player.getByRole("button")).toContainText("Đang phát");
  expect(await player.locator("audio").evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(0.9);
  // Nghe hết: trở về nút nghe lần 2
  await player.locator("audio").evaluate((a: HTMLAudioElement) => { a.currentTime = a.duration - 0.3; });
  await expect(player.getByRole("button")).toHaveText("Nghe (lần 2)");
  expect(await student.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await student.screenshot({ path: test.info().outputPath("nghe-390.png") });

  // Giáo viên trình chiếu: phát, tạm dừng, nghe từ đầu; chuyển câu trong cùng bài thì vẫn phát, sang bài khác thì dừng
  const teacher = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await login(teacher, ACCOUNTS.teacher);
  await teacher.goto(`/teacher/hsg/present/${code}`);
  const box = teacher.getByTestId("present-audio");
  const toggle = teacher.getByTestId("present-audio-toggle");
  const now = () => box.locator("audio").evaluate((a: HTMLAudioElement) => a.currentTime);
  await expect(toggle).toHaveText("Phát bài nghe");
  expect(await teacher.content()).not.toContain(full.groups[0].transcript.split("\n")[0].slice(0, 40)); // lời thoại không có sẵn trong trang
  await toggle.click();
  await expect(toggle).toHaveText("Tạm dừng");
  await expect.poll(now).toBeGreaterThan(1);
  await teacher.keyboard.press("ArrowRight");
  await expect(teacher.getByTestId("present-counter")).toContainText("Câu 2/");
  await expect(toggle).toHaveText("Tạm dừng");
  expect(await now()).toBeGreaterThan(1);
  await toggle.click();
  await expect(toggle).toHaveText("Nghe tiếp");
  await box.locator("audio").evaluate((a: HTMLAudioElement) => { a.currentTime = 30; });
  await teacher.getByTestId("present-audio-back").click();
  await expect(teacher.getByTestId("present-audio-time")).toContainText("0:20 /");
  await teacher.getByTestId("present-audio-restart").click();
  await expect(toggle).toHaveText("Tạm dừng");
  expect(await now()).toBeLessThan(10);
  expect(await teacher.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await teacher.screenshot({ path: test.info().outputPath("trinh-chieu-390.png") });
  for (let i = 0; i < 4; i++) await teacher.keyboard.press("ArrowRight"); // câu 6: bài nghe thứ hai
  await expect(teacher.getByTestId("present-counter")).toContainText("Câu 6/");
  await expect(toggle).toHaveText("Phát bài nghe");
  await teacher.setViewportSize({ width: 1280, height: 800 });
  await teacher.screenshot({ path: test.info().outputPath("trinh-chieu-1280.png") });
  // Mạng hỏng: báo lỗi rồi phát lại được
  await teacher.route("**/audio/hsg9/*.mp3", (r) => r.abort());
  await teacher.reload();
  await toggle.click();
  await expect(box.getByRole("alert")).toBeVisible();
  await teacher.unroute("**/audio/hsg9/*.mp3");
  await toggle.click();
  await expect(toggle).toHaveText("Tạm dừng");
  await expect(box.getByRole("alert")).toHaveCount(0);
  // Hỏng khi đang phát: vẫn báo lỗi
  await box.locator("audio").evaluate((a: HTMLAudioElement) => { a.currentTime = 30; });
  await expect(teacher.getByTestId("present-audio-time")).toContainText("0:3");
  await teacher.route("**/audio/hsg9/*.mp3\\?hong", (r) => r.abort());
  await box.locator("audio").evaluate((a: HTMLAudioElement) => { a.src = `${a.src}?hong`; });
  await expect(box.getByRole("alert")).toBeVisible();
  await expect(toggle).not.toHaveText("Tạm dừng");

  // Dọn: lưu trữ bộ đề kiểm thử để không ảnh hưởng các kiểm thử đếm số đề (CSDL E2E dùng chung)
  await row.getByTestId("exam-set-DRAFT").click();
  await row.getByTestId("exam-set-DRAFT-confirm").click();
  await expect(row.getByTestId("exam-status")).toHaveText("Bản nháp");
  await row.getByTestId("exam-set-ARCHIVED").click();
  await row.getByTestId("exam-set-ARCHIVED-confirm").click();
  await expect(row.getByTestId("exam-status")).toHaveText("Lưu trữ");
});
