/**
 * Xuất các migration CHƯA chạy thành MỘT file SQL để dán vào SQL Editor của Supabase
 * (dùng khi không kết nối được bằng PowerShell). Không kết nối CSDL, chỉ đọc thư mục drizzle/.
 *
 *   npx tsx scripts/migration-sql.ts 0011_lessons [vai_trò_ứng_dụng] [--to=0012_…] [--placement-bank] > nang-cap.sql
 *
 * --to=<tag>: dừng ở migration đó (mặc định: tới migration mới nhất).
 *
 * --discover (v0.11.0): thêm 5 bài Khám phá Xứ Lạng (chờ duyệt) cùng giao dịch.
 * --placement-bank (v0.10.1): thêm 72 câu + 8 bài đọc/nghe của ngân hàng câu đầu vào (CHỜ DUYỆT,
 * ON CONFLICT DO NOTHING) ngay trong cùng giao dịch, sau khi tạo bảng.
 *
 * Nếu có `vai_trò_ứng_dụng` (vd edulingua_app – tài khoản website dùng, chủ sở hữu các bảng):
 * file tạm cho người chạy (postgres trong SQL Editor) hoạt động dưới danh nghĩa tài khoản đó
 * (SET LOCAL ROLE) để tạo bảng/sửa kiểu dữ liệu – bảng mới thuộc cùng chủ sở hữu với bảng cũ.
 * Quyền thành viên tạm thời được thu hồi ngay trong giao dịch (nếu trước đó chưa có).
 *
 * File sinh ra:
 *  - chạy trong MỘT giao dịch: lỗi ở bất kỳ câu nào → không thay đổi gì;
 *  - chờ khóa bảng tối đa 5 giây (lock_timeout): bảng đang bận thì dừng sạch, không làm treo website;
 *  - tự kiểm tra CSDL đang đúng ở migration ngay trước (nếu không → dừng, báo lỗi, không làm gì);
 *  - ghi sổ migration của drizzle (`drizzle.__drizzle_migrations`) giống hệt `npm run db:migrate`,
 *    để lần sau `db:migrate` không chạy lại.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import { placementBankInsertSql } from "../src/server/db/placement-bank-sql";
import { discoverInsertSql } from "../src/server/db/discover-sql";

const DIR = "./drizzle";
const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const withBank = process.argv.includes("--placement-bank");
const withDiscover = process.argv.includes("--discover");
const from = args[0];
const appRole = args[1];
if (appRole && !/^[a-z_][a-z0-9_]{0,62}$/.test(appRole)) {
  console.error("Tên vai trò không hợp lệ.");
  process.exit(1);
}
if (!from) {
  console.error("Cách dùng: npx tsx scripts/migration-sql.ts <tag migration đầu tiên chưa chạy, vd 0011_lessons>");
  process.exit(1);
}
const journal = JSON.parse(fs.readFileSync(`${DIR}/meta/_journal.json`, "utf8")) as { entries: { idx: number; tag: string; when: number }[] };
const start = journal.entries.findIndex((e) => e.tag === from);
if (start <= 0) {
  console.error(`Không tìm thấy migration "${from}" (hoặc đó là migration đầu tiên).`);
  process.exit(1);
}
const prev = journal.entries[start - 1];
const to = process.argv.find((a) => a.startsWith("--to="))?.slice(5);
const stop = to ? journal.entries.findIndex((e) => e.tag === to) : journal.entries.length - 1;
if (stop < start) {
  console.error(`Không tìm thấy migration "${to}" ở sau "${from}".`);
  process.exit(1);
}
const pending = journal.entries.slice(start, stop + 1);

const out: string[] = [];
out.push(`-- EduLingua: nâng cấp CSDL ${pending.map((e) => e.tag).join(", ")}`);
out.push(`-- Sinh bởi scripts/migration-sql.ts. Chạy MỘT lần trong Supabase → SQL Editor. Chỉ thêm bảng/cột/giá trị, không xóa dữ liệu.`);
out.push("BEGIN;");
// Website vẫn chạy trong lúc nâng cấp: mỗi lần chờ khóa một bảng tối đa 5 giây. Bảng đang bận (vd một giao dịch treo) thì dừng sạch,
// không thay đổi gì, thay vì giữ hàng đợi khiến mọi truy vấn của website trên bảng đó bị treo theo.
out.push("-- Mỗi lần chờ khóa một bảng tối đa 5 giây; quá hạn → dừng, KHÔNG thay đổi gì (báo 'lock timeout'): bấm Run lại lúc vắng người hơn.");
out.push("SET LOCAL lock_timeout = '5s';");
if (appRole) {
  // Tạm là thành viên của vai trò chủ sở hữu (nếu chưa), rồi chạy dưới vai trò đó trong giao dịch này
  out.push(`DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '${appRole}') THEN
    RAISE EXCEPTION 'Không có tài khoản ${appRole}. Không thay đổi gì.';
  END IF;
  -- PostgreSQL 16+: cần quyền SET ROLE; bản cũ hơn: là thành viên là đủ
  IF NOT pg_has_role(current_user, '${appRole}', CASE WHEN current_setting('server_version_num')::int >= 160000 THEN 'SET' ELSE 'MEMBER' END) THEN
    EXECUTE format('GRANT %I TO %I', '${appRole}', current_user);
    PERFORM set_config('edulingua.tam_cap_quyen', 'co', true);
  END IF;
END $$;`);
  out.push(`SET LOCAL ROLE ${appRole};`);
}
out.push(`DO $$
DECLARE last_ms bigint;
BEGIN
  SELECT max(created_at) INTO last_ms FROM drizzle.__drizzle_migrations;
  IF last_ms IS DISTINCT FROM ${prev.when} THEN
    RAISE EXCEPTION 'CSDL không ở đúng trạng thái mong đợi (migration cuối phải là ${prev.tag}). Không thay đổi gì. Gửi thông báo này cho người phụ trách kỹ thuật.';
  END IF;
END $$;`);
for (const e of pending) {
  const query = fs.readFileSync(`${DIR}/${e.tag}.sql`, "utf8");
  const hash = crypto.createHash("sha256").update(query).digest("hex");
  out.push(`-- ===== ${e.tag} =====`);
  for (const stmt of query.split("--> statement-breakpoint")) {
    const s = stmt.trim();
    if (s) out.push(s.endsWith(";") ? s : `${s};`);
  }
  out.push(`INSERT INTO drizzle.__drizzle_migrations ("hash", "created_at") VALUES ('${hash}', ${e.when});`);
}
if (withBank) {
  out.push("-- ===== Ngân hàng câu kiểm tra đầu vào (bản nháp AI, CHỜ GIÁO VIÊN DUYỆT) =====");
  out.push(...placementBankInsertSql());
  // Đếm ngay trong giao dịch (dưới vai trò chủ bảng) – sau đó người chạy có thể không còn quyền đọc bảng
  out.push(`SELECT set_config('edulingua.so_cau', (SELECT count(*) FROM placement_bank_items)::text, false), set_config('edulingua.cho_duyet', (SELECT count(*) FROM placement_bank_items WHERE status = 'IN_REVIEW')::text, false);`);
}
if (withDiscover) {
  out.push("-- ===== Khám phá Xứ Lạng: 5 bài mẫu (bản nháp AI, CHỜ GIÁO VIÊN DUYỆT) =====");
  out.push(...discoverInsertSql());
  out.push(`SELECT set_config('edulingua.so_bai_xu_lang', (SELECT count(*) FROM local_lessons)::text, false);`);
}
if (appRole) {
  out.push("RESET ROLE;");
  out.push(`DO $$
BEGIN
  IF current_setting('edulingua.tam_cap_quyen', true) = 'co' THEN
    EXECUTE format('REVOKE %I FROM %I', '${appRole}', current_user);
  END IF;
END $$;`);
}
out.push("COMMIT;");
out.push(
  withDiscover
    ? `SELECT 'Xong: đã nâng cấp ${pending.map((e) => e.tag).join(", ")}' AS ket_qua, current_setting('edulingua.so_bai_xu_lang') AS so_bai_xu_lang;`
    : withBank
    ? `SELECT 'Xong: đã nâng cấp ${pending.map((e) => e.tag).join(", ")}' AS ket_qua, current_setting('edulingua.so_cau') AS so_cau_dau_vao, current_setting('edulingua.cho_duyet') AS cho_duyet;`
    : `SELECT 'Xong: đã nâng cấp ${pending.map((e) => e.tag).join(", ")}' AS ket_qua;`,
);
process.stdout.write(out.join("\n") + "\n");
