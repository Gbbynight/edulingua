ALTER TABLE "dictionary_entries" ADD COLUMN "edited_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "dictionary_entries" ADD COLUMN "edited_by" uuid;--> statement-breakpoint
ALTER TABLE "story_progress" ADD COLUMN "sentences_listened" integer[] DEFAULT '{}'::integer[] NOT NULL;--> statement-breakpoint
ALTER TABLE "dictionary_entries" ADD CONSTRAINT "dictionary_entries_edited_by_users_id_fk" FOREIGN KEY ("edited_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
-- Điền bù dấu "đã sửa tay" cho mục từ do giáo viên/quản trị tạo hoặc sửa trước v0.8.5 (theo nhật ký), để cập nhật học liệu không điền lại ô họ đã xóa
UPDATE "dictionary_entries" d SET "edited_at" = a."at", "edited_by" = a."actor_id"
FROM (
  SELECT DISTINCT ON ("subject") "subject", "created_at" AS "at", "actor_id"
  FROM "audit_logs" WHERE "action" IN ('vocab.create', 'vocab.update') ORDER BY "subject", "created_at" DESC
) a
WHERE a."subject" = d."headword" || ' (' || d."part_of_speech" || ')' AND d."edited_at" IS NULL;
--> statement-breakpoint
UPDATE "dictionary_entries" SET "edited_at" = COALESCE("updated_at", now()) WHERE "source" = 'manual' AND "edited_at" IS NULL;
