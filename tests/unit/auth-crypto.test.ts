import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "@/server/auth/password";
import { generateSessionToken, hashToken } from "@/server/auth/session";

describe("mật khẩu & phiên", () => {
  it("băm Argon2id và xác minh", async () => {
    const h = await hashPassword("EduLingua@2026");
    expect(h.startsWith("$argon2id$")).toBe(true);
    expect(await verifyPassword(h, "EduLingua@2026")).toBe(true);
    expect(await verifyPassword(h, "sai-mat-khau1")).toBe(false);
  });
  it("hash không hợp lệ không làm sập hệ thống", async () => {
    expect(await verifyPassword("not-a-hash", "x")).toBe(false);
  });
  it("token phiên ngẫu nhiên, chỉ lưu SHA-256", () => {
    const a = generateSessionToken();
    const b = generateSessionToken();
    expect(a).not.toBe(b);
    expect(a.length).toBeGreaterThanOrEqual(40);
    expect(hashToken(a)).toMatch(/^[0-9a-f]{64}$/);
    expect(hashToken(a)).not.toContain(a);
  });
});
