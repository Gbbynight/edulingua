-- EduLingua: nâng cấp CSDL 0018_teacher_exams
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
  IF last_ms IS DISTINCT FROM 1798381195204 THEN
    RAISE EXCEPTION 'CSDL không ở đúng trạng thái mong đợi (migration cuối phải là 0017_review_legacy). Không thay đổi gì. Gửi thông báo này cho người phụ trách kỹ thuật.';
  END IF;
END $$;
-- ===== 0018_teacher_exams =====
CREATE TABLE "teacher_exam_files" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exam_id" uuid NOT NULL,
	"role" varchar(10) NOT NULL,
	"name" varchar(255) NOT NULL,
	"mime" varchar(100) NOT NULL,
	"size_bytes" integer NOT NULL,
	"sha256" varchar(64) NOT NULL,
	"storage_key" varchar(200) NOT NULL,
	"extracted_from" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE "teacher_exams" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"owner_id" uuid NOT NULL,
	"title" varchar(160) NOT NULL,
	"grade" smallint,
	"kind" varchar(20) DEFAULT 'PRACTICE' NOT NULL,
	"level" varchar(20),
	"duration_minutes" smallint,
	"scale" real DEFAULT 10 NOT NULL,
	"school_year" varchar(9),
	"method" varchar(10) NOT NULL,
	"status" "content_status" DEFAULT 'DRAFT' NOT NULL,
	"content" jsonb DEFAULT '{"groups":[],"notes":[]}'::jsonb NOT NULL,
	"original" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"question_count" smallint DEFAULT 0 NOT NULL,
	"issue_count" smallint DEFAULT 0 NOT NULL,
	"client_key" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
ALTER TABLE "teacher_exam_files" ADD CONSTRAINT "teacher_exam_files_exam_id_teacher_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."teacher_exams"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "teacher_exams" ADD CONSTRAINT "teacher_exams_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;
CREATE UNIQUE INDEX "teacher_exam_files_uq" ON "teacher_exam_files" USING btree ("exam_id","sha256","name");
CREATE INDEX "teacher_exam_files_key_idx" ON "teacher_exam_files" USING btree ("storage_key");
CREATE UNIQUE INDEX "teacher_exams_client_uq" ON "teacher_exams" USING btree ("owner_id","client_key");
CREATE INDEX "teacher_exams_owner_idx" ON "teacher_exams" USING btree ("owner_id","status","updated_at");
INSERT INTO drizzle.__drizzle_migrations ("hash", "created_at") VALUES ('d2875cb309ee2f63efa516e852928653ab178654c7a221801d0808fa71016d75', 1798862921824);
RESET ROLE;
DO $$
BEGIN
  IF current_setting('edulingua.tam_cap_quyen', true) = 'co' THEN
    EXECUTE format('REVOKE %I FROM %I', 'edulingua_app', current_user);
  END IF;
END $$;
COMMIT;
SELECT 'Xong: đã nâng cấp 0018_teacher_exams' AS ket_qua;
