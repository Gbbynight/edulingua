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
--> statement-breakpoint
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
--> statement-breakpoint
ALTER TABLE "ai_usage" ADD CONSTRAINT "ai_usage_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_usage" ADD CONSTRAINT "ai_usage_exam_id_teacher_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."teacher_exams"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_suggestions" ADD CONSTRAINT "teacher_exam_suggestions_exam_id_teacher_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."teacher_exams"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "ai_usage_created_idx" ON "ai_usage" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "ai_usage_user_idx" ON "ai_usage" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "teacher_exam_suggestions_uq" ON "teacher_exam_suggestions" USING btree ("exam_id","target","kind");