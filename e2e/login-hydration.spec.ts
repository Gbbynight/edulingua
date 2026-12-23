import { test, expect } from "@playwright/test";
import { ACCOUNTS, PASSWORD } from "./helpers";

// Máy chậm: em gõ và bấm "Đăng nhập" khi JS chưa tải xong. Trước đây trình duyệt gửi biểu mẫu kiểu cũ
// (GET /login?identifier=…&password=…) → không đăng nhập được, mật khẩu lên thanh địa chỉ.
test("đăng nhập khi trang chưa sẵn sàng: nút khóa, chữ đã gõ được giữ, mật khẩu không lên URL", async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>((r) => (release = r));
  // Chỉ giữ tệp .js (CSS chặn hiển thị, giữ cả CSS thì trang không hiện).
  await page.route(/\/_next\/static\/chunks\/.*\.js(\?|$)/, async (route) => { await gate; await route.continue(); });
  const urls: string[] = [];
  page.on("framenavigated", (f) => { if (f === page.mainFrame()) urls.push(f.url()); });

  await page.goto("/login", { waitUntil: "domcontentloaded" });
  const submit = page.getByRole("button", { name: /Đăng nhập vào Hành trình/ });
  await expect(submit).toBeDisabled();
  await page.locator("#identifier").fill(ACCOUNTS.student);
  await page.locator("#password").fill(PASSWORD);

  release();
  await expect(submit).toBeEnabled();
  await expect(page.locator("#identifier")).toHaveValue(ACCOUNTS.student);
  await submit.click();
  await expect(page).toHaveURL(/\/student/);
  expect(urls.some((u) => u.includes("password="))).toBe(false);
});
