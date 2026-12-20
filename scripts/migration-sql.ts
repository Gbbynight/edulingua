/**
 * Xuất các migration CHƯA chạy thành MỘT file SQL để dán vào SQL Editor của Supabase
 * (dùng khi không kết nối được bằng PowerShell). Không kết nối CSDL, chỉ đọc thư mục drizzle/.
 *
 *   npx tsx scripts/migration-sql.ts 0011_lessons [vai_trò_ứng_dụng] > nang-cap.sql
 *
 * Nếu có `vai_trò_ứng_dụng` (vd edulingua_app – tài khoản website dùng, chủ sở hữu các bảng):
 * file tạm cho người chạy (postgres trong SQL Editor) hoạt động dưới danh nghĩa tài khoản đó
 * (SET LOCAL ROLE) để tạo bảng/sửa kiểu dữ liệu – bảng mới thuộc cùng chủ sở hữu với bảng cũ.
 * Quyền thành viên tạm thời được thu hồi ngay trong giao dịch (nếu trước đó chưa có).
 *
 * File sinh ra:
 *  - chạy trong MỘT giao dịch: lỗi ở bất kỳ câu nào → không thay đổi gì;
 *  - tự kiểm tra CSDL đang đúng ở migration ngay trước (nếu không → dừng, báo lỗi, không làm gì);
 *  - ghi sổ migration của drizzle (`drizzle.__drizzle_migrations`) giống hệt `npm run db:migrate`,
 *    để lần sau `db:migrate` không chạy lại.
 */
import crypto from "node:crypto";
import fs from "node:fs";

const DIR = "./drizzle";
const from = process.argv[2];
const appRole = process.argv[3];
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
const pending = journal.entries.slice(start);

const out: string[] = [];
out.push(`-- EduLingua: nâng cấp CSDL ${pending.map((e) => e.tag).join(", ")}`);
out.push(`-- Sinh bởi scripts/migration-sql.ts. Chạy MỘT lần trong Supabase → SQL Editor. Chỉ thêm bảng/cột/giá trị, không xóa dữ liệu.`);
out.push("BEGIN;");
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
out.push(`SELECT 'Xong: đã nâng cấp ${pending.map((e) => e.tag).join(", ")}' AS ket_qua;`);
process.stdout.write(out.join("\n") + "\n");
