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
--> statement-breakpoint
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
--> statement-breakpoint
ALTER TABLE "teacher_exam_files" ADD CONSTRAINT "teacher_exam_files_exam_id_teacher_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."teacher_exams"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exams" ADD CONSTRAINT "teacher_exams_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "teacher_exam_files_uq" ON "teacher_exam_files" USING btree ("exam_id","sha256","name");--> statement-breakpoint
CREATE INDEX "teacher_exam_files_key_idx" ON "teacher_exam_files" USING btree ("storage_key");--> statement-breakpoint
CREATE UNIQUE INDEX "teacher_exams_client_uq" ON "teacher_exams" USING btree ("owner_id","client_key");--> statement-breakpoint
CREATE INDEX "teacher_exams_owner_idx" ON "teacher_exams" USING btree ("owner_id","status","updated_at");