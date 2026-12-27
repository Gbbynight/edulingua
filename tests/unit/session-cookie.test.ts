import { afterEach, describe, expect, it } from "vitest";
import { isSecureRequest, sessionCookieOptions } from "@/server/auth/session";

const req = (h: Record<string, string>, protocol = "http:") => ({ headers: { get: (k: string) => h[k.toLowerCase()] ?? null }, nextUrl: { protocol } });

describe("cookie phiên (v0.12)", () => {
  const saved = process.env.COOKIE_SECURE;
  afterEach(() => {
    if (saved === undefined) delete process.env.COOKIE_SECURE;
    else process.env.COOKIE_SECURE = saved;
  });
  it("luôn HttpOnly, SameSite=Lax, path /", () => {
    const o = sessionCookieOptions(new Date(), true);
    expect(o).toMatchObject({ httpOnly: true, sameSite: "lax", path: "/", secure: true });
  });
  it("Secure khi yêu cầu qua HTTPS dù quên đặt COOKIE_SECURE", () => {
    delete process.env.COOKIE_SECURE;
    expect(isSecureRequest(req({ "x-forwarded-proto": "https" }))).toBe(true);
    expect(isSecureRequest(req({}, "https:"))).toBe(true);
  });
  it("http://localhost (chạy thử) không bắt Secure; COOKIE_SECURE=true thì luôn Secure", () => {
    delete process.env.COOKIE_SECURE;
    expect(isSecureRequest(req({}))).toBe(false);
    process.env.COOKIE_SECURE = "true";
    expect(isSecureRequest(req({}))).toBe(true);
  });
});
