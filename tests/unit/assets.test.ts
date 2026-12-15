import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import manifest from "@/lib/stitch-assets.json";
import { resolveAsset } from "@/lib/assets";

describe("ảnh minh họa Stitch", () => {
  it("mọi ảnh trong danh sách đều có file WebP trong repository", () => {
    for (const m of manifest) {
      const f = join(process.cwd(), "public/images/stitch", `${m.key}.webp`);
      expect(existsSync(f), m.key).toBe(true);
      expect(statSync(f).size).toBeGreaterThan(1000);
      expect(readFileSync(f).subarray(8, 12).toString(), m.key).toBe("WEBP");
    }
  });
  it("khi chạy luôn dùng ảnh nội bộ, không dùng liên kết tạm thời", () => {
    for (const m of manifest) {
      const a = resolveAsset(m.key);
      expect(a.src).toBe(`/images/stitch/${m.key}.webp`);
      expect(a.src).not.toMatch(/googleusercontent|^https?:/);
    }
    expect(resolveAsset("khong-co").src).toBeNull();
  });
});
