import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { check } from "./overflow-helpers";

/**
 * v0.8.11 – Chữ không được tràn ra khỏi nút/liên kết trên điện thoại màn hình hẹp.
 * Lỗi thật trên Xiaomi 11T (393px): nút "Học thử miễn phí" ở đầu trang bị ép xuống 2 dòng, chữ "phí" tràn ra ngoài nút.
 * Rà ở 360px (Android phổ thông) và 393px, thêm lần phóng chữ 115% (người dùng tăng cỡ chữ trên máy).
 */
const WIDTHS = [360, 393];

test("không tràn chữ ở trang công khai (360px, 393px, chữ 115%)", async ({ page }) => {
  const problems: string[] = [];
  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: 800 });
    for (const p of ["/", "/login", "/register"]) problems.push(...(await check(page, p)).map((x) => `[${w}px] ${x}`));
    problems.push(...(await check(page, "/", 115)).map((x) => `[${w}px] ${x}`));
  }
  expect(problems).toEqual([]);
});

test("không tràn chữ ở các trang học sinh chính (360px, 393px)", async ({ page }) => {
  test.setTimeout(120_000);
  await login(page, ACCOUNTS.student);
  const problems: string[] = [];
  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: 800 });
    for (const p of ["/", "/student", "/student/stories", "/student/stories/the-clever-crow", "/student/downloads", "/student/dictionary", "/student/lessons"]) {
      problems.push(...(await check(page, p)).map((x) => `[${w}px] ${x}`));
    }
  }
  expect(problems).toEqual([]);
});

test("không tràn chữ ở trang mới v0.10.1: duyệt đề đầu vào (giáo viên), kiểm tra đầu vào (học sinh) – 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await login(page, ACCOUNTS.teacher);
  const problems: string[] = [...(await check(page, "/teacher/placement-bank")), ...(await check(page, "/teacher/placement-bank?grade=9&status=IN_REVIEW"))];
  await page.context().clearCookies();
  await login(page, ACCOUNTS.student);
  problems.push(...(await check(page, "/student/placement")));
  expect(problems).toEqual([]);
});

test("không tràn chữ ở Khám phá Xứ Lạng (360px): sơ đồ, hộ chiếu, chặng, trang giáo viên", async ({ page }) => {
  const { q } = await import("./db");
  await q(`update stories set status = 'PUBLISHED', rights_confirmed = true where slug = 'ls-following-the-festival'`);
  try {
    await page.setViewportSize({ width: 360, height: 800 });
    await login(page, ACCOUNTS.student);
    const problems: string[] = [...(await check(page, "/student/discover-lang-son")), ...(await check(page, "/student/discover-lang-son/ls-following-the-festival"))];
    await page.context().clearCookies();
    await login(page, ACCOUNTS.teacher);
    problems.push(...(await check(page, "/teacher/discover-lang-son?tab=lessons")));
    expect(problems).toEqual([]);
  } finally {
    await q(`update stories set status = 'IN_REVIEW' where slug = 'ls-following-the-festival'`);
  }
});
