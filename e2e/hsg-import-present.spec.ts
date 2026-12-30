import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { ACCOUNTS, login } from "./helpers";

// v0.12: nhập đề HSG (quản trị) → bản nháp ẩn với học sinh → giáo viên trình chiếu hiện/ẩn đáp án → phát hành.
test("nhập đề, trình chiếu, phát hành; đáp án không lộ cho học sinh", async ({ browser }) => {
  test.skip(test.info().project.name !== "desktop-chromium", "luồng nhiều vai, chạy 1 lần");
  test.setTimeout(120_000);
  const code = `E2E${Date.now().toString(36).toUpperCase()}`.slice(0, 20);
  const data = JSON.parse(readFileSync("docs/samples/hsg-import-sample.json", "utf8"));
  data.code = code;
  // Câu hỏi mới (tránh trùng với lần chạy trước): thêm mã đề vào đề bài
  for (const g of data.groups) for (const q of g.questions) q.prompt = `${q.prompt} [${code}]`;

  const admin = await (await browser.newContext()).newPage();
  await login(admin, ACCOUNTS.admin);
  await admin.goto("/admin/hsg");
  await admin.getByTestId("exam-import-file").setInputFiles({ name: "de.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(data)) });
  await expect(admin.getByTestId("import-preview")).toContainText("sẽ nhập 3");
  await admin.getByTestId("import-commit").click();
  await expect(admin.getByRole("status")).toContainText(`Đã nhập 3 câu vào bộ đề ${code}`);
  const row = admin.getByTestId("exam-row").filter({ hasText: code });
  await expect(row.getByTestId("exam-status")).toHaveText("Bản nháp");

  // v0.13.4: nhập lại cùng mã khi còn là bản nháp → thay được, phải xác nhận
  const fixed = { ...data, title: `${data.title} (đã sửa)` };
  await admin.getByTestId("exam-import-file").setInputFiles({ name: "de.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(fixed)) });
  await expect(admin.getByTestId("import-commit")).toHaveCount(0);
  await admin.getByTestId("import-replace").click();
  await admin.getByTestId("import-replace-confirm").click();
  await expect(admin.getByRole("status")).toContainText(`Đã thay bản nháp ${code} bằng 3 câu mới`);
  await expect(row).toHaveCount(1);
  await expect(row).toContainText("(đã sửa)");

  // Học sinh: chưa thấy bản nháp, không gọi được API đáp án
  const student = await (await browser.newContext()).newPage();
  await login(student, ACCOUNTS.student);
  // Trang chỉ hiện một dạng bài mỗi lần → kiểm tra đủ cả 5 dạng
  for (const type of ["PHAT_AM", "KIEN_THUC", "DOC", "VIET", "BO_DE"]) {
    await student.goto(`/student/hsg?grade=all&type=${type}`);
    await expect(student.getByTestId("type-filter").locator('[aria-current="true"]')).toHaveCount(1);
    await expect(student.getByTestId(`exam-${code}`)).toHaveCount(0);
  }
  const qid = await (async () => {
    const teacher = await (await browser.newContext()).newPage();
    await login(teacher, ACCOUNTS.teacher);
    await teacher.goto(`/teacher/hsg/present/${code}`);
    const p = teacher.getByTestId("presenter");
    await expect(p).toContainText("Câu 1/3");
    await expect(p).toContainText("Bản nháp");
    // Nội dung đề dùng phông Times New Roman
    expect(await p.evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(/^"?Times New Roman/);
    // Chưa bấm thì không có đáp án trong trang
    await expect(teacher.getByTestId("present-correct")).toHaveCount(0);
    const html = await teacher.content();
    expect(html).not.toContain("báo hiệu một mốc"); // whyCorrect
    expect(html).not.toContain("correctIndex");
    const reveal = teacher.waitForResponse((r) => r.url().includes(`/api/v1/exams/${code}/present/`));
    await teacher.getByTestId("present-toggle-answer").click();
    const id = (await (await reveal).json()).id as string;
    await expect(teacher.getByTestId("present-correct")).toContainText("had left");
    // Phương án sai được đánh dấu đỏ
    await expect(teacher.getByTestId("present-wrong")).toHaveCount(3);
    await teacher.getByTestId("present-toggle-explain").click();
    await expect(teacher.getByTestId("explanation-detail")).toContainText("Vì sao các phương án khác sai");
    await teacher.getByTestId("present-toggle-answer").click();
    await expect(teacher.getByTestId("present-correct")).toHaveCount(0);
    await teacher.keyboard.press("ArrowRight");
    await expect(teacher.getByTestId("present-counter")).toContainText("Câu 2/3");
    await expect(teacher.getByTestId("present-explanation")).toHaveCount(0);
    return id;
  })();
  const r = await student.request.get(`/api/v1/exams/${code}/present/${qid}`);
  expect(r.status()).toBe(403);

  // Phát hành → học sinh thấy và làm được
  await row.getByTestId("exam-set-PUBLISHED").click();
  await expect(row.getByTestId("exam-status")).toHaveText("Đã phát hành");
  await student.goto(`/student/hsg/${code}`);
  await expect(student.getByTestId("source-note")).toContainText("tự soạn");
  await expect(student.getByTestId("trial-note")).toHaveCount(0); // v0.13.4: đã phát hành thì không còn dòng "đang chờ rà soát"

  // v0.13.5: bộ đã phát hành → không thay được, nhưng cập nhật được lời giải; đổi câu hỏi thì bị từ chối kèm lý do
  const better = JSON.parse(JSON.stringify(fixed));
  better.groups[0].questions[0].explanationVi = "Lời giải mới sau khi thầy cô góp ý.";
  const pick = (d: unknown) => admin.getByTestId("exam-import-file").setInputFiles({ name: "de.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(d)) });
  await pick(better);
  await expect(admin.getByTestId("import-update-box")).toContainText("1 câu có thay đổi về lời giải");
  await expect(admin.getByTestId("import-replace")).toHaveCount(0);
  await admin.getByTestId("import-update").click();
  await admin.getByTestId("import-update-confirm").click();
  await expect(admin.getByRole("status")).toContainText(`Đã cập nhật lời giải bộ đề ${code} (1 câu)`);
  await expect(row.getByTestId("exam-status")).toHaveText("Đã phát hành");
  better.groups[0].questions[0].prompt += " (đổi)";
  await pick(better);
  await expect(admin.getByTestId("import-update-errors")).toContainText("Câu 1: nội dung câu hỏi bị đổi");
  await expect(admin.getByTestId("import-update")).toHaveCount(0);

  // Dọn: lưu trữ bộ đề kiểm thử để không ảnh hưởng các kiểm thử đếm số đề (CSDL E2E dùng chung)
  await row.getByTestId("exam-set-DRAFT").click();
  await row.getByTestId("exam-set-DRAFT-confirm").click(); // v0.12: ngừng phát hành cần xác nhận
  await expect(row.getByTestId("exam-status")).toHaveText("Bản nháp");
  await row.getByTestId("exam-set-ARCHIVED").click();
  await row.getByTestId("exam-set-ARCHIVED-confirm").click(); // v0.12: xác nhận trước khi lưu trữ
  await expect(row.getByTestId("exam-status")).toHaveText("Lưu trữ");
});
