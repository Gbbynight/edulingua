import { NextResponse } from "next/server";
import { api, clientIp, readJson } from "@/server/http";
import { loginSchema } from "@/lib/validation";
import { login } from "@/server/services/auth.service";
import { SESSION_COOKIE, isSecureRequest, sessionCookieOptions } from "@/server/auth/session";
import { safeNextPath } from "@/lib/learning";
import { homePathFor, rolesForPath } from "@/lib/rbac";

export const POST = api({ public: true }, async ({ req, db }) => {
  const body = (await readJson(req)) as Record<string, unknown>;
  const input = loginSchema.parse(body);
  const ttl = Number(process.env.SESSION_TTL_HOURS ?? 168);
  const r = await login(db, input.identifier, input.password, { ip: clientIp(req), userAgent: req.headers.get("user-agent"), ttlHours: ttl });

  // Chỉ chuyển tới "next" nếu đúng không gian của vai trò
  const next = safeNextPath(body.next);
  const allowed = next ? rolesForPath(next) : null;
  const redirectTo = next && (!allowed || allowed.includes(r.role)) ? next : homePathFor(r.role);

  const res = NextResponse.json({ user: { id: r.userId, role: r.role, fullName: r.fullName }, redirectTo });
  res.cookies.set(SESSION_COOKIE, r.session.token, sessionCookieOptions(r.session.expiresAt, isSecureRequest(req)));
  return res;
});
