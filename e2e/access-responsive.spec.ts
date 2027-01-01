import { test, expect, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

/** Ma trận phân quyền: trang & API theo vai trò (kiểm tra ở máy chủ, không chỉ ẩn nút). */
const PAGES = { student: "/student/stories/the-clever-crow", teacher: "/teacher/vocabulary", admin: "/admin/stories" };
const API = { student: "/api/v1/stories/the-clever-crow/exercises", teacher: "/api/v1/teacher/classes", admin: "/api/v1/admin/users" };

for (const [role, email] of [["student", ACCOUNTS.student], ["teacher", ACCOUNTS.teacher], ["admin", ACCOUNTS.admin]] as const) {
  test(`phân quyền – ${role}`, async ({ page }) => {
    await login(page, email);
    for (const [area, path] of Object.entries(PAGES)) {
      await page.goto(path);
      if (area === role) await expect(page).toHaveURL(new RegExp(path.replace(/\//g, "\\/") + "$"));
      else await expect(page, `${role} → ${path}`).toHaveURL(/\/forbidden/);
    }
    for (const [area, path] of Object.entries(API)) {
      const r = await page.request.get(path);
      if (area === role) expect(r.status(), `${role} → ${path}`).toBe(200);
      else expect(r.status(), `${role} → ${path}`).toBe(403);
    }
  });
}

test("chưa đăng nhập: trang chuyển về đăng nhập, API trả 401", async ({ page }) => {
  await page.goto(PAGES.student);
  await expect(page).toHaveURL(/\/login/);
  expect((await page.request.get(API.admin)).status()).toBe(401);
});

/** Không tràn ngang ở 360 / 390 / 768 / 1366 px trên các trang chính. */
const WIDTHS = [360, 390, 768, 1366];
async function noOverflow(page: Page, label: string) {
  const o = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(o, `${label}: tràn ngang ${o}px`).toBeLessThanOrEqual(1);
}

test("giao diện học sinh không tràn ngang ở 360/390/768/1366px", async ({ browser }) => {
  test.setTimeout(240_000);
  for (const w of WIDTHS) {
    const page = await (await browser.newContext({ viewport: { width: w, height: 800 } })).newPage();
    await login(page, ACCOUNTS.student2);
    for (const path of ["/student", "/student/stories", "/student/stories/the-gift-of-the-magi", "/student/dictionary", "/student/practice/sounds", "/student/practice/sounds/e-ae", "/student/hsg", "/student/grammar", "/student/grammar/6/present-simple", "/student/grammar/7/although-though", "/student/grammar/8/reported-statements", "/student/grammar/9/non-defining-relative-clauses", "/student/notebook"]) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      await noOverflow(page, `${w}px ${path}`);
    }
    await page.context().close();
  }
});

test("giao diện giáo viên & quản trị không tràn ngang ở 360/390/768/1366px (bảng cuộn trong khung)", async ({ browser }) => {
  test.setTimeout(240_000);
  for (const w of WIDTHS) {
    const t = await (await browser.newContext({ viewport: { width: w, height: 800 } })).newPage();
    await login(t, ACCOUNTS.teacher);
    await t.getByTestId("teacher-classes").getByRole("link").first().click();
    const cls = t.url();
    for (const path of [cls, `${cls}/stories`, `${cls}/results`, "/teacher/vocabulary", "/teacher/stories"]) {
      await t.goto(path);
      await t.waitForLoadState("networkidle");
      await noOverflow(t, `${w}px ${path}`);
    }
    await t.context().close();
    const a = await (await browser.newContext({ viewport: { width: w, height: 800 } })).newPage();
    await login(a, ACCOUNTS.admin);
    for (const path of ["/admin", "/admin/users", "/admin/vocabulary", "/admin/stories"]) {
      await a.goto(path);
      await a.waitForLoadState("networkidle");
      await noOverflow(a, `${w}px ${path}`);
    }
    await a.context().close();
  }
});
