/**
 * Đếm số truy vấn & thời gian CSDL của MỖI yêu cầu (v0.8.5) – để đo thực tế, kể cả trên Vercel.
 * Kết quả trả về trong header Server-Timing (xem ở DevTools → Network → Timing) và ghi log khi yêu cầu chậm.
 */
import { AsyncLocalStorage } from "node:async_hooks";
import type { Pool, PoolClient } from "pg";

export type QueryStats = { queries: number; dbMs: number; maxConcurrent: number; active: number };
const store = new AsyncLocalStorage<QueryStats>();

export function withQueryStats<T>(fn: () => Promise<T>): Promise<{ result: T; stats: QueryStats }> {
  const stats: QueryStats = { queries: 0, dbMs: 0, maxConcurrent: 0, active: 0 };
  return store.run(stats, async () => ({ result: await fn(), stats }));
}

function wrap<T extends { query: (...a: never[]) => unknown }>(target: T) {
  const orig = target.query.bind(target) as (...a: unknown[]) => unknown;
  (target as { query: unknown }).query = (...args: unknown[]) => {
    const s = store.getStore();
    const res = orig(...args);
    if (!s || !(res instanceof Promise)) return res;
    s.queries++;
    s.active++;
    s.maxConcurrent = Math.max(s.maxConcurrent, s.active);
    const t0 = performance.now();
    return res.finally(() => {
      s.active--;
      s.dbMs += performance.now() - t0;
    });
  };
}

/** Gắn bộ đếm vào pool (truy vấn thường) và các kết nối lấy riêng (giao dịch). */
export function instrumentPool(pool: Pool) {
  wrap(pool);
  pool.on("connect", (client: PoolClient) => wrap(client));
}

export function serverTiming(stats: QueryStats, totalMs: number) {
  return `db;desc="${stats.queries} truy van";dur=${stats.dbMs.toFixed(1)}, total;dur=${totalMs.toFixed(1)}`;
}
