ALTER TABLE "mistake_entries" ADD COLUMN "review_enrolled_at" timestamp with time zone DEFAULT now();--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "review_origin" varchar(8) DEFAULT 'LIVE' NOT NULL;--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "synced_wrong_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "assisted_until" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "review_events" ADD COLUMN "assisted" boolean DEFAULT false NOT NULL;--> statement-breakpoint
-- v0.13 (0017) – phân biệt câu sai có TRƯỚC khi triển khai Smart Review. Chỉ cập nhật cột mới; không xóa, không sửa cột cũ.
UPDATE "mistake_entries" SET "review_origin" = 'LEGACY', "synced_wrong_count" = "wrong_count";--> statement-breakpoint
-- Câu cũ ĐÃ KHẮC PHỤC (làm đúng lại trong bài thi) và chưa từng có lượt ôn Smart Review: chỉ giữ trong lịch sử, không tự vào lịch ôn.
-- Câu đã có lịch ôn / lịch sử ôn (review_count > 0, có review_events, mốc > 0 hoặc đã ghi nhớ) giữ nguyên lịch đang chạy.
UPDATE "mistake_entries" SET "review_enrolled_at" = NULL
WHERE "resolved" = true AND "review_count" = 0 AND "review_stage" = 0 AND "mastered_at" IS NULL
  AND NOT EXISTS (SELECT 1 FROM "review_events" e WHERE e."user_id" = "mistake_entries"."user_id" AND e."question_id" = "mistake_entries"."question_id");--> statement-breakpoint
-- Câu cũ chưa khắc phục: thời điểm vào lịch = lần sai gần nhất (đến hạn ngay).
UPDATE "mistake_entries" SET "review_enrolled_at" = "updated_at" WHERE "review_enrolled_at" IS NOT NULL AND "review_count" = 0;
