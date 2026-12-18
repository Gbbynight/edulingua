import { NextResponse, type NextRequest } from "next/server";
import { serverTiming, withQueryStats } from "./db/query-stats";
import { ZodError } from "zod";
import { getDb, type DB } from "./db/client";
import { SESSION_COOKIE, validateSessionToken, type SessionUser } from "./auth/session";
import { can, type Permission } from "@/lib/rbac";
import { fieldErrors } from "@/lib/validation";

/** Lỗi nghiệp vụ có mã HTTP rõ ràng, thông điệp tiếng Việt cho người dùng. */
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: Record<string, string>,
  ) {
    super(message);
  }
}

export function jsonError(status: number, code: string, message: string, details?: Record<string, string>) {
  return NextResponse.json({ error: { code, message, ...(details ? { details } : {}) } }, { status });
}

const UNSAFE = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/**
 * Chống CSRF cho API dùng cookie: yêu cầu thay đổi dữ liệu phải có
 * Origin trùng host của chính website.
 */
export function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const o = new URL(origin);
    const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
    if (o.host === host) return true;
    const app = process.env.APP_URL ? new URL(process.env.APP_URL) : null;
    return app !== null && o.host === app.host;
  } catch {
    return false;
  }
}

export function clientIp(req: NextRequest): string | null {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? req.headers.get("x-real-ip") ?? null;
}

type Ctx<P> = { req: NextRequest; db: DB; user: SessionUser; params: P };
type PublicCtx<P> = { req: NextRequest; db: DB; user: SessionUser | null; params: P };

type Options = { permission?: Permission; public?: false } | { public: true; permission?: undefined };

/** Yêu cầu API chậm hơn ngưỡng này (ms) được ghi log kèm số truy vấn – xem trong Vercel → Logs. */
const SLOW_MS = Number(process.env.SLOW_REQUEST_MS ?? 1000);

/**
 * Bọc Route Handler: kiểm tra Origin, phiên đăng nhập, quyền RBAC và chuẩn hóa lỗi.
 */
export function api<P = Record<string, string>>(
  options: { public: true },
  handler: (ctx: PublicCtx<P>) => Promise<Response>,
): (req: NextRequest, ctx: { params: Promise<P> }) => Promise<Response>;
export function api<P = Record<string, string>>(
  options: { permission?: Permission },
  handler: (ctx: Ctx<P>) => Promise<Response>,
): (req: NextRequest, ctx: { params: Promise<P> }) => Promise<Response>;
export function api<P>(options: Options, handler: (ctx: never) => Promise<Response>) {
  const inner = innerApi<P>(options, handler);
  return async (req: NextRequest, routeCtx: { params: Promise<P> }) => {
    const t0 = performance.now();
    const { result: res, stats } = await withQueryStats(() => inner(req, routeCtx));
    const total = performance.now() - t0;
    try {
      res.headers.set("Server-Timing", serverTiming(stats, total));
    } catch {
      /* header bất biến (vd. Response.redirect) – bỏ qua việc gắn số đo, không ảnh hưởng dữ liệu */
    }
    if (total > SLOW_MS) console.warn(`[api] chậm ${req.method} ${req.nextUrl.pathname}: ${total.toFixed(0)} ms, ${stats.queries} truy vấn, CSDL ${stats.dbMs.toFixed(0)} ms`);
    return res;
  };
}

function innerApi<P>(options: Options, handler: (ctx: never) => Promise<Response>) {
  return async (req: NextRequest, routeCtx: { params: Promise<P> }) => {
    try {
      if (UNSAFE.has(req.method) && !isSameOrigin(req)) {
        return jsonError(403, "BAD_ORIGIN", "Yêu cầu không hợp lệ (sai nguồn gửi).");
      }
      const db = getDb();
      const user = await validateSessionToken(db, req.cookies.get(SESSION_COOKIE)?.value);
      const params = (await routeCtx?.params) ?? ({} as P);
      if (!options.public) {
        if (!user) return jsonError(401, "UNAUTHENTICATED", "Bạn cần đăng nhập để tiếp tục.");
        if (options.permission && !can(user.role, options.permission)) {
          return jsonError(403, "FORBIDDEN", "Bạn không có quyền thực hiện thao tác này.");
        }
      }
      return await (handler as (c: PublicCtx<P>) => Promise<Response>)({ req, db, user, params });
    } catch (err) {
      if (err instanceof ApiError) return jsonError(err.status, err.code, err.message, err.details);
      if (err instanceof ZodError) return jsonError(422, "VALIDATION", "Dữ liệu chưa hợp lệ.", fieldErrors(err));
      if (err instanceof SyntaxError) return jsonError(400, "BAD_JSON", "Dữ liệu gửi lên không đúng định dạng.");
      console.error("[api] unhandled", err);
      return jsonError(500, "INTERNAL", "Hệ thống gặp sự cố. Vui lòng thử lại sau.");
    }
  };
}

export async function readJson(req: NextRequest, maxChars = 64_000): Promise<unknown> {
  const text = await req.text();
  if (text.length > maxChars) throw new ApiError(413, "TOO_LARGE", "Dữ liệu quá lớn.");
  return text ? JSON.parse(text) : {};
}

/** Đọc form multipart, chặn sớm theo Content-Length. */
export async function readForm(req: NextRequest, maxBytes: number): Promise<FormData> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > maxBytes) throw new ApiError(413, "TOO_LARGE", `Dữ liệu tải lên tối đa ${Math.round(maxBytes / 1024 / 1024)} MB.`);
  try {
    return await req.formData();
  } catch {
    throw new ApiError(400, "BAD_FORM", "Dữ liệu tải lên không đúng định dạng.");
  }
}
