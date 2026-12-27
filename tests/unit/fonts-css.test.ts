import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

/**
 * v0.12.1 – Phông chữ: không đổi phông giữa lúc đang xem trang (gây vẽ lại cả trang, LCP muộn),
 * chỉ tải bảng chữ Latin + tiếng Việt, tệp phông tồn tại.
 */
const root = resolve(__dirname, "../..");
const css = readFileSync(join(root, "src/app/fonts.css"), "utf8");
const layout = readFileSync(join(root, "src/app/layout.tsx"), "utf8");
const faces = css.match(/@font-face \{[^}]+\}/g) ?? [];

describe("fonts.css", () => {
  it("đủ 9 độ đậm × 2 bảng chữ, mỗi khai báo có font-display: optional và unicode-range", () => {
    expect(faces).toHaveLength(18);
    for (const f of faces) {
      expect(f).toContain("font-display: optional;");
      expect(f).toMatch(/unicode-range: U\+/);
    }
  });

  it("chỉ dùng tệp Latin, tiếng Việt và tệp có thật trong node_modules", () => {
    for (const f of faces) {
      const url = f.match(/url\("([^"]+)"\)/)![1];
      expect(url).toMatch(/-(latin|vietnamese)-\d{3}-normal\.woff2$/);
      expect(existsSync(resolve(root, "src/app", url))).toBe(true);
    }
  });

  it("bảng chữ tiếng Việt có đủ các chữ ă, đ, ơ, ư và dấu (U+1EA0–1EF9)", () => {
    const vi = faces.filter((f) => f.includes("-vietnamese-"));
    expect(vi).toHaveLength(9);
    for (const f of vi) expect(f).toMatch(/U\+0102-0103.*U\+0110-0111.*U\+01A0-01A1.*U\+01AF-01B0.*U\+1EA0-1EF9/);
  });
});

describe("layout.tsx – tải phông lần đầu", () => {
  const script = layout.match(/const FONT_DEFER_SCRIPT = `([^`]+)`/)![1];
  it("không bỏ fonts-pending trên trang đang xem (chỉ FontsReady bỏ khi chuyển trang)", () => {
    expect(script).toContain('classList.add("fonts-pending")');
    expect(script).not.toContain("classList.remove");
  });
  it("chỉ đặt cờ đã có phông khi MỌI phông trong danh sách đều tải được, danh sách đủ 9 độ đậm", () => {
    expect(script).toContain('if(!r[i].length)return;try{localStorage.setItem(k,"1")');
    const list = script.match(/var L=\[([^\]]+)\]/)![1].split("','");
    expect(list).toHaveLength(9);
  });
  it("không nạp lại các tệp phông Latin/tiếng Việt từ @fontsource (đã có trong fonts.css)", () => {
    expect(layout).not.toMatch(/@fontsource\/(be-vietnam-pro|lexend|jetbrains-mono)\//);
    expect(layout).toContain('import "./fonts.css"');
    expect(layout).toContain('import "@fontsource/noto-sans-mono/500.css"'); // IPA
  });
});
