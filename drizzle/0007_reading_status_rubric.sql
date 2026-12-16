ALTER TABLE "story_exercise_attempts" ADD COLUMN "teacher_rubric" jsonb;--> statement-breakpoint
ALTER TABLE "story_progress" ADD COLUMN "opened_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "story_progress" ADD COLUMN "seconds_spent" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "story_progress" ADD COLUMN "last_active_at" timestamp with time zone;--> statement-breakpoint
UPDATE "story_progress" SET "opened_at" = "updated_at" WHERE "opened_at" IS NULL;
