import { NextResponse, type NextRequest } from "next/server";

/**
 * Lớp chặn sớm (optimistic): chưa có cookie phiên → chuyển tới /login.
 * Đây KHÔNG phải nơi kiểm tra quyền chính thức – vai trò được kiểm tra lại
 * ở server layout (requireRole) và ở từng API (api({ permission })).
 */
export function proxy(req: NextRequest) {
  const hasSession = Boolean(req.cookies.get("el_session")?.value);
  if (!hasSession) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(req.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/student/:path*", "/exam/:path*", "/teacher/:path*", "/admin/:path*"],
};
