import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { ACCOUNTS, login } from "./helpers";

// Nhập nhiều file, chọn nhiều đề, phát hành một lần. Chạy ở màn hình điện thoại 390px, nơi dễ tràn chữ nhất.
test("nhập nhiều đề cùng lúc rồi phát hành cùng lúc", async ({ page, browser }) => {
  test.setTimeout(120_000);
  const stamp = `BK${Date.now().toString(36).toUpperCase()}`;
  const sample = readFileSync("docs/samples/hsg-import-sample.json", "utf8");
  const make = (code: string) => {
    const d = JSON.parse(sample);
    d.code = code;
    for (const g of d.groups) for (const q of g.questions) q.prompt = `${q.prompt} [${code}]`;
    return d;
  };
  const file = (name: string, d: unknown) => ({ name, mimeType: "application/json", buffer: Buffer.from(typeof d === "string" ? d : JSON.stringify(d)) });
  const a = `${stamp}A`, b = `${stamp}B`;
  const files = [file("a.json", make(a)), file("b.json", make(b)), file("a2.json", make(a)), file("hong.json", "{ sai"), file("thieu.json", { code: "X" })];

  await login(page, ACCOUNTS.admin);
  await page.goto("/admin/hsg");
  const input = page.getByTestId("exam-import-file");
  await input.setInputFiles(files);
  const rows = page.getByTestId("bulk-import-row");
  await expect(rows).toHaveCount(5);
  await expect(page.getByTestId("bulk-import-summary")).toContainText("sẵn sàng 2");
  await expect(rows.nth(2)).toContainText("Trùng mã đề với file a.json");
  await expect(rows.nth(3)).toContainText("không phải JSON hợp lệ");
  await expect(rows.nth(4)).toContainText("File lỗi");
  // Mới kiểm tra, chưa ghi gì
  await expect(page.getByTestId("exam-row").filter({ hasText: stamp })).toHaveCount(0);

  // Mất mạng ở đề thứ hai: dừng, báo rõ, kiểm tra lại rồi nhập tiếp được
  // (đề đã lưu ở máy chủ nhưng phản hồi không về tới → lần kiểm tra lại phải nhận là đã nhập)
  let calls = 0;
  await page.route("**/api/v1/admin/exams/import?commit=1*", async (r) => { if (++calls === 2) { await r.fetch(); await r.abort(); } else await r.continue(); });
  await page.getByTestId("bulk-import-commit").click();
  await expect(page.getByTestId("bulk-import")).toContainText("Đã dừng: Không kết nối được máy chủ");
  await expect(rows.nth(0)).toContainText("Đã nhập");
  await page.getByTestId("bulk-import-retry").click();
  await expect(rows.nth(1)).toContainText("Đã lưu ở lần nhập trước");
  await expect(page.getByTestId("bulk-import-commit")).toHaveCount(0);
  const mine = page.getByTestId("exam-row").filter({ hasText: stamp });
  await expect(mine).toHaveCount(2);
  await expect(mine.getByTestId("exam-status")).toHaveText(["Bản nháp", "Bản nháp"]);

  // Chọn đúng hai đề vừa nhập, xác nhận một lần
  await page.getByTestId("bulk-import-select").click();
  await expect(page.getByTestId("bulk-selected")).toContainText(`Đã chọn 2 đề: ${a}, ${b}`);
  await mine.first().getByTestId("exam-select").uncheck();
  await expect(page.getByTestId("bulk-selected")).toContainText("Đã chọn 1 đề");
  await mine.first().getByTestId("exam-select").check();
  await page.getByTestId("bulk-publish-button").click();
  await expect(mine.getByTestId("exam-status")).toHaveText(["Bản nháp", "Bản nháp"]); // chưa xác nhận thì chưa phát hành
  await page.getByTestId("bulk-publish-button-confirm").click();
  await expect(page.getByTestId("bulk-publish-result")).toContainText("Đã phát hành 2/2 đề");
  await expect(mine.getByTestId("exam-status")).toHaveText(["Đã phát hành", "Đã phát hành"]);
  await expect(mine.getByTestId("exam-select")).toHaveCount(0);

  await expect(page.getByTestId("bulk-import-select")).toHaveCount(0);

  // Không tràn ngang
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);

  // Chọn lại cùng file: đề đã có được bỏ qua, không có gì để nhập
  await input.setInputFiles(files.slice(0, 2));
  await expect(page.getByTestId("bulk-import-summary")).toContainText("bỏ qua 2");
  await expect(page.getByTestId("bulk-import-commit")).toHaveCount(0);

  // Giáo viên, học sinh không gọi được API phát hành
  for (const who of [ACCOUNTS.teacher, ACCOUNTS.student]) {
    const other = await (await browser.newContext()).newPage();
    await login(other, who);
    const status = await other.evaluate(async (code) => (await fetch("/api/v1/admin/exams/publish", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ codes: [code] }) })).status, a);
    expect(status).toBe(403);
    await other.context().close();
  }

  // Dọn: lưu trữ hai đề kiểm thử (CSDL E2E dùng chung)
  for (const code of [a, b]) {
    const s = await page.evaluate(async (c) => (await fetch(`/api/v1/admin/exams/${c}/status`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "ARCHIVED" }) })).status, code);
    expect(s).toBe(200);
  }
});
