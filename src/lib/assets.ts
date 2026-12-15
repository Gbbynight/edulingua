import manifest from "./stitch-assets.json";

export type AssetKey = (typeof manifest)[number]["key"];
export type ResolvedAsset = { src: string | null; alt: string; fallback: string };

/**
 * Ảnh minh họa Stitch luôn lấy từ file WebP đã lưu trong repository (public/images/stitch/*.webp),
 * KHÔNG dùng liên kết tạm thời lh3.googleusercontent.com khi chạy (liên kết có thể hết hạn).
 * Không kiểm tra ổ đĩa lúc chạy: trên Vercel thư mục public/ được phục vụ qua CDN, không nằm trong hàm máy chủ.
 * Kiểm thử `tests/unit/assets.test.ts` bảo đảm mọi ảnh trong danh sách đều có file.
 * Trường `remote` chỉ dùng cho lệnh `npm run assets:fetch` (tải lại ảnh gốc khi cần).
 */
export function resolveAsset(key: string): ResolvedAsset {
  const item = manifest.find((m) => m.key === key);
  if (!item) return { src: null, alt: "", fallback: "from-slate-600 to-slate-800" };
  return { src: `/images/stitch/${key}.webp`, alt: item.alt, fallback: item.fallback };
}
