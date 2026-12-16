import { test, expect, type Page, type BrowserContext } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { progressOf, q, resetProgress } from "./db";

/**
 * v0.8.5 – tiến độ đọc: mất mạng, kết nối lại, nhiều tab, không hoạt động, đổi tài khoản trên cùng máy.
 * Dùng tài khoản hs.baokhang & truyện riêng cho từng kịch bản để không ảnh hưởng các bài kiểm thử khác.
 */
test.describe.configure({ mode: "serial" });
const ST = ACCOUNTS.student2;

/** Số mục tiến độ đang lưu tạm trong IndexedDB của trình duyệt (theo tài khoản, hoặc tất cả). */
async function queued(page: Page, userId?: string, kind?: string): Promise<number> {
  return page.evaluate(async ([uid, k]) => {
    const db = await new Promise<IDBDatabase>((res, rej) => {
      const r = indexedDB.open("edulingua-progress", 2);
      r.onupgradeneeded = () => {
        if (!r.result.objectStoreNames.contains("queue")) r.result.createObjectStore("queue", { keyPath: "key" }).createIndex("userId", "userId");
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const all = await new Promise<{ userId: string; kind: string }[]>((res) => {
      const g = db.transaction("queue").objectStore("queue").getAll();
      g.onsuccess = () => res(g.result as { userId: string; kind: string }[]);
    });
    db.close();
    return all.filter((i) => (!uid || i.userId === uid) && (!k || i.kind === k)).length;
  }, [userId, kind] as const);
}
const userId = async (email: string) => (await q<{ id: string }>(`select id from users where email = $1`, [email]))[0].id;

test("mất mạng giữa bài: tiến độ lưu tạm trên máy, có mạng lại thì tự gửi – không mất, không trùng", async ({ page, context }) => {
  const slug = "the-secret-of-the-lighthouse";
  await resetProgress(ST, slug);
  await login(page, ST);
  await page.goto(`/student/stories/${slug}`);
  await expect(page.getByTestId("story-text")).toBeVisible();
  await expect.poll(() => progressOf(ST, slug).then((p) => p !== null)).toBe(true); // "mở truyện" đã gửi
  await context.setOffline(true);
  const before = (await progressOf(ST, slug))!.sentences_read.length;
  // Cuộn qua truyện khi mất mạng → các câu hiển thị được ghi vào hàng đợi trên máy
  for (let y = 0; y < 6; y++) {
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(3000);
  }
  await expect(page.getByTestId("progress-sync")).toContainText("Mất kết nối");
  const pending = await queued(page);
  expect(pending).toBeGreaterThan(0);
  expect((await progressOf(ST, slug))!.sentences_read.length).toBe(before); // máy chủ chưa nhận gì
  const localSeen = Number((await page.getByTestId("read-progress").innerText()).match(/Đã xem (\d+)/)![1]);
  // Kết nối lại → tự đồng bộ
  await context.setOffline(false);
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await expect.poll(() => queued(page), { timeout: 15_000 }).toBe(0);
  await expect(page.getByTestId("progress-sync")).toHaveCount(0);
  const after = (await progressOf(ST, slug))!;
  expect(after.sentences_read.length).toBeGreaterThanOrEqual(localSeen);
  expect(new Set(after.sentences_read).size).toBe(after.sentences_read.length); // không trùng câu
});

test("học sinh để máy không hoạt động (truyện không có audio): ngừng cộng thời gian sau 2 phút", async ({ page }) => {
  const slug = "the-clever-crow"; // truyện dùng giọng máy, KHÔNG có file audio
  await login(page, ST);
  // Máy chủ tạm từ chối (503) tín hiệu thời gian → mọi tín hiệu được tạo đều nằm lại hàng đợi để đếm chính xác
  await page.route(`**/api/v1/stories/${slug}/progress`, (r) =>
    r.request().postData()?.includes('"seconds"') ? r.fulfill({ status: 503, contentType: "application/json", body: '{"error":{"code":"BUSY","message":"bận"}}' }) : r.continue(),
  );
  await page.clock.install();
  // Chờ trang hydrate xong (đã gửi "mở truyện") rồi mới tua đồng hồ – nếu không, bộ đếm 30 giây chưa được đăng ký
  const opened = page.waitForRequest((r) => r.url().includes(`/stories/${slug}/progress`) && Boolean(r.postData()?.includes('"event":"open"')));
  await page.goto(`/student/stories/${slug}`);
  await opened;
  await expect(page.getByTestId("voice-source")).toContainText("Giọng máy");
  // Không chạm, không cuộn, không phát đọc: tua đồng hồ trình duyệt 10 phút (20 chu kỳ 30 giây)
  await page.clock.runFor(600_000);
  const heartbeats = () => queued(page, undefined, "seconds");
  // Chờ mọi lệnh ghi IndexedDB (bất đồng bộ) hoàn tất: đọc lại tới khi số mục không đổi trong 1,5 giây
  let n = -1;
  for (let k = 0; k < 20; k++) {
    await page.waitForTimeout(1500);
    const m = await heartbeats();
    if (m === n && m > 0) break;
    n = m;
  }
  // Chỉ 2 phút đầu (sau lần tải trang) được tính: ≤ 4 tín hiệu. Bản lỗi v0.8.4 coi "không có audio" là "đang phát" → 20 tín hiệu.
  expect(n).toBeGreaterThan(0);
  expect(n).toBeLessThanOrEqual(4);
});

test("mở cùng truyện ở 2 tab: thời gian đọc không bị cộng trùng", async ({ context }) => {
  const slug = "the-windmill-dream";
  await resetProgress(ST, slug);
  const p1 = await context.newPage();
  await login(p1, ST);
  const p2 = await context.newPage();
  const t0 = Date.now();
  for (const p of [p1, p2]) {
    await p.clock.install();
    const opened = p.waitForRequest((r) => r.url().includes(`/stories/${slug}/progress`) && Boolean(r.postData()?.includes('"event":"open"')));
    await p.goto(`/student/stories/${slug}`);
    await opened; // đã hydrate
    await expect(p.getByTestId("story-text")).toBeVisible();
  }
  // Mỗi tab "hoạt động" và gửi 3 tín hiệu × 30 giây (tổng khai 180 giây) trong vài giây thực
  for (let i = 0; i < 3; i++) {
    for (const p of [p1, p2]) {
      await p.mouse.move(100 + i, 200);
      await p.clock.runFor(30_000);
    }
  }
  await expect.poll(async () => (await queued(p1)) + (await queued(p2)), { timeout: 15_000 }).toBe(0);
  const real = Math.ceil((Date.now() - t0) / 1000);
  const spent = (await progressOf(ST, slug))!.seconds_spent;
  // Tín hiệu đầu được tính tối đa 30 giây; sau đó không vượt thời gian thực đã trôi qua (không nhân đôi theo số tab)
  expect(spent).toBeLessThanOrEqual(30 + real + 2);
  expect(spent).toBeLessThan(180);
});

test("đăng xuất rồi đăng nhập tài khoản khác trên cùng máy: tiến độ chưa gửi của A không bị ghi cho B", async ({ browser }) => {
  const ctx: BrowserContext = await browser.newContext();
  const page = await ctx.newPage();
  const A = ST;
  const B = ACCOUNTS.student;
  const slugA = "the-gift-of-the-magi";
  await resetProgress(A, slugA);
  await resetProgress(B, slugA);
  await login(page, A);
  // Chặn tạm API tiến độ (giả lập mạng chập chờn) → tiến độ của A nằm lại trong hàng đợi
  await page.route("**/api/v1/stories/*/progress", (r) => r.abort("internetdisconnected"));
  await page.goto(`/student/stories/${slugA}`);
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(3500);
  const aId = await userId(A);
  await expect.poll(() => queued(page, aId)).toBeGreaterThan(0);
  // A đăng xuất, B đăng nhập trên CÙNG trình duyệt, mạng bình thường trở lại
  await page.unroute("**/api/v1/stories/*/progress");
  await page.request.post("/api/v1/auth/logout", { headers: { Origin: new URL(page.url()).origin } });
  await login(page, B);
  await page.goto(`/student/stories/${slugA}`);
  await page.waitForTimeout(4000);
  // Mục của A vẫn còn (không gửi dưới phiên B); tiến độ của B chỉ là của B
  expect(await queued(page, aId)).toBeGreaterThan(0);
  expect(await progressOf(A, slugA)).toBeNull();
  // A đăng nhập lại → mục của A được gửi đúng tài khoản A
  await page.request.post("/api/v1/auth/logout", { headers: { Origin: new URL(page.url()).origin } });
  await login(page, A);
  await page.goto(`/student/stories/${slugA}`);
  await expect.poll(() => queued(page, aId), { timeout: 15_000 }).toBe(0);
  expect((await progressOf(A, slugA))!.sentences_read.length).toBeGreaterThan(0);
  await ctx.close();
});

test("truyện chưa có bài tập: học sinh đọc bình thường, giáo viên thấy 'Truyện chưa có bài tập'", async ({ page }) => {
  const slug = "green-eco-market";
  const [s] = await q<{ exercises: unknown }>(`select exercises from stories where slug = $1`, [slug]);
  await q(`update stories set exercises = null where slug = $1`, [slug]);
  try {
    await login(page, ACCOUNTS.student);
    await page.goto(`/student/stories/${slug}`);
    await expect(page.getByTestId("story-text")).toBeVisible();
    await expect(page.getByTestId("exercises-load-error")).toHaveCount(0);
    await expect(page.getByTestId("story-exercises")).toHaveCount(0);
    await page.request.post("/api/v1/auth/logout", { headers: { Origin: new URL(page.url()).origin } });
    await login(page, ACCOUNTS.teacher);
    await page.getByTestId("teacher-classes").getByRole("link").first().click();
    await page.getByTestId("story-results-link").click();
    const sid = await userId(ACCOUNTS.student);
    const cls = page.url().match(/classes\/([0-9a-f-]{36})/)![1];
    await page.goto(`/teacher/classes/${cls}/stories/${sid}/${slug}`);
    await expect(page.getByTestId("detail-stages").locator('[data-stage="exercises"]')).toContainText("Truyện chưa có bài tập");
  } finally {
    await q(`update stories set exercises = $2::jsonb where slug = $1`, [slug, JSON.stringify(s.exercises)]);
  }
});

test("lỗi tải bài tập: báo rõ và cho thử lại (không ẩn như truyện chưa có bài tập)", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  let fail = true;
  await page.route("**/api/v1/stories/*/exercises", (r) => (fail ? r.abort("internetdisconnected") : r.continue()));
  await page.goto("/student/stories/the-clever-crow");
  await expect(page.getByTestId("exercises-load-error")).toContainText("Chưa tải được bài tập");
  fail = false;
  await page.getByTestId("exercises-load-error").getByRole("button", { name: "Thử lại" }).click();
  await expect(page.getByTestId("story-exercises")).toBeVisible();
});

test("v0.8.7: tiến độ còn chờ được tự gửi ở TRANG KHÁC (đồng bộ toàn ứng dụng), không cần mở lại truyện", async ({ page, context }) => {
  const slug = "the-windmill-dream";
  await resetProgress(ST, slug);
  await login(page, ST);
  const uid = await userId(ST);
  await page.goto("/student/dictionary");
  await expect(page.locator("#main")).toBeVisible();
  // Mô phỏng: lúc trước học sinh đọc truyện khi mất mạng rồi rời trang → 3 câu còn nằm trong hàng đợi trên máy
  await context.setOffline(true);
  await page.evaluate(async ([u, s]) => {
    const db = await new Promise<IDBDatabase>((res, rej) => {
      const r = indexedDB.open("edulingua-progress", 2);
      r.onupgradeneeded = () => {
        if (!r.result.objectStoreNames.contains("queue")) r.result.createObjectStore("queue", { keyPath: "key" }).createIndex("userId", "userId");
      };
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const tx = db.transaction("queue", "readwrite");
    const t = Date.now() - 60_000;
    tx.objectStore("queue").put({ key: `${u}|${s}|open|${t}`, userId: u, slug: s, kind: "open", createdAt: t });
    for (const i of [0, 1, 2]) tx.objectStore("queue").put({ key: `${u}|${s}|view|${i}`, userId: u, slug: s, kind: "view", sentence: i, createdAt: t + i });
    await new Promise((r) => (tx.oncomplete = r));
    db.close();
  }, [uid, slug] as const);
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await expect(page.getByTestId("global-sync")).toContainText("Mất kết nối");
  await expect(page.getByTestId("global-sync")).toHaveAttribute("data-pending", "4");
  expect(await progressOf(ST, slug)).toBeNull();
  await context.setOffline(false);
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await expect(page.getByTestId("global-sync")).toHaveCount(0);
  expect(await queued(page)).toBe(0);
  expect((await progressOf(ST, slug))!.sentences_read).toEqual([0, 1, 2]);
});
