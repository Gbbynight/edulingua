ALTER TABLE "exam_questions" ADD COLUMN "explanation_detail" jsonb;--> statement-breakpoint
ALTER TABLE "exam_questions" ADD COLUMN "content_hash" varchar(64);--> statement-breakpoint
ALTER TABLE "exam_sets" ADD COLUMN "source_note" varchar(300);--> statement-breakpoint
CREATE INDEX "exam_question_hash_idx" ON "exam_questions" USING btree ("content_hash");