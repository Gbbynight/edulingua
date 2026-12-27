import type { Page } from "@playwright/test";

/** Rà chữ tràn khỏi nút/liên kết và trang rộng hơn màn hình (dùng chung cho kiểm thử mobile). */
export async function overflowing(page: Page, screenW: number) {
  // So với chiều rộng THẬT của màn hình: trên điện thoại, nội dung lố ra ngoài làm trình duyệt nới khung trang
  // (window.innerWidth lớn hơn màn hình) nên không dùng innerWidth để so.
  return page.evaluate((W) => {
    const out: string[] = [];
    if (document.documentElement.scrollWidth > W + 1) out.push(`trang rộng hơn màn hình: ${document.documentElement.scrollWidth}px > ${W}px`);
    for (const el of Array.from(document.querySelectorAll<HTMLElement>("a, button"))) {
      if (!el.offsetParent || !el.innerText.trim()) continue;
      const box = el.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) continue;
      const style = getComputedStyle(el);
      // Nút/liên kết lố ra ngoài mép màn hình (bị cắt mất chữ) – trừ khi nằm trong vùng cuộn ngang có chủ ý
      const inScroller = (() => {
        for (let p = el.parentElement; p; p = p.parentElement) {
          const ox = getComputedStyle(p).overflowX;
          if (ox === "auto" || ox === "scroll") return true;
        }
        return false;
      })();
      if (!inScroller && (box.right > W + 1 || box.left < -1)) {
        out.push(`"${el.innerText.trim().replace(/\s+/g, " ").slice(0, 40)}" lố ra ngoài màn hình (${Math.round(box.left)}–${Math.round(box.right)}px, màn hình ${W}px)`);
        continue;
      }
      // Chủ ý cắt chữ (… / line-clamp) ở chính nút hoặc phần tử bên trong → không tính
      const clipped = (x: Element) => {
        const st = getComputedStyle(x);
        return st.overflow === "hidden" || st.textOverflow === "ellipsis" || st.webkitLineClamp !== "none";
      };
      if (clipped(el) || Array.from(el.querySelectorAll("*")).some(clipped)) continue;
      const r = document.createRange();
      r.selectNodeContents(el);
      const t = r.getBoundingClientRect();
      if (t.width === 0) continue;
      // Nút/liên kết ngắn (≤ 4 từ) bị ép xuống nhiều dòng = lỗi bố cục (vd. "Học thử miễn / phí")
      const words = el.innerText.trim().split(/\s+/).length;
      // Đếm dòng: hai đoạn chữ cùng dòng nếu chồng nhau theo chiều dọc (huy hiệu "A.", chữ có dấu, phông dự phòng…)
      const rows: { top: number; bottom: number }[] = [];
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!n.textContent?.trim()) continue;
        const tr = document.createRange();
        tr.selectNodeContents(n);
        for (const x of Array.from(tr.getClientRects())) {
          if (x.width === 0 || x.height === 0) continue;
          const row = rows.find((y) => Math.min(y.bottom, x.bottom) - Math.max(y.top, x.top) > Math.min(y.bottom - y.top, x.height) * 0.5);
          if (row) {
            row.top = Math.min(row.top, x.top);
            row.bottom = Math.max(row.bottom, x.bottom);
          } else rows.push({ top: x.top, bottom: x.bottom });
        }
      }
      const lines = rows.length;
      // Chỉ xét nút/thẻ dạng khối; liên kết nằm trong câu văn (display: inline) được phép xuống dòng như chữ thường
      if (words <= 4 && lines > 1 && style.display !== "inline") {
        out.push(`"${el.innerText.trim().replace(/\s+/g, " ")}" bị xuống ${lines} dòng`);
        continue;
      }
      if (t.right > box.right + 1 || t.left < box.left - 1 || t.bottom > box.bottom + 1 || t.top < box.top - 1) {
        out.push(`"${el.innerText.trim().replace(/\s+/g, " ").slice(0, 40)}" (${Math.round(t.width)}×${Math.round(t.height)} trong ô ${Math.round(box.width)}×${Math.round(box.height)})`);
      }
    }
    return out;
  }, screenW);
}

export async function check(page: Page, path: string, scale = 100) {
  await page.goto(path);
  await page.waitForLoadState("networkidle").catch(() => undefined);
  // Phông EduLingua (không phải phông tạm của máy) – đúng như lần mở thứ hai trở đi
  await page.evaluate(async (s) => {
    // v0.12.1: phông dùng font-display: optional → tải xong phông rồi mới bỏ phông tạm, để trang hiển thị đúng phông EduLingua
    // (bỏ trước thì trình duyệt có thể giữ phông dự phòng của máy cho tới khi tải lại trang)
    const faces = ['400 1em "Be Vietnam Pro"', '500 1em "Be Vietnam Pro"', '600 1em "Be Vietnam Pro"', '700 1em "Be Vietnam Pro"', "500 1em Lexend", "600 1em Lexend", "700 1em Lexend", '500 1em "JetBrains Mono"', '700 1em "JetBrains Mono"'];
    await Promise.all(faces.map((f) => document.fonts.load(f, "Aă")));
    document.documentElement.classList.remove("fonts-pending");
    if (s !== 100) document.documentElement.style.fontSize = `${s}%`;
    await document.fonts.ready;
  }, scale);
  return (await overflowing(page, page.viewportSize()!.width)).map((x) => `${path}${scale !== 100 ? ` @${scale}%` : ""}: ${x}`);
}

