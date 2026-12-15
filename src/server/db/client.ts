import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type DB = NodePgDatabase<typeof schema>;

const globalForDb = globalThis as unknown as { __edulinguaPool?: Pool; __edulinguaDb?: DB };

export function getDb(): DB {
  if (!globalForDb.__edulinguaDb) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("Thiếu biến môi trường DATABASE_URL");
    globalForDb.__edulinguaPool = new Pool({ connectionString: url, max: Number(process.env.DB_POOL_MAX ?? 10) });
    globalForDb.__edulinguaDb = drizzle(globalForDb.__edulinguaPool, {
      schema,
      // DB_LOG=1: in từng câu truy vấn (dùng khi đo hiệu năng)
      logger: process.env.DB_LOG === "1" ? { logQuery: (q) => console.log("[sql]", q.slice(0, 120)) } : false,
    });
  }
  return globalForDb.__edulinguaDb;
}

export async function closeDb() {
  await globalForDb.__edulinguaPool?.end();
  globalForDb.__edulinguaPool = undefined;
  globalForDb.__edulinguaDb = undefined;
}

export { schema };
