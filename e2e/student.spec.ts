import { test, expect } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";

test("điều hướng 5 mục (v0.12.0) và các phân hệ vẫn vào được qua Luyện, Thư viện", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  const nav = page.getByRole("navigation", { name: "Điều hướng chính" });
  const hubs = [
    ["Luyện", /\/student\/practice$/, "Ôn luyện HSG", /\/student\/hsg$/, /Ôn luyện Tiếng Anh & Học sinh giỏi/],
    ["Luyện", /\/student\/practice$/, "Luyện nói theo chủ đề", /\/student\/speaking$/, /Quy trình 5 bước/],
    ["Thư viện", /\/student\/library$/, "Kho truyện", /\/student\/stories$/, /Kho đọc truyện Phiêu lưu/],
    ["Thư viện", /\/student\/library$/, "Từ điển IPA", /\/student\/dictionary$/, /Từ điển thông minh/],
  ] as const;
  for (const [hub, hubUrl, item, url, heading] of hubs) {
    await nav.getByRole("link", { name: hub, exact: true }).click();
    await expect(page).toHaveURL(hubUrl);
    await page.getByRole("link", { name: new RegExp(item) }).click();
    await expect(page).toHaveURL(url);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
    // Đang ở trang con → mục cha vẫn được đánh dấu
    await expect(nav.getByRole("link", { name: hub, exact: true })).toHaveAttribute("aria-current", "page");
  }
  await nav.getByRole("link", { name: "Hành trình", exact: true }).click();
  await expect(page).toHaveURL(/\/student\/journey$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Hành trình của em");
  await nav.getByRole("link", { name: "Hôm nay", exact: true }).click();
  await expect(page).toHaveURL(/\/student$/);
  await expect(page.getByTestId("module-card")).toHaveCount(4);
});

test("nội dung các phân hệ lấy từ CSDL", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/speaking");
  await expect(page.getByTestId("topic-card")).toHaveCount(3);
  await page.getByRole("link", { name: "B1–B2 HSG", exact: true }).click();
  await expect(page.getByTestId("topic-card")).toHaveCount(3);
  await page.getByTestId("topic-card").filter({ hasText: "Environment" }).click();
  await expect(page.getByTestId("vocab-list")).toContainText("carbon footprint");
  await expect(page.getByTestId("vocab-list")).toContainText("/ˌkɑːbən ˈfʊtprɪnt/");

  await page.goto("/student/stories");
  // 5 truyện mẫu (+ truyện GV tải lên ở kiểm thử Kho truyện nếu chạy trước)
  for (const t of ["The Clever Crow", "Green Eco Market", "The Secret of the Lighthouse", "The Windmill Dream", "The Gift of the Magi"]) {
    await expect(page.getByTestId("story-card").filter({ hasText: t })).toHaveCount(1);
  }
  await page.getByRole("link", { name: /Level 3/ }).click();
  await expect(page.getByTestId("story-card")).toHaveCount(1);

  await page.goto("/student/hsg?grade=all");
  // Không có mục "Mọi dạng bài": 5 nút (chưa có bài nghe thì ẩn Kĩ năng nghe), mở sẵn Bộ đề; tổng số đề của 5 nút vẫn đủ
  const filter = page.getByTestId("type-filter");
  const total = async () => (await filter.getByRole("link").allInnerTexts()).reduce((n, t) => n + Number(t.match(/\((\d+)\)/)?.[1]), 0);
  await expect(filter).not.toContainText("Mọi dạng bài");
  await expect(filter.getByRole("link")).toHaveCount(5);
  await expect(filter.locator('[aria-current="true"]')).toContainText("Bộ đề");
  await expect(page.getByTestId("type-section-BO_DE")).toBeVisible();
  // Danh sách truyền dần về trình duyệt nên chờ số ổn định rồi mới so
  await expect.poll(total).toBe(10);
  let shown = 0;
  for (const type of ["PHAT_AM", "KIEN_THUC", "DOC", "VIET", "BO_DE"]) {
    await page.goto(`/student/hsg?grade=all&type=${type}`);
    await expect(filter.locator('[aria-current="true"]')).toHaveCount(1);
    shown += await page.getByTestId(`type-section-${type}`).locator("li").count();
  }
  expect(shown).toBe(10);
  await page.goto("/student/hsg?grade=all");
  await page.getByRole("link", { name: "Lớp 9" }).click();
  await expect(page).toHaveURL(/grade=9$/);
  await expect.poll(total).toBe(3);
  // Chia theo dạng bài (không chia theo mức độ)
  await expect(page.getByTestId("type-filter")).not.toContainText("Vận dụng");
  await page.getByTestId("type-filter").getByRole("link", { name: /^Bộ đề/ }).click();
  await expect(page).toHaveURL(/grade=9/);
  await expect(page).toHaveURL(/type=BO_DE/);
  await expect(page.getByTestId("type-section-BO_DE").locator("li")).toHaveCount(2);
  await expect(page.getByTestId("type-section-VIET")).toHaveCount(0);
  // Nhánh Ôn thi vào 10 THPT ngang hàng với các khối, vào được từ trang Luyện
  await page.goto("/student/practice");
  await page.getByRole("link", { name: /Ôn thi vào 10 THPT/ }).click();
  await expect(page).toHaveURL(/hsg\?grade=10$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Ôn thi vào 10 THPT");
  await expect(page.getByRole("navigation", { name: "Lọc theo khối" }).getByRole("link", { name: "Ôn thi vào 10 THPT" })).toBeVisible();
});

test("tra từ điển, lưu sổ tay → trang chủ và sổ tay cập nhật thật", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/dictionary");
  await page.getByTestId("dict-input").fill("pronunciation");
  await page.getByRole("button", { name: "Tra từ" }).click();
  const card = page.getByTestId("dict-results").locator("li").first();
  await expect(card).toContainText("/prəˌnʌnsiˈeɪʃn/");
  await card.getByRole("button", { name: "Lưu vào sổ tay" }).click();
  await expect(card.getByRole("button", { name: "Đã lưu vào sổ tay" })).toBeVisible();

  await page.getByTestId("dict-input").fill("xyzkhongco");
  await expect(page.getByTestId("dict-empty")).toBeVisible();

  await page.goto("/student/notebook");
  await expect(page.getByTestId("notebook-list")).toContainText("pronunciation");

  await page.goto("/student");
  // v0.10.1: trang chủ không còn nhiệm vụ cố định; lộ trình đề xuất ôn đúng SỐ TỪ đến hạn trong sổ (lấy từ CSDL, gồm từ vừa lưu)
  const [{ n }] = await q<{ n: number }>(
    `select count(*)::int n from notebook_entries ne join users u on u.id = ne.user_id where u.email = $1 and ne.next_review_at <= now()`,
    [ACCOUNTS.student],
  );
  // Từ vừa lưu có lịch ôn theo sổ; chỉ khi có từ ĐẾN HẠN mới đề xuất ôn – không bịa số
  if (n > 0) await expect(page.locator('a[href="/student/notebook"]').filter({ hasText: `Ôn ${n} từ` }).first()).toBeVisible();
  else await expect(page.locator('a[href="/student/notebook"]').filter({ hasText: /Ôn \d+ từ/ })).toHaveCount(0);
  await expect(page.getByTestId("streak-chip")).toContainText("1 ngày");
});

test("mất mạng hiển thị trạng thái rõ ràng, có mạng lại thì báo đã kết nối", async ({ page, context }) => {
  await login(page, ACCOUNTS.student);
  await context.setOffline(true);
  await expect(page.getByRole("status").filter({ hasText: "Mất kết nối mạng" })).toBeVisible();
  await context.setOffline(false);
  await expect(page.getByRole("status").filter({ hasText: "Đã kết nối mạng trở lại" })).toBeVisible();
});
