import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

test.describe("Phân quyền kiểm tra ở Backend", () => {
  test("học sinh không vào được không gian Giáo viên / Quản trị", async ({ page }) => {
    await login(page, ACCOUNTS.student);
    for (const p of ["/teacher", "/admin", "/admin/users"]) {
      await page.goto(p);
      await expect(page).toHaveURL(/\/forbidden$/);
      await expect(page.getByTestId("forbidden")).toBeVisible();
    }
  });

  test("giáo viên không vào được Admin và không thấy lớp của giáo viên khác", async ({ page }) => {
    await login(page, ACCOUNTS.teacher);
    const classesRes = await page.request.get("/api/v1/teacher/classes");
    const { classes } = await classesRes.json();
    const ownId = classes[0].id as string;
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/forbidden$/);
    await page.goto("/student");
    await expect(page).toHaveURL(/\/forbidden$/);

    await page.context().clearCookies();
    await login(page, ACCOUNTS.teacher2);
    await page.goto(`/teacher/classes/${ownId}`);
    await expect(page.getByRole("heading", { name: "Không tìm thấy trang" })).toBeVisible();
    const api = await page.request.get(`/api/v1/teacher/classes/${ownId}`);
    expect(api.status()).toBe(404);
  });

  test("API trả 401 khi chưa đăng nhập, 403 khi sai vai trò, 403 khi sai Origin", async ({ page, request }) => {
    expect((await request.get("/api/v1/student/dashboard")).status()).toBe(401);
    expect((await request.get("/api/v1/admin/users")).status()).toBe(401);

    await login(page, ACCOUNTS.student);
    expect((await page.request.get("/api/v1/admin/users")).status()).toBe(403);
    expect((await page.request.get("/api/v1/admin/audit-logs")).status()).toBe(403);
    expect((await page.request.get("/api/v1/teacher/classes")).status()).toBe(403);
    const forged = await page.request.post("/api/v1/teacher/classes", {
      data: { name: "Lớp giả", grade: 6, type: "REGULAR", schoolYear: "2026-2027" },
      headers: { origin: new URL(page.url()).origin },
    });
    expect(forged.status()).toBe(403);
    const csrf = await page.request.post("/api/v1/classes/join", { data: { code: "HSG8A1EL" }, headers: { origin: "https://evil.example" } });
    expect(csrf.status()).toBe(403);
    expect((await csrf.json()).error.code).toBe("BAD_ORIGIN");
  });

  test("tiêu đề bảo mật và cookie phiên httpOnly", async ({ page }) => {
    const res = await page.goto("/login");
    const h = res!.headers();
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["x-frame-options"]).toBe("DENY");
    expect(h["permissions-policy"]).toContain("microphone=(self)");
    await login(page, ACCOUNTS.student);
    const cookie = (await page.context().cookies()).find((c) => c.name === "el_session");
    expect(cookie?.httpOnly).toBe(true);
    expect(cookie?.sameSite).toBe("Lax");
  });
});
