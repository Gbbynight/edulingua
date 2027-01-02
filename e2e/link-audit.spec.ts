import { test, expect, type Page } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";

/**
 * v0.8.11 – Rà soát tự động theo 3 vai trò (học sinh, giáo viên, quản trị):
 *  - đi theo mọi liên kết nội bộ thấy được (tối đa MAX trang/vai trò) → không trang nào lỗi (4xx/5xx, trang "không tìm thấy");
 *  - trên mỗi trang: không có NÚT CHẾT – nút bấm được nhưng không gắn xử lý nào (không onClick, không nộp biểu mẫu,
 *    không mở menu/hộp thoại). Chức năng chưa làm phải hiện dạng thông báo giai đoạn (PhaseNotice/nhãn GĐ4), không là nút.
 *  - không có liên kết rỗng (href="#" hoặc trống).
 */
const MAX = 80;
// Trang làm thay đổi dữ liệu khi mở, hoặc đăng xuất – không tự đi vào
const SKIP = [/\/logout/, /\/api\//, /\/exam\//, /review$/, /\.(xlsx|pdf|csv)(\?|$)/, /\/export/];

type Dead = { page: string; text: string; html: string };

async function auditPage(page: Page): Promise<{ dead: Dead[]; emptyLinks: string[]; links: string[] }> {
  return page.evaluate(() => {
    const dead: { page: string; text: string; html: string }[] = [];
    const reactProps = (el: Element) => {
      const k = Object.keys(el).find((x) => x.startsWith("__reactProps$"));
      return (k ? (el as unknown as Record<string, Record<string, unknown>>)[k] : null) ?? null;
    };
    const hasHandler = (el: Element) => {
      const p = reactProps(el);
      return Boolean(p && (p.onClick || p.onPointerDown || p.onMouseDown || p.onTouchStart || p.onKeyDown));
    };
    for (const b of Array.from(document.querySelectorAll<HTMLButtonElement>("button"))) {
      if (b.disabled || b.getAttribute("aria-disabled") === "true" || b.closest("[inert]") || !b.offsetParent) continue;
      const type = (b.getAttribute("type") ?? "submit").toLowerCase();
      if (type === "submit" && (b.form || b.closest("form"))) continue;
      if (type === "reset" && b.form) continue;
      if (b.getAttribute("popovertarget") || b.getAttribute("commandfor")) continue;
      // Xử lý có thể gắn ở chính nút hoặc ở phần tử cha gần (ủy quyền sự kiện) – tối đa 3 cấp
      let el: Element | null = b;
      let ok = false;
      for (let i = 0; i < 4 && el; i++, el = el.parentElement) if (hasHandler(el)) ok = true;
      // <summary>/<details> hoặc thẻ <label> điều khiển ô chọn
      if (b.closest("summary")) ok = true;
      if (!ok) dead.push({ page: location.pathname, text: (b.innerText || b.getAttribute("aria-label") || "").trim().slice(0, 60), html: b.outerHTML.slice(0, 160) });
    }
    const anchors = Array.from(document.querySelectorAll<HTMLAnchorElement>("a"));
    const emptyLinks = anchors.filter((a) => a.offsetParent && (!a.getAttribute("href") || a.getAttribute("href") === "#")).map((a) => (a.innerText || a.outerHTML).trim().slice(0, 60));
    const links = anchors
      .map((a) => a.href)
      .filter((h) => h.startsWith(location.origin))
      .map((h) => {
        const u = new URL(h);
        return u.pathname + u.search;
      });
    return { dead, emptyLinks, links };
  });
}

/** Học sinh mới riêng cho lần rà (mở truyện/bài sẽ ghi tiến độ – không làm ảnh hưởng tài khoản mẫu của kiểm thử khác). */
async function newStudent(page: Page) {
  await page.goto("/register");
  await page.getByLabel("Họ và tên học sinh").fill("Học Sinh Rà Soát");
  await page.getByLabel("Email", { exact: true }).fill(`rasoat.${Date.now()}@edulingua.local`);
  await page.getByLabel(/Mật khẩu \(≥ 8/).fill("hocTiengAnh9");
  await page.getByRole("button", { name: "Lớp 8" }).click();
  await page.getByLabel("Mã lớp (nếu có)").fill("HSG8A1EL");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Tạo tài khoản học sinh" }).click();
  await expect(page).toHaveURL(/\/student$/);
}

for (const role of ["student", "teacher", "admin"] as const) {
  test(`không có liên kết hỏng, nút chết – ${role}`, async ({ page }) => {
    test.setTimeout(240_000);
    if (role === "student") await newStudent(page);
    else await login(page, ACCOUNTS[role]);
    const start = new URL(page.url()).pathname;
    const queue = [start];
    const seen = new Set<string>();
    const broken: string[] = [];
    const dead: Dead[] = [];
    const empty: string[] = [];
    while (queue.length && seen.size < MAX) {
      const url = queue.shift()!;
      const key = url.split("#")[0];
      if (seen.has(key) || SKIP.some((r) => r.test(key))) continue;
      seen.add(key);
      // File mẫu tải về: không mở thành trang được, chỉ cần tải được
      if (/\.docx$/.test(key)) {
        const file = await page.request.get(key);
        if (!file.ok()) broken.push(`${key} → ${file.status()}`);
        continue;
      }
      const res = await page.goto(key, { waitUntil: "domcontentloaded" });
      const status = res?.status() ?? 0;
      await page.waitForLoadState("load").catch(() => undefined);
      const title = await page.title();
      if (status >= 400 || /không tìm thấy|404|lỗi máy chủ/i.test(title)) {
        broken.push(`${key} → ${status} (${title})`);
        continue;
      }
      // Bị chuyển hướng ra khỏi khu vực của vai trò (vd. sang /login) cũng là liên kết hỏng
      if (/\/login/.test(new URL(page.url()).pathname)) {
        broken.push(`${key} → chuyển về trang đăng nhập`);
        continue;
      }
      // Chỉ rà sau khi trang đã gắn xử lý (hydrate xong) – trước đó mọi nút đều "chưa có tác dụng"
      await page.waitForLoadState("networkidle").catch(() => undefined);
      await page
        .waitForFunction(() => {
          const bs = Array.from(document.querySelectorAll("button")).filter((b) => (b as HTMLElement).offsetParent);
          return bs.length === 0 || bs.every((b) => Object.keys(b).some((k) => k.startsWith("__reactProps$")));
        }, undefined, { timeout: 15_000 })
        .catch(() => undefined);
      const r = await auditPage(page);
      dead.push(...r.dead);
      empty.push(...r.emptyLinks.map((t) => `${key}: ${t}`));
      for (const l of r.links) if (!seen.has(l.split("#")[0])) queue.push(l);
    }
    test.info().annotations.push({ type: "pages", description: `${seen.size} trang` });
    console.log(`[${role}] đã rà ${seen.size} trang`);
    expect(broken, "liên kết hỏng").toEqual([]);
    expect(dead, "nút bấm không có tác dụng").toEqual([]);
    expect(empty, "liên kết rỗng").toEqual([]);
  });
}

test("bộ rà phát hiện được nút chết và liên kết rỗng (tự kiểm tra)", async ({ page }) => {
  await login(page, ACCOUNTS.teacher);
  await page.evaluate(() => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "Nút giả không làm gì";
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = "Liên kết rỗng";
    document.querySelector("main")!.append(b, a);
  });
  const r = await auditPage(page);
  expect(r.dead.map((d) => d.text)).toEqual(["Nút giả không làm gì"]);
  expect(r.emptyLinks).toEqual(["Liên kết rỗng"]);
});
