-- EduLingua: nâng cấp CSDL 0011_lessons, 0012_placement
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
  IF last_ms IS DISTINCT FROM 1797431644862 THEN
    RAISE EXCEPTION 'CSDL không ở đúng trạng thái mong đợi (migration cuối phải là 0010_app_settings). Không thay đổi gì. Gửi thông báo này cho người phụ trách kỹ thuật.';
  END IF;
END $$;
-- ===== 0011_lessons =====
ALTER TYPE "public"."learning_module" ADD VALUE 'LESSONS';
CREATE TABLE "lesson_attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"lesson_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"lesson_version" integer NOT NULL,
	"answers" jsonb NOT NULL,
	"results" jsonb NOT NULL,
	"score" integer NOT NULL,
	"max_score" integer NOT NULL,
	"essay_pending" boolean DEFAULT false NOT NULL,
	"essay_points" integer,
	"teacher_comment" text,
	"reviewed_by" uuid,
	"reviewed_at" timestamp with time zone,
	"duration_seconds" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
CREATE TABLE "lessons" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" varchar(160) NOT NULL,
	"description" text,
	"grade" smallint,
	"cefr" "cefr_level",
	"skill" varchar(20) NOT NULL,
	"image_key" varchar(60),
	"status" "content_status" DEFAULT 'DRAFT' NOT NULL,
	"content" jsonb DEFAULT '{"items":[]}'::jsonb NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"created_by" uuid NOT NULL,
	"published_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
ALTER TABLE "lesson_attempts" ADD CONSTRAINT "lesson_attempts_lesson_id_lessons_id_fk" FOREIGN KEY ("lesson_id") REFERENCES "public"."lessons"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "lesson_attempts" ADD CONSTRAINT "lesson_attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "lesson_attempts" ADD CONSTRAINT "lesson_attempts_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "lessons" ADD CONSTRAINT "lessons_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;
CREATE INDEX "lesson_attempts_user_idx" ON "lesson_attempts" USING btree ("user_id","lesson_id","created_at");
CREATE INDEX "lesson_attempts_lesson_idx" ON "lesson_attempts" USING btree ("lesson_id","created_at");
CREATE INDEX "lessons_creator_idx" ON "lessons" USING btree ("created_by","updated_at");
CREATE INDEX "lessons_status_idx" ON "lessons" USING btree ("status");
INSERT INTO drizzle.__drizzle_migrations ("hash", "created_at") VALUES ('3ffab723319fcf15499f7bfa4b9d373d4bb39bca1a05030a971e2aac2ac8e18a', 1797602001676);
-- ===== 0012_placement =====
ALTER TYPE "public"."learning_module" ADD VALUE 'PLACEMENT';
CREATE TABLE "placement_attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"grade" smallint,
	"source_code" varchar(20) NOT NULL,
	"test" jsonb NOT NULL,
	"status" "attempt_status" DEFAULT 'IN_PROGRESS' NOT NULL,
	"answers" jsonb,
	"skipped" jsonb,
	"results" jsonb,
	"profile" jsonb,
	"listen_counts" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"duration_seconds" integer DEFAULT 0 NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"submitted_at" timestamp with time zone
);
ALTER TABLE "placement_attempts" ADD CONSTRAINT "placement_attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
CREATE INDEX "placement_user_idx" ON "placement_attempts" USING btree ("user_id","started_at");
INSERT INTO drizzle.__drizzle_migrations ("hash", "created_at") VALUES ('bf696004787c8df15a336431208b10c8c66a0e0b7199daa58fc9846d26108911', 1797756303648);
RESET ROLE;
DO $$
BEGIN
  IF current_setting('edulingua.tam_cap_quyen', true) = 'co' THEN
    EXECUTE format('REVOKE %I FROM %I', 'edulingua_app', current_user);
  END IF;
END $$;
COMMIT;
SELECT 'Xong: đã nâng cấp 0011_lessons, 0012_placement' AS ket_qua;
