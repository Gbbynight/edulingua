#!/usr/bin/env node
/**
 * Tải ảnh minh họa Stitch (lh3.googleusercontent.com) về máy chủ của mình,
 * nén sang WebP để tải nhanh trên mạng yếu.
 *
 *   npm run assets:fetch            # tải ảnh còn thiếu
 *   npm run assets:fetch -- --force # tải lại toàn bộ
 *
 * Sau khi chạy, website dùng ảnh nội bộ /images/stitch/<key>.webp thay vì
 * gọi sang Google. Lưu ý: liên kết ảnh Stitch có thể hết hạn – nên chạy sớm
 * và commit thư mục public/images/stitch.
 */
import { readFile, mkdir, access } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const force = process.argv.includes("--force");
const manifest = JSON.parse(await readFile(new URL("../src/lib/stitch-assets.json", import.meta.url), "utf8"));
const outDir = join(process.cwd(), "public", "images", "stitch");
await mkdir(outDir, { recursive: true });

let ok = 0, skipped = 0, failed = 0;
for (const item of manifest) {
  if (!item.remote) continue;
  const out = join(outDir, `${item.key}.webp`);
  if (!force) {
    try { await access(out); skipped++; continue; } catch {}
  }
  try {
    const res = await fetch(item.remote, { redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const width = item.key.startsWith("hero") || item.key.startsWith("auth") ? 1200 : 720;
    await sharp(buf).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    console.log(`✔ ${item.key}`);
    ok++;
  } catch (e) {
    console.error(`✘ ${item.key}: ${e.message}`);
    failed++;
  }
}
console.log(`\nHoàn tất: ${ok} ảnh mới, ${skipped} đã có, ${failed} lỗi.`);
if (failed) process.exitCode = 1;
