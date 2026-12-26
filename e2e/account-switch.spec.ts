import { test, expect, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q, progressOf, resetProgress } from "./db";

/**
 * v0.12 – Hai học sinh dùng chung một máy (phòng máy, máy tính gia đình):
 * - em A lưu một từ vào Sổ tay (dữ liệu riêng) và có tiến độ đọc chưa gửi (mất mạng);
 * - A đăng xuất bằng MENU → bấm "Quay lại" không thấy lại trang của A; trang riêng chuyển về đăng nhập;
 * - em B đăng nhập: chỉ thấy tên, Sổ tay, thông tin tài khoản của B;
 * - hàng đợi tiến độ chưa gửi của A vẫn còn trên máy (không bị xóa hàng loạt), các kho dữ liệu khác trên máy vẫn còn.
 */
const userId = async (email: string) => (await q<{ id: string }>(`select id from users where email = $1`, [email]))[0].id;

async function queued(page: Page, uid: string): Promise<number> {
  return page.evaluate(async (u) => {
    const db = await new Promise<IDBDatabase>((res, rej) => {
      const r = indexedDB.open("edulingua-progress", 2);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains("queue")) r.result.createObjectStore("queue", { keyPath: "key" }).createIndex("userId", "userId"); };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const all = await new Promise<{ userId: string }[]>((res) => { const g = db.transaction("queue").objectStore("queue").getAll(); g.onsuccess = () => res(g.result as { userId: string }[]); });
    db.close();
    return all.filter((i) => i.userId === u).length;
  }, uid);
}

test("chuyển tài khoản trên cùng máy: không lộ dữ liệu riêng, giữ tiến độ ngoại tuyến chưa gửi", async ({ page }) => {
  test.skip(test.info().project.name !== "desktop-chromium", "chạy 1 lần");
  test.setTimeout(90_000);
  const A = { email: ACCOUNTS.student, name: "Lê Minh Anh" };
  const B = { email: ACCOUNTS.student2, name: "Phạm Bảo Khang" };
  const [aId, bId] = [await userId(A.email), await userId(B.email)];
  // Một từ chỉ A có trong Sổ tay
  const [word] = await q<{ id: string; headword: string }>(`select id, headword from dictionary_entries where headword ~ '^[a-z]{8,}$' order by headword desc limit 1`);
  await q(`delete from notebook_entries where entry_id = $1 and user_id in ($2, $3)`, [word.id, aId, bId]);
  const slug = "the-gift-of-the-magi";
  await resetProgress(A.email, slug);

  await login(page, A.email);
  const origin = new URL(page.url()).origin;
  expect((await page.request.post("/api/v1/notebook", { data: { entryId: word.id }, headers: { Origin: origin } })).ok()).toBe(true);
  await page.goto("/student/notebook");
  await expect(page.locator("main")).toContainText(word.headword);
  // Tiến độ đọc chưa gửi được (mất mạng) → nằm trong hàng đợi trên máy
  await page.route("**/api/v1/stories/*/progress", (r) => r.abort("internetdisconnected"));
  await page.goto(`/student/stories/${slug}`);
  await page.mouse.wheel(0, 400);
  await expect.poll(() => queued(page, aId), { timeout: 15_000 }).toBeGreaterThan(0);
  // Kho dữ liệu khác của trang (giả lập học liệu đã tải) – tên không bắt đầu bằng "edulingua-" để service worker không đụng tới
  await page.evaluate(async () => {
    await (await caches.open("e2e-keep-store")).put("/e2e-keep", new Response("ok"));
  });

  // A đăng xuất bằng menu tài khoản
  await page.goto("/student");
  await page.getByRole("button", { name: `Tài khoản: ${A.name}` }).click();
  await page.getByRole("menuitem", { name: "Đăng xuất" }).click();
  await expect(page).toHaveURL(/\/login/);
  // mạng trở lại bình thường sau khi A đã đăng xuất
  await page.unroute("**/api/v1/stories/*/progress");
  await page.goBack();
  await expect(page).toHaveURL(/\/login/);
  await expect(page.locator("body")).not.toContainText(A.name);
  const res = await page.request.get("/student/notebook", { maxRedirects: 0 });
  expect([302, 303, 307, 308]).toContain(res.status());

  // B đăng nhập: chỉ thấy dữ liệu của B
  await login(page, B.email);
  await page.goto("/student");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Bảo Khang");
  await expect(page.locator("body")).not.toContainText(A.name);
  await page.goto("/student/notebook");
  await expect(page.locator("main")).not.toContainText(word.headword);
  const me = await page.request.get("/api/v1/auth/me");
  expect(me.ok()).toBe(true);
  const meText = await me.text();
  expect(meText).toContain(B.email);
  expect(meText).not.toContain(A.email);

  // Tiến độ chưa gửi của A vẫn còn trên máy, chưa bị gửi dưới tên B; kho dữ liệu khác vẫn còn
  expect(await queued(page, aId)).toBeGreaterThan(0);
  expect(await progressOf(A.email, slug)).toBeNull();
  expect(await page.evaluate(async () => !!(await (await caches.open("e2e-keep-store")).match("/e2e-keep")))).toBe(true);
  await q(`delete from notebook_entries where entry_id = $1 and user_id = $2`, [word.id, aId]);
});
