import { expect, type Page } from "@playwright/test";

export const PASSWORD = "EduLingua@2026";
export const ACCOUNTS = {
  student: "hs.minhanh@edulingua.local",
  student2: "hs.baokhang@edulingua.local",
  teacher: "gv.lananh@edulingua.local",
  teacher2: "gv.quanghuy@edulingua.local",
  admin: "admin@edulingua.local",
};

export async function login(page: Page, email: string, password = PASSWORD) {
  await page.goto("/login");
  await page.getByLabel(/Email hoặc Tên đăng nhập/).fill(email);
  await page.getByLabel("Mật khẩu • Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: /Đăng nhập vào Hành trình/ }).click();
  await expect(page).toHaveURL(/\/(student|teacher|admin)/);
}
