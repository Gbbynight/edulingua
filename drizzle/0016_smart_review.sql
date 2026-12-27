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
--> statement-breakpoint
ALTER TABLE "exam_questions" ADD COLUMN "knowledge_group" varchar(30);--> statement-breakpoint
ALTER TABLE "exam_questions" ADD COLUMN "knowledge_topic" varchar(60);--> statement-breakpoint
ALTER TABLE "exam_questions" ADD COLUMN "knowledge_set_by" uuid;--> statement-breakpoint
ALTER TABLE "exam_questions" ADD COLUMN "knowledge_set_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "review_stage" smallint DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "next_review_at" timestamp with time zone DEFAULT now();--> statement-breakpoint
-- v0.13: câu sai đã có trước Smart Review vào lịch ôn ở mốc 0, đến hạn từ lần sai gần nhất (không đánh dấu ghi nhớ, không đổi cột cũ)
UPDATE "mistake_entries" SET "next_review_at" = "updated_at";--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "last_reviewed_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "correct_streak" smallint DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "review_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "lapse_count" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "best_stage" smallint DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "mistake_entries" ADD COLUMN "mastered_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "review_events" ADD CONSTRAINT "review_events_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "review_events" ADD CONSTRAINT "review_events_question_id_exam_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."exam_questions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "review_events" ADD CONSTRAINT "review_events_source_question_id_exam_questions_id_fk" FOREIGN KEY ("source_question_id") REFERENCES "public"."exam_questions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "review_events_request_uq" ON "review_events" USING btree ("user_id","request_id");--> statement-breakpoint
CREATE INDEX "review_events_user_idx" ON "review_events" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE INDEX "review_events_question_idx" ON "review_events" USING btree ("question_id");--> statement-breakpoint
ALTER TABLE "exam_questions" ADD CONSTRAINT "exam_questions_knowledge_set_by_users_id_fk" FOREIGN KEY ("knowledge_set_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "mistakes_review_due_idx" ON "mistake_entries" USING btree ("user_id","next_review_at") WHERE "mistake_entries"."mastered_at" is null;