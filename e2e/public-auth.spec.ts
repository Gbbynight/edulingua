import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test("trang giới thiệu hiển thị 4 phân hệ và điều hướng tới đăng ký", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("hành trình khám phá");
  for (const t of ["Ôn luyện Tiếng Anh & HSG", "Luyện nói AI 5 bước", "Kho đọc truyện Song ngữ", "Từ điển & Gia sư IPA"]) {
    await expect(page.getByRole("heading", { name: t })).toBeVisible();
  }
  await page.getByRole("link", { name: "Kiểm tra xếp lớp" }).click();
  await expect(page.locator("#placement")).toBeInViewport();
  await page.getByRole("link", { name: "Bắt đầu hành trình miễn phí" }).click();
  await expect(page).toHaveURL(/\/register$/);
});

test("chưa đăng nhập vào khu vực học → chuyển tới đăng nhập rồi quay lại đúng trang", async ({ page }) => {
  await page.goto("/student/dictionary");
  await expect(page).toHaveURL(/\/login\?next=%2Fstudent%2Fdictionary/);
  await page.getByLabel(/Email hoặc Tên đăng nhập/).fill(ACCOUNTS.student);
  await page.getByLabel("Mật khẩu • Password", { exact: true }).fill("EduLingua@2026");
  await page.getByRole("button", { name: /Đăng nhập vào Hành trình/ }).click();
  await expect(page).toHaveURL(/\/student\/dictionary$/);
});

test("sai mật khẩu hiển thị lỗi rõ ràng", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel(/Email hoặc Tên đăng nhập/).fill(ACCOUNTS.student2);
  await page.getByLabel("Mật khẩu • Password", { exact: true }).fill("saimatkhau9");
  await page.getByRole("button", { name: /Đăng nhập vào Hành trình/ }).click();
  await expect(page.getByRole("alert").filter({ hasText: "không đúng" })).toBeVisible();
  await expect(page).toHaveURL(/\/login/);
});

test("đăng ký học sinh mới bằng mã lớp → vào trang chủ học sinh, thấy bài được giao", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("Họ và tên học sinh").fill("Đỗ Khánh Linh");
  await page.getByLabel("Email", { exact: true }).fill(`khanhlinh.${Date.now()}@edulingua.local`);
  await page.getByLabel(/Mật khẩu \(≥ 8/).fill("hocTiengAnh9");
  await page.getByRole("button", { name: "Lớp 8" }).click();
  await page.getByRole("button", { name: "B1", exact: true }).click();
  await page.getByLabel("Mã lớp (nếu có)").fill("HSG8A1EL");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Tạo tài khoản học sinh" }).click();
  await expect(page).toHaveURL(/\/student$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Khánh Linh");
  await expect(page.getByTestId("assignment-list")).toContainText("Technology & Study Habits");
});

test("đăng ký thiếu đồng ý xử lý dữ liệu bị từ chối", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("Họ và tên học sinh").fill("Thử Nghiệm");
  await page.getByLabel("Email", { exact: true }).fill(`nocon.${Date.now()}@edulingua.local`);
  await page.getByLabel(/Mật khẩu \(≥ 8/).fill("hocTiengAnh9");
  await page.getByRole("button", { name: "Lớp 6" }).click();
  await page.getByRole("button", { name: "Tạo tài khoản học sinh" }).click();
  await expect(page.getByText("Cần đồng ý với thông báo xử lý dữ liệu")).toBeVisible();
  await expect(page).toHaveURL(/\/register/);
});

test("mỗi vai trò được đưa vào đúng không gian và đăng xuất được", async ({ page }) => {
  for (const [email, path, heading] of [
    [ACCOUNTS.student, "/student", /Hành trình chinh phục/],
    [ACCOUNTS.teacher, "/teacher", /Tổng quan Lớp học/],
    [ACCOUNTS.admin, "/admin", /Quản trị hệ thống/],
  ] as const) {
    await login(page, email);
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
    await page.locator("button[aria-haspopup=menu]").click();
    await page.getByRole("menuitem", { name: "Đăng xuất" }).click();
    await expect(page).toHaveURL(/\/login$/);
  }
});
