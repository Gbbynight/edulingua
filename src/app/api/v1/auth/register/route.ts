import { NextResponse } from "next/server";
import { api, clientIp, readJson } from "@/server/http";
import { registerStudentSchema } from "@/lib/validation";
import { registerStudent } from "@/server/services/auth.service";
import { SESSION_COOKIE, isSecureRequest, sessionCookieOptions } from "@/server/auth/session";

/** Đăng ký tự phục vụ chỉ dành cho Học sinh. Tài khoản Giáo viên/Admin do Quản trị viên cấp. */
export const POST = api({ public: true }, async ({ req, db }) => {
  const input = registerStudentSchema.parse(await readJson(req));
  const ttl = Number(process.env.SESSION_TTL_HOURS ?? 168);
  const r = await registerStudent(db, input, { ip: clientIp(req), userAgent: req.headers.get("user-agent"), ttlHours: ttl });
  const res = NextResponse.json(
    { user: { id: r.userId, role: r.role }, redirectTo: "/student", joinedClass: r.joinedClass, classCodeRejected: r.classCodeRejected },
    { status: 201 },
  );
  res.cookies.set(SESSION_COOKIE, r.session.token, sessionCookieOptions(r.session.expiresAt, isSecureRequest(req)));
  return res;
});
