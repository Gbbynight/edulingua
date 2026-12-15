CREATE TYPE "public"."exam_part" AS ENUM('LISTENING', 'LANGUAGE', 'READING', 'WRITING');--> statement-breakpoint
CREATE TYPE "public"."grading_status" AS ENUM('AUTO', 'PENDING_MANUAL', 'GRADED');--> statement-breakpoint
ALTER TYPE "public"."question_type" ADD VALUE 'ESSAY';--> statement-breakpoint
CREATE TABLE "exam_question_groups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exam_set_id" uuid NOT NULL,
	"position" smallint NOT NULL,
	"part" "exam_part" NOT NULL,
	"title" varchar(160) NOT NULL,
	"instructions" text NOT NULL,
	"passage" text,
	"audio_url" varchar(300),
	"transcript" text,
	"max_plays" smallint DEFAULT 2 NOT NULL
);
--> statement-breakpoint
ALTER TABLE "exam_attempts" ALTER COLUMN "score" SET DATA TYPE real;--> statement-breakpoint
ALTER TABLE "exam_attempts" ALTER COLUMN "max_score" SET DATA TYPE real;--> statement-breakpoint
ALTER TABLE "exam_attempts" ADD COLUMN "grading_status" "grading_status" DEFAULT 'AUTO' NOT NULL;--> statement-breakpoint
ALTER TABLE "exam_attempts" ADD COLUMN "manual_scores" jsonb DEFAULT '{}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "exam_attempts" ADD COLUMN "listen_counts" jsonb DEFAULT '{}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "exam_questions" ADD COLUMN "group_id" uuid;--> statement-breakpoint
ALTER TABLE "exam_questions" ADD COLUMN "curriculum_ref" varchar(12);--> statement-breakpoint
ALTER TABLE "exam_questions" ADD COLUMN "rubric" text;--> statement-breakpoint
ALTER TABLE "exam_question_groups" ADD CONSTRAINT "exam_question_groups_exam_set_id_exam_sets_id_fk" FOREIGN KEY ("exam_set_id") REFERENCES "public"."exam_sets"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "exam_group_pos_uq" ON "exam_question_groups" USING btree ("exam_set_id","position");--> statement-breakpoint
ALTER TABLE "exam_questions" ADD CONSTRAINT "exam_questions_group_id_exam_question_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."exam_question_groups"("id") ON DELETE set null ON UPDATE no action;