-- EduLingua: nâng cấp CSDL 0015_hsg_explanation_detail
-- Sinh bởi scripts/migration-sql.ts. Chạy MỘT lần trong Supabase → SQL Editor. Chỉ thêm bảng/cột/giá trị, không xóa dữ liệu.
BEGIN;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'edulingua_app') THEN
    RAISE EXCEPTION 'Không có tài khoản edulingua_app. Không thay đổi gì.';
  END IF;
  -- PostgreSQL 16+: cần quyền SET ROLE; bản cũ hơn: là thành viên là đủ
  IF NOT pg_has_role(current_user, 'edulingua_app', CASE WHEN current_setting('server_version_num')::int >= 160000 THEN 'SET' ELSE 'MEMBER' END) THEN
    EXECUTE format('GRANT %I TO %I', 'edulingua_app', current_user);
    PERFORM set_config('edulingua.tam_cap_quyen', 'co', true);
  END IF;
END $$;
SET LOCAL ROLE edulingua_app;
DO $$
DECLARE last_ms bigint;
BEGIN
  SELECT max(created_at) INTO last_ms FROM drizzle.__drizzle_migrations;
  IF last_ms IS DISTINCT FROM 1797784975179 THEN
    RAISE EXCEPTION 'CSDL không ở đúng trạng thái mong đợi (migration cuối phải là 0014_discover_lang_son). Không thay đổi gì. Gửi thông báo này cho người phụ trách kỹ thuật.';
  END IF;
END $$;
-- ===== 0015_hsg_explanation_detail =====
ALTER TABLE "exam_questions" ADD COLUMN "explanation_detail" jsonb;
ALTER TABLE "exam_questions" ADD COLUMN "content_hash" varchar(64);
ALTER TABLE "exam_sets" ADD COLUMN "source_note" varchar(300);
CREATE INDEX "exam_question_hash_idx" ON "exam_questions" USING btree ("content_hash");
INSERT INTO drizzle.__drizzle_migrations ("hash", "created_at") VALUES ('145094929110f41a943b2b4016df75892ade3b76e2eff0a41e0aa6dcfa4381b9', 1797948810638);
RESET ROLE;
DO $$
BEGIN
  IF current_setting('edulingua.tam_cap_quyen', true) = 'co' THEN
    EXECUTE format('REVOKE %I FROM %I', 'edulingua_app', current_user);
  END IF;
END $$;
COMMIT;
SELECT 'Xong: đã nâng cấp 0015_hsg_explanation_detail' AS ket_qua;
