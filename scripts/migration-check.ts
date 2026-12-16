/**
 * Diễn tập migration trên BẢN SAO cơ sở dữ liệu và chứng minh không mất dữ liệu.
 *
 *   REHEARSAL_DATABASE_URL=postgres://.../ban_sao  npm run db:migration-check
 *
 * 1. Chụp "dấu vân tay" mọi bảng: số dòng + mã băm md5 của toàn bộ dữ liệu ở các cột đang có.
 * 2. Chạy các migration còn thiếu trên bản sao.
 * 3. Chụp lại trên ĐÚNG các cột cũ và so sánh → dữ liệu cũ phải giữ nguyên 100%.
 * Không bao giờ chạy trên DATABASE_URL (CSDL đang dùng).
 */
import { loadEnv } from "./load-env";
loadEnv();
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { identityOf, identityOfUrl } from "../src/server/db/db-identity";

type Snap = Map<string, { columns: string[]; rows: number; hash: string; colHash: Record<string, string> }>;
const q = (id: string) => '"' + id.replace(/"/g, '""') + '"';
const mask = (u: string) => {
  try {
    const x = new URL(u);
    return `${x.hostname}${x.port ? ":" + x.port : ""}${x.pathname}`;
  } catch {
    return "(URL không hợp lệ)";
  }
};

async function snapshot(pool: Pool, restrict?: Snap): Promise<Snap> {
  const cols = await pool.query<{ t: string; c: string }>(
    `select table_name t, column_name c from information_schema.columns where table_schema = 'public' order by table_name, ordinal_position`,
  );
  const byTable = new Map<string, string[]>();
  for (const r of cols.rows) byTable.set(r.t, [...(byTable.get(r.t) ?? []), r.c]);
  const out: Snap = new Map();
  for (const [t, all] of byTable) {
    const columns = restrict ? (restrict.get(t)?.columns ?? []).filter((c) => all.includes(c)) : all;
    if (restrict && !restrict.has(t)) continue;
    if (!columns.length) {
      out.set(t, { columns, rows: 0, hash: "", colHash: {} });
      continue;
    }
    const row = `(${columns.map(q).join(", ")})::text`;
    const res = await pool.query<Record<string, string | number>>(
      `select count(*)::int as n, md5(coalesce(string_agg(r, '|' order by r), '')) as h ${columns
        .map((c, i) => `, md5(coalesce(string_agg(${q(c)}::text, '|' order by ${q(c)}::text), '∅')) as c${i}`)
        .join("")} from (select ${row} as r, * from ${q(t)}) x`,
    );
    const r0 = res.rows[0];
    out.set(t, { columns, rows: Number(r0.n), hash: String(r0.h), colHash: Object.fromEntries(columns.map((c, i) => [c, String(r0["c" + i])])) });
  }
  return out;
}

async function main() {
  const url = process.env.REHEARSAL_DATABASE_URL;
  if (!url) throw new Error("Cần đặt REHEARSAL_DATABASE_URL = địa chỉ BẢN SAO cơ sở dữ liệu (xem docs/BACKUP-RESTORE.md).");
  // So sánh bằng ĐỊNH DANH THẬT của máy chủ (system_identifier + tên CSDL), không chỉ chuỗi kết nối:
  // pooler/direct, IP/tên miền, tham số khác nhau vẫn có thể là cùng một CSDL.
  const compareWith = [process.env.DATABASE_URL, process.env.PRODUCTION_DATABASE_URL].filter((u): u is string => Boolean(u));
  if (!compareWith.length) throw new Error("Cần DATABASE_URL (hoặc PRODUCTION_DATABASE_URL) = CSDL đang dùng để đối chiếu, bảo đảm bản sao là CSDL KHÁC.");
  console.log(`Bản sao: ${mask(url)}\n`);
  const pool = new Pool({ connectionString: url, max: 2 });
  try {
    const copyId = await identityOf(pool);
    for (const other of compareWith) {
      let id;
      try {
        id = await identityOfUrl(other);
      } catch (e) {
        throw new Error(`Không kết nối được CSDL đối chiếu ${mask(other)} để xác nhận bản sao là CSDL khác (${e instanceof Error ? e.message : e}). Dừng lại để an toàn.`);
      }
      if (id.key === copyId.key) throw new Error(`REHEARSAL_DATABASE_URL trỏ CÙNG cơ sở dữ liệu với ${mask(other)} (cùng định danh máy chủ "${copyId.database}") – chỉ được diễn tập trên bản sao.`);
    }
    console.log(`Đã xác nhận bản sao là CSDL khác (định danh ${copyId.system ? "system_identifier" : "thời điểm khởi động máy chủ"} + tên CSDL "${copyId.database}").`);
    const applied = await pool
      .query<{ n: number }>(`select count(*)::int n from drizzle.__drizzle_migrations`)
      .then((r) => r.rows[0].n)
      .catch(() => 0);
    console.log(`Migration đã có trên bản sao: ${applied}`);

    const before = await snapshot(pool);
    const t0 = Date.now();
    await migrate(drizzle(pool), { migrationsFolder: "./drizzle" });
    const ms = Date.now() - t0;
    const nowApplied = await pool.query<{ n: number }>(`select count(*)::int n from drizzle.__drizzle_migrations`).then((r) => r.rows[0].n);
    console.log(`Đã chạy ${nowApplied - applied} migration mới trong ${ms} ms\n`);

    const after = await snapshot(pool, before);
    const full = await snapshot(pool);
    let problems = 0;
    console.log("Bảng".padEnd(28) + "Số dòng trước → sau".padEnd(24) + "Dữ liệu cũ");
    for (const [t, b] of before) {
      const a = after.get(t);
      const changed = !a ? ["(bảng bị xóa)"] : b.columns.filter((c) => !a.columns.includes(c) || a.colHash[c] !== b.colHash[c]);
      const ok = a && a.rows === b.rows && a.hash === b.hash && !changed.length;
      if (!ok) problems++;
      console.log(t.padEnd(28) + `${b.rows} → ${a?.rows ?? "–"}`.padEnd(24) + (ok ? "✔ giữ nguyên" : `✘ THAY ĐỔI: ${changed.join(", ") || "số dòng"}`));
    }
    const newTables = [...full.keys()].filter((t) => !before.has(t));
    const newCols = [...full].flatMap(([t, s]) => (before.has(t) ? s.columns.filter((c) => !before.get(t)!.columns.includes(c)).map((c) => `${t}.${c}`) : []));
    if (newTables.length) console.log(`\nBảng mới: ${newTables.join(", ")}`);
    if (newCols.length) console.log(`Cột mới: ${newCols.join(", ")}`);
    console.log(problems ? `\n✘ CÓ ${problems} BẢNG BỊ THAY ĐỔI DỮ LIỆU CŨ – KHÔNG chạy migration này trên production.` : "\n✔ Không mất, không thay đổi dữ liệu cũ. Có thể chạy migration trên production SAU KHI đã sao lưu.");
    if (problems) process.exitCode = 1;
  } finally {
    await pool.end();
  }
}
main().catch((e) => {
  console.error("Lỗi:", e instanceof Error ? e.message : e);
  process.exit(1);
});
