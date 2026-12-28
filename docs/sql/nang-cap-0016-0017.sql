-- EduLingua: nâng cấp CSDL 0016_smart_review, 0017_review_legacy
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
  IF last_ms IS DISTINCT FROM 1797948810638 THEN
    RAISE EXCEPTION 'CSDL không ở đúng trạng thái mong đợi (migration cuối phải là 0015_hsg_explanation_detail). Không thay đổi gì. Gửi thông báo này cho người phụ trách kỹ thuật.';
  END IF;
END $$;
-- ===== 0016_smart_review =====
CREATE TABLE "review_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"question_id" uuid NOT NULL,
	"request_id" uuid NOT NULL,
	"mode" varchar(10) NOT NULL,
	"source_question_id" uuid,
	"given" text,
	"correct" boolean NOT NULL,
	"stage_before" smallint,
	"stage_after" smallint,
	"advanced" boolean DEFAULT false NOT NULL,
	"early" boolean DEFAULT false NOT NULL,
	"next_review_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
ALTER TABLE "exam_questions" ADD COLUMN "knowledge_group" varchar(30);
ALTER TABLE "exam_questions" ADD COLUMN "knowledge_topic" varchar(60);
ALTER TABLE "exam_questions" ADD COLUMN "knowledge_set_by" uuid;
ALTER TABLE "exam_questions" ADD COLUMN "knowledge_set_at" timestamp with time zone;
ALTER TABLE "mistake_entries" ADD COLUMN "review_stage" smallint DEFAULT 0 NOT NULL;
ALTER TABLE "mistake_entries" ADD COLUMN "next_review_at" timestamp with time zone DEFAULT now();
-- v0.13: câu sai đã có trước Smart Review vào lịch ôn ở mốc 0, đến hạn từ lần sai gần nhất (không đánh dấu ghi nhớ, không đổi cột cũ)
UPDATE "mistake_entries" SET "next_review_at" = "updated_at";
ALTER TABLE "mistake_entries" ADD COLUMN "last_reviewed_at" timestamp with time zone;
ALTER TABLE "mistake_entries" ADD COLUMN "correct_streak" smallint DEFAULT 0 NOT NULL;
ALTER TABLE "mistake_entries" ADD COLUMN "review_count" integer DEFAULT 0 NOT NULL;
ALTER TABLE "mistake_entries" ADD COLUMN "lapse_count" integer DEFAULT 0 NOT NULL;
ALTER TABLE "mistake_entries" ADD COLUMN "best_stage" smallint DEFAULT 0 NOT NULL;
ALTER TABLE "mistake_entries" ADD COLUMN "mastered_at" timestamp with time zone;
ALTER TABLE "review_events" ADD CONSTRAINT "review_events_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "review_events" ADD CONSTRAINT "review_events_question_id_exam_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."exam_questions"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "review_events" ADD CONSTRAINT "review_events_source_question_id_exam_questions_id_fk" FOREIGN KEY ("source_question_id") REFERENCES "public"."exam_questions"("id") ON DELETE set null ON UPDATE no action;
CREATE UNIQUE INDEX "review_events_request_uq" ON "review_events" USING btree ("user_id","request_id");
CREATE INDEX "review_events_user_idx" ON "review_events" USING btree ("user_id","created_at");
CREATE INDEX "review_events_question_idx" ON "review_events" USING btree ("question_id");
ALTER TABLE "exam_questions" ADD CONSTRAINT "exam_questions_knowledge_set_by_users_id_fk" FOREIGN KEY ("knowledge_set_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
CREATE INDEX "mistakes_review_due_idx" ON "mistake_entries" USING btree ("user_id","next_review_at") WHERE "mistake_entries"."mastered_at" is null;
INSERT INTO drizzle.__drizzle_migrations ("hash", "created_at") VALUES ('3eb5dc70d85b4bc2163f7e3424a3e8535299ed349d8024f041a781196e43a182', 1798370162408);
-- ===== 0017_review_legacy =====
ALTER TABLE "mistake_entries" ADD COLUMN "review_enrolled_at" timestamp with time zone DEFAULT now();
ALTER TABLE "mistake_entries" ADD COLUMN "review_origin" varchar(8) DEFAULT 'LIVE' NOT NULL;
ALTER TABLE "mistake_entries" ADD COLUMN "synced_wrong_count" integer DEFAULT 0 NOT NULL;
ALTER TABLE "mistake_entries" ADD COLUMN "assisted_until" timestamp with time zone;
ALTER TABLE "review_events" ADD COLUMN "assisted" boolean DEFAULT false NOT NULL;
-- v0.13 (0017) – phân biệt câu sai có TRƯỚC khi triển khai Smart Review. Chỉ cập nhật cột mới; không xóa, không sửa cột cũ.
UPDATE "mistake_entries" SET "review_origin" = 'LEGACY', "synced_wrong_count" = "wrong_count";
-- Câu cũ ĐÃ KHẮC PHỤC (làm đúng lại trong bài thi) và chưa từng có lượt ôn Smart Review: chỉ giữ trong lịch sử, không tự vào lịch ôn.
-- Câu đã có lịch ôn / lịch sử ôn (review_count > 0, có review_events, mốc > 0 hoặc đã ghi nhớ) giữ nguyên lịch đang chạy.
UPDATE "mistake_entries" SET "review_enrolled_at" = NULL
WHERE "resolved" = true AND "review_count" = 0 AND "review_stage" = 0 AND "mastered_at" IS NULL
  AND NOT EXISTS (SELECT 1 FROM "review_events" e WHERE e."user_id" = "mistake_entries"."user_id" AND e."question_id" = "mistake_entries"."question_id");
-- Câu cũ chưa khắc phục: thời điểm vào lịch = lần sai gần nhất (đến hạn ngay).
UPDATE "mistake_entries" SET "review_enrolled_at" = "updated_at" WHERE "review_enrolled_at" IS NOT NULL AND "review_count" = 0;
INSERT INTO drizzle.__drizzle_migrations ("hash", "created_at") VALUES ('9ad97154b77caa0918fdaf61372ae32a1604d713b380b95f435f0679de31ed3f', 1798381195204);
RESET ROLE;
DO $$
BEGIN
  IF current_setting('edulingua.tam_cap_quyen', true) = 'co' THEN
    EXECUTE format('REVOKE %I FROM %I', 'edulingua_app', current_user);
  END IF;
END $$;
COMMIT;
SELECT 'Xong: đã nâng cấp 0016_smart_review, 0017_review_legacy' AS ket_qua;
