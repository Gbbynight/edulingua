-- EduLingua: nâng cấp CSDL 0020_teacher_exam_ai
-- Sinh bởi scripts/migration-sql.ts. Chạy MỘT lần trong Supabase → SQL Editor. Chỉ thêm bảng/cột/giá trị, không xóa dữ liệu.
BEGIN;
-- Mỗi lần chờ khóa một bảng tối đa 5 giây; quá hạn → dừng, KHÔNG thay đổi gì (báo 'lock timeout'): bấm Run lại lúc vắng người hơn.
SET LOCAL lock_timeout = '5s';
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
  IF last_ms IS DISTINCT FROM 1798867197884 THEN
    RAISE EXCEPTION 'CSDL không ở đúng trạng thái mong đợi (migration cuối phải là 0019_teacher_exam_assign). Không thay đổi gì. Gửi thông báo này cho người phụ trách kỹ thuật.';
  END IF;
END $$;
-- ===== 0020_teacher_exam_ai =====
CREATE TABLE "ai_usage" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"exam_id" uuid,
	"task" varchar(12) NOT NULL,
	"model" varchar(60) NOT NULL,
	"request_key" varchar(64) NOT NULL,
	"state" varchar(10) DEFAULT 'RESERVED' NOT NULL,
	"items" smallint DEFAULT 0 NOT NULL,
	"cost_micros" integer NOT NULL,
	"input_tokens" integer DEFAULT 0 NOT NULL,
	"output_tokens" integer DEFAULT 0 NOT NULL,
	"error" varchar(40),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"finished_at" timestamp with time zone
);
CREATE TABLE "teacher_exam_suggestions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exam_id" uuid NOT NULL,
	"target" varchar(40) NOT NULL,
	"kind" varchar(10) NOT NULL,
	"hash" varchar(64) NOT NULL,
	"state" varchar(10) DEFAULT 'PENDING' NOT NULL,
	"payload" jsonb NOT NULL,
	"model" varchar(60) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
ALTER TABLE "ai_usage" ADD CONSTRAINT "ai_usage_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "ai_usage" ADD CONSTRAINT "ai_usage_exam_id_teacher_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."teacher_exams"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "teacher_exam_suggestions" ADD CONSTRAINT "teacher_exam_suggestions_exam_id_teacher_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."teacher_exams"("id") ON DELETE cascade ON UPDATE no action;
CREATE INDEX "ai_usage_created_idx" ON "ai_usage" USING btree ("created_at");
CREATE INDEX "ai_usage_user_idx" ON "ai_usage" USING btree ("user_id","created_at");
CREATE UNIQUE INDEX "teacher_exam_suggestions_uq" ON "teacher_exam_suggestions" USING btree ("exam_id","target","kind");
INSERT INTO drizzle.__drizzle_migrations ("hash", "created_at") VALUES ('6cb45f4d1818d97ec48f3acdb67754835f5300893b1302be7d9c0d9576a112dc', 1798879124942);
RESET ROLE;
DO $$
BEGIN
  IF current_setting('edulingua.tam_cap_quyen', true) = 'co' THEN
    EXECUTE format('REVOKE %I FROM %I', 'edulingua_app', current_user);
  END IF;
END $$;
COMMIT;
SELECT 'Xong: đã nâng cấp 0020_teacher_exam_ai' AS ket_qua;
