import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { SESSION_COOKIE, deleteSession, isSecureRequest } from "@/server/auth/session";

export const POST = api({ public: true }, async ({ req, db }) => {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (token) await deleteSession(db, token);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, secure: isSecureRequest(req), path: "/", expires: new Date(0), sameSite: "lax" });
  res.headers.set("Clear-Site-Data", '"cache"'); // xóa bộ nhớ đệm HTTP của trình duyệt sau khi đăng xuất (máy dùng chung)
  return res;
});
