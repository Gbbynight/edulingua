import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import manifest from "./stitch-assets.json";

export type AssetKey = (typeof manifest)[number]["key"];
export type ResolvedAsset = { src: string | null; alt: string; fallback: string };

const cache = new Map<string, ResolvedAsset>();

/**
 * Ưu tiên ảnh đã tải về máy chủ (public/images/stitch/*.webp – nhẹ, không phụ
 * thuộc Google). Nếu chưa chạy `npm run assets:fetch` thì dùng tạm liên kết gốc
 * của Stitch. Không có cả hai → component hiển thị khối màu dự phòng.
 */
export function resolveAsset(key: string): ResolvedAsset {
  const hit = cache.get(key);
  if (hit && process.env.NODE_ENV === "production") return hit;
  const item = manifest.find((m) => m.key === key);
  if (!item) return { src: null, alt: "", fallback: "from-slate-600 to-slate-800" };
  const local = `/images/stitch/${key}.webp`;
  const src = existsSync(join(process.cwd(), "public", local)) ? local : item.remote;
  const resolved = { src, alt: item.alt, fallback: item.fallback };
  cache.set(key, resolved);
  return resolved;
}
