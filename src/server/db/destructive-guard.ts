/**
 * Rào chắn cho thao tác XÓA SẠCH cơ sở dữ liệu (db:reset, kiểm thử tích hợp, E2E) – v0.8.5.
 * Không chỉ dựa vào NODE_ENV. Chỉ cho phép khi TẤT CẢ điều kiện đúng:
 *  1. Không phải môi trường production (NODE_ENV) và không chạy trên Vercel.
 *  2. Máy chủ CSDL là máy cục bộ (localhost/127.0.0.1/::1) – hoặc người dùng gõ xác nhận
 *     ALLOW_REMOTE_DB_RESET=<đúng tên CSDL> cho máy chủ thử nghiệm từ xa. Không bao giờ cho phép
 *     tên miền Supabase/Neon/AWS RDS… (dịch vụ thường dùng cho production).
 *  3. CSDL KHÔNG phải CSDL chính (DATABASE_URL gốc) khi đang chuẩn bị CSDL kiểm thử – so bằng định danh thật.
 *  4. CSDL chỉ chứa dữ liệu thử nghiệm: mọi tài khoản đều có email @edulingua.local
 *     (có tài khoản khác → coi là dữ liệu thật → từ chối, không có cách bỏ qua).
 */
import { Pool } from "pg";
import { hostOf, identityOf, identityOfUrl } from "./db-identity";

export class UnsafeResetError extends Error {}

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
const PRODUCTION_HOST_PATTERNS = [/supabase\.(co|com)$/i, /neon\.tech$/i, /rds\.amazonaws\.com$/i, /render\.com$/i, /railway\.app$/i, /azure\.com$/i];
export const DEMO_EMAIL_DOMAIN = "@edulingua.local";

export async function assertDisposableDatabase(url: string, opts: { purpose: string; mustDifferFrom?: string | null }) {
  const fail = (m: string): never => {
    throw new UnsafeResetError(`Từ chối ${opts.purpose}: ${m}`);
  };
  if (!url) fail("chưa có chuỗi kết nối CSDL.");
  if (process.env.NODE_ENV === "production") fail("đang ở môi trường production (NODE_ENV=production).");
  if (process.env.VERCEL) fail("đang chạy trên Vercel.");
  const host = hostOf(url);
  if (PRODUCTION_HOST_PATTERNS.some((p) => p.test(host))) fail(`máy chủ "${host}" là dịch vụ CSDL trực tuyến (thường là production).`);

  const pool = new Pool({ connectionString: url, max: 1, connectionTimeoutMillis: 10_000 });
  try {
    const id = await identityOf(pool);
    if (!LOCAL_HOSTS.has(host) && process.env.ALLOW_REMOTE_DB_RESET !== id.database) {
      fail(`máy chủ "${host}" không phải máy cục bộ. Nếu chắc chắn đây là CSDL thử nghiệm, đặt ALLOW_REMOTE_DB_RESET=${id.database}.`);
    }
    if (opts.mustDifferFrom && opts.mustDifferFrom !== url) {
      // v0.8.7: không kiểm tra được CSDL chính → TỪ CHỐI (trước đây bỏ qua và vẫn xóa).
      // Ngoại lệ duy nhất: máy chủ trả lời rõ "CSDL không tồn tại" (3D000) – khi đó chắc chắn không trùng.
      let other: Awaited<ReturnType<typeof identityOfUrl>> | null = null;
      try {
        other = await identityOfUrl(opts.mustDifferFrom);
      } catch (e) {
        const code = (e as { code?: string }).code;
        if (code !== "3D000") {
          fail(
            `không kiểm tra được CSDL chính (DATABASE_URL) để chắc chắn nó khác CSDL sẽ bị xóa (${code ?? (e as Error).message}). ` +
              "Hãy bật CSDL chính, sửa DATABASE_URL, hoặc bỏ biến DATABASE_URL nếu không dùng.",
          );
        }
      }
      if (other && other.key === id.key) fail("CSDL kiểm thử trùng với CSDL chính (DATABASE_URL) – kiểm thử sẽ xóa dữ liệu thật.");
    } else if (opts.mustDifferFrom && opts.mustDifferFrom === url) {
      fail("CSDL kiểm thử trùng với CSDL chính (DATABASE_URL).");
    }
    const hasUsers = (await pool.query<{ t: string | null }>(`select to_regclass('public.users')::text as t`)).rows[0].t;
    if (hasUsers) {
      const real = await pool.query<{ n: number; sample: string | null }>(
        `select count(*)::int as n, min(email) as sample from public.users where lower(email) not like $1`,
        [`%${DEMO_EMAIL_DOMAIN}`],
      );
      if (real.rows[0].n > 0) fail(`CSDL "${id.database}" có ${real.rows[0].n} tài khoản thật (không phải ${DEMO_EMAIL_DOMAIN}) – không được xóa.`);
    }
    return id;
  } finally {
    await pool.end();
  }
}
