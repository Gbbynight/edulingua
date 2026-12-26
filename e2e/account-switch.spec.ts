import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

/**
 * v0.12 – Hai học sinh dùng chung một máy (phòng máy, máy tính gia đình):
 * đăng xuất bằng menu → bấm "Quay lại" không thấy lại trang riêng của em trước;
 * em sau đăng nhập chỉ thấy dữ liệu của mình; dữ liệu ngoại tuyến trên máy (IndexedDB, Cache Storage) không bị xóa hàng loạt.
 */
test("chuyển tài khoản trên cùng máy: không lộ dữ liệu riêng, không xóa dữ liệu ngoại tuyến", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop-chromium", "chạy 1 lần");
  const A = { email: ACCOUNTS.student, name: "Lê Minh Anh" };
  const B = { email: ACCOUNTS.student2, name: "Phạm Bảo Khang" };

  await login(page, A.email);
  await page.goto("/student/notebook");
  await expect(page.locator("body")).toContainText("Sổ tay");
  await page.goto("/student");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Minh Anh");
  // Tạo sẵn một kho ngoại tuyến của trang (giả lập học liệu đã tải / tiến độ chờ gửi) để kiểm tra không bị xóa
  await page.evaluate(async () => {
    const c = await caches.open("edulingua-e2e-keep");
    await c.put("/e2e-keep", new Response("ok"));
    await new Promise<void>((res, rej) => { const r = indexedDB.open("edulingua-e2e-keep", 1); r.onupgradeneeded = () => r.result.createObjectStore("s"); r.onsuccess = () => { r.result.close(); res(); }; r.onerror = () => rej(r.error); });
  });

  // Đăng xuất bằng menu tài khoản
  await page.getByRole("button", { name: `Tài khoản: ${A.name}` }).click();
  await page.getByRole("menuitem", { name: "Đăng xuất" }).click();
  await expect(page).toHaveURL(/\/login/);
  // Quay lại: không hiện lại trang của A (phiên đã hủy, trang riêng không được lưu đệm)
  await page.goBack();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.locator("body")).not.toContainText(A.name);
  const res = await page.request.get("/student/notebook", { maxRedirects: 0 });
  expect([302, 303, 307, 308]).toContain(res.status());

  // B đăng nhập: chỉ thấy tên và dữ liệu của B
  await login(page, B.email);
  await page.goto("/student");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Bảo Khang");
  await expect(page.locator("body")).not.toContainText(A.name);
  const api = await page.request.get("/api/v1/me").catch(() => null);
  if (api && api.ok()) expect(await api.text()).not.toContain(A.email);

  // Dữ liệu ngoại tuyến trên máy vẫn còn (không xóa hàng loạt khi đăng xuất)
  const kept = await page.evaluate(async () => ({
    cache: await (await caches.open("edulingua-e2e-keep")).match("/e2e-keep").then((r) => !!r),
    idb: (await indexedDB.databases()).some((d) => d.name === "edulingua-e2e-keep"),
  }));
  expect(kept).toEqual({ cache: true, idb: true });
});
