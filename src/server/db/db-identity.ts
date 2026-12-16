/**
 * Định danh THẬT của một cơ sở dữ liệu (v0.8.5) – không dựa vào chuỗi kết nối.
 * Hai chuỗi kết nối khác nhau (pooler/direct, IP/tên miền, thêm tham số) vẫn có thể trỏ cùng một CSDL;
 * ngược lại hai chuỗi giống nhau sau khi bỏ mật khẩu có thể vẫn khác. Vì vậy hỏi chính máy chủ:
 *   - system_identifier: mã duy nhất của cụm PostgreSQL (tạo khi initdb), + tên CSDL;
 *   - dự phòng khi không đọc được: thời điểm khởi động máy chủ (tới micro-giây) + cổng + tên CSDL.
 */
import { Pool } from "pg";

export type DbIdentity = { key: string; database: string; system: string | null; startedAt: string; host: string };

/** Chuẩn hóa chuỗi kết nối để so sánh sơ bộ (bỏ mật khẩu/tham số, cổng mặc định, chữ thường). */
export function normalizeUrl(url: string): string {
  try {
    const u = new URL(url);
    return `${u.hostname.toLowerCase()}:${u.port || "5432"}/${decodeURIComponent(u.pathname.replace(/^\//, "")) || "postgres"}`;
  } catch {
    return url;
  }
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
}

export async function identityOf(pool: Pool): Promise<DbIdentity> {
  const base = await pool.query<{ db: string; started: string; port: number | null; addr: string | null }>(
    `select current_database() as db, pg_postmaster_start_time()::text as started, inet_server_port() as port, host(inet_server_addr()) as addr`,
  );
  const r = base.rows[0];
  let system: string | null = null;
  try {
    system = (await pool.query<{ s: string }>(`select system_identifier::text as s from pg_control_system()`)).rows[0]?.s ?? null;
  } catch {
    system = null; // không có quyền – dùng thời điểm khởi động máy chủ
  }
  const key = system ? `sys:${system}/${r.db}` : `start:${r.started}/${r.port ?? ""}/${r.db}`;
  return { key, database: r.db, system, startedAt: r.started, host: r.addr ?? "" };
}

export async function identityOfUrl(url: string): Promise<DbIdentity> {
  const pool = new Pool({ connectionString: url, max: 1, connectionTimeoutMillis: 10_000 });
  try {
    return await identityOf(pool);
  } finally {
    await pool.end();
  }
}

/** true nếu hai chuỗi kết nối trỏ cùng MỘT cơ sở dữ liệu thật. */
export async function sameDatabase(urlA: string, urlB: string): Promise<boolean> {
  if (normalizeUrl(urlA) === normalizeUrl(urlB)) return true;
  const [a, b] = await Promise.all([identityOfUrl(urlA), identityOfUrl(urlB)]);
  return a.key === b.key;
}
