import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { instrumentPool } from "./query-stats";
import * as schema from "./schema";

export type DB = NodePgDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __edulinguaPool?: Pool; __edulinguaDb?: DB };

export function getDb(): DB {
  if (!globalForDb.__edulinguaDb) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("Thiếu biến môi trường DATABASE_URL");
    // Giữ kết nối rảnh 5 phút (mặc định của pg là 10 giây): mở kết nối mới tới Supabase ở xa tốn ~1,5 giây
    // (đo thực tế trên Vercel, v0.8.4) – người dùng thường dừng > 10 giây giữa hai lần bấm.
    const pool = new Pool({
      connectionString: url,
      max: Number(process.env.DB_POOL_MAX ?? 10),
      idleTimeoutMillis: Number(process.env.DB_IDLE_TIMEOUT_MS ?? 300_000),
      keepAlive: true,
    });
    // Kết nối rảnh bị máy chủ/pooler đóng → pg báo lỗi trên pool; bỏ kết nối đó (lần sau tự mở lại), không làm sập ứng dụng
    pool.on("error", (e) => console.warn("[db] kết nối rảnh bị đóng:", e.message));
    instrumentPool(pool);
    globalForDb.__edulinguaPool = pool;
    globalForDb.__edulinguaDb = drizzle(globalForDb.__edulinguaPool, {
      schema,
      // DB_LOG=1: in từng câu truy vấn (dùng khi đo hiệu năng)
      logger: process.env.DB_LOG === "1" ? { logQuery: (q) => console.log("[sql]", q.slice(0, 120)) } : false,
    });
  }
  return globalForDb.__edulinguaDb;
}

/** Pool kết nối (dùng cho đo đạc – /api/v1/health?detail=1). */
export function getPool(): Pool {
  getDb();
  return globalForDb.__edulinguaPool!;
}

export async function closeDb() {
  await globalForDb.__edulinguaPool?.end();
  globalForDb.__edulinguaPool = undefined;
  globalForDb.__edulinguaDb = undefined;
}

export { schema };
