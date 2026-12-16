/**
 * Tạo biểu tượng ứng dụng (PWA, iPhone, Android) từ một bản vẽ SVG duy nhất – v0.8.9.
 * Chạy: npx tsx scripts/make-icons.ts  → public/icons/*.png, src/app/icon.svg
 */
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";

/** Biểu tượng: cuốn sách mở + sóng âm (đọc & nghe), nền xanh đêm → tím, điểm nhấn xanh ngọc. */
function svg(size: number, { maskable = false, rounded = true } = {}) {
  // maskable: nội dung nằm trong vùng an toàn 80% để Android cắt tròn/vuông không mất hình
  const s = maskable ? 0.72 : 0.86;
  const off = (1 - s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1E1B4B"/><stop offset="1" stop-color="#4338CA"/></linearGradient>
    <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2DD4BF"/><stop offset="1" stop-color="#5EEAD4"/></linearGradient>
  </defs>
  <rect width="512" height="512" ${rounded && !maskable ? 'rx="112"' : ""} fill="url(#bg)"/>
  <g transform="translate(${512 * off} ${512 * off}) scale(${s})">
    <!-- sóng âm -->
    <g fill="none" stroke="url(#wave)" stroke-width="22" stroke-linecap="round">
      <path d="M196 92 Q256 40 316 92"/>
      <path d="M160 64 Q256 -16 352 64" opacity="0.65"/>
    </g>
    <!-- sách mở -->
    <path d="M64 168 Q160 132 248 176 L248 420 Q160 380 64 412 Z" fill="#FFFFFF"/>
    <path d="M448 168 Q352 132 264 176 L264 420 Q352 380 448 412 Z" fill="#E0E7FF"/>
    <g fill="none" stroke="#94A3B8" stroke-width="12" stroke-linecap="round">
      <path d="M104 220 Q152 204 208 226"/><path d="M104 268 Q152 252 208 274"/><path d="M104 316 Q152 300 208 322"/>
    </g>
    <g fill="none" stroke="#2DD4BF" stroke-width="12" stroke-linecap="round">
      <path d="M304 226 Q360 204 408 220"/><path d="M304 274 Q360 252 408 268"/>
    </g>
    <path d="M304 322 Q360 300 408 316" fill="none" stroke="#F59E0B" stroke-width="12" stroke-linecap="round"/>
  </g>
</svg>`;
}

async function main() {
  mkdirSync("public/icons", { recursive: true });
  const out: [string, number, Parameters<typeof svg>[1]][] = [
    ["public/icons/icon-192.png", 192, {}],
    ["public/icons/icon-512.png", 512, {}],
    ["public/icons/maskable-512.png", 512, { maskable: true }],
    ["public/icons/apple-touch-icon.png", 180, { rounded: false }],
    ["public/icons/favicon-32.png", 32, {}],
  ];
  for (const [file, size, opt] of out) await sharp(Buffer.from(svg(size, opt))).png({ compressionLevel: 9 }).toFile(file);
  writeFileSync("src/app/icon.svg", svg(512));
  console.log("Đã tạo biểu tượng:", out.map((o) => o[0]).join(", "));
}
void main();
