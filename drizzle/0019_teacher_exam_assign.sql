CREATE TABLE "teacher_exam_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"release_id" uuid NOT NULL,
	"class_id" uuid,
	"owner_id" uuid NOT NULL,
	"mode" varchar(10) NOT NULL,
	"instructions" varchar(1000),
	"duration_minutes" smallint,
	"max_attempts" smallint,
	"opens_at" timestamp with time zone,
	"due_at" timestamp with time zone,
	"shuffle_questions" boolean DEFAULT false NOT NULL,
	"shuffle_options" boolean DEFAULT false NOT NULL,
	"reveal_when" varchar(12) NOT NULL,
	"revealed_at" timestamp with time zone,
	"closed_at" timestamp with time zone,
	"client_key" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "teacher_exam_recordings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"submission_id" uuid NOT NULL,
	"question_id" varchar(40) NOT NULL,
	"file_path" varchar(200) NOT NULL,
	"size_bytes" integer NOT NULL,
	"duration_ms" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "teacher_exam_release_files" (
	"release_id" uuid NOT NULL,
	"file_id" uuid NOT NULL,
	"role" varchar(10) NOT NULL,
	"name" varchar(255) NOT NULL,
	"mime" varchar(100) NOT NULL,
	"size_bytes" integer NOT NULL,
	"sha256" varchar(64) NOT NULL,
	"storage_key" varchar(200) NOT NULL,
	CONSTRAINT "teacher_exam_release_files_release_id_file_id_pk" PRIMARY KEY("release_id","file_id")
);
--> statement-breakpoint
CREATE TABLE "teacher_exam_releases" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exam_id" uuid,
	"owner_id" uuid NOT NULL,
	"number" smallint NOT NULL,
	"source_version" integer NOT NULL,
	"title" varchar(160) NOT NULL,
	"grade" smallint,
	"kind" varchar(20) NOT NULL,
	"level" varchar(20),
	"duration_minutes" smallint,
	"scale" real NOT NULL,
	"school_year" varchar(9),
	"content" jsonb NOT NULL,
	"question_count" smallint NOT NULL,
	"share_status" varchar(10) DEFAULT 'NONE' NOT NULL,
	"share_note" text,
	"share_requested_at" timestamp with time zone,
	"reviewed_by" uuid,
	"reviewed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "teacher_exam_submissions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"assignment_id" uuid NOT NULL,
	"release_id" uuid NOT NULL,
	"student_id" uuid NOT NULL,
	"attempt_no" smallint NOT NULL,
	"status" "attempt_status" DEFAULT 'IN_PROGRESS' NOT NULL,
	"started_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deadline_at" timestamp with time zone,
	"submitted_at" timestamp with time zone,
	"auto_submitted" boolean DEFAULT false NOT NULL,
	"seed" integer NOT NULL,
	"answers" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"plays" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"marks" jsonb,
	"manual" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"score" real,
	"max_score" real,
	"grading_status" "grading_status" DEFAULT 'AUTO' NOT NULL,
	"feedback" text,
	"graded_by" uuid,
	"graded_at" timestamp with time zone,
	"last_saved_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "teacher_exam_assignments" ADD CONSTRAINT "teacher_exam_assignments_release_id_teacher_exam_releases_id_fk" FOREIGN KEY ("release_id") REFERENCES "public"."teacher_exam_releases"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_assignments" ADD CONSTRAINT "teacher_exam_assignments_class_id_classes_id_fk" FOREIGN KEY ("class_id") REFERENCES "public"."classes"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_assignments" ADD CONSTRAINT "teacher_exam_assignments_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_recordings" ADD CONSTRAINT "teacher_exam_recordings_submission_id_teacher_exam_submissions_id_fk" FOREIGN KEY ("submission_id") REFERENCES "public"."teacher_exam_submissions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_release_files" ADD CONSTRAINT "teacher_exam_release_files_release_id_teacher_exam_releases_id_fk" FOREIGN KEY ("release_id") REFERENCES "public"."teacher_exam_releases"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_releases" ADD CONSTRAINT "teacher_exam_releases_exam_id_teacher_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."teacher_exams"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_releases" ADD CONSTRAINT "teacher_exam_releases_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_releases" ADD CONSTRAINT "teacher_exam_releases_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_submissions" ADD CONSTRAINT "teacher_exam_submissions_assignment_id_teacher_exam_assignments_id_fk" FOREIGN KEY ("assignment_id") REFERENCES "public"."teacher_exam_assignments"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_submissions" ADD CONSTRAINT "teacher_exam_submissions_release_id_teacher_exam_releases_id_fk" FOREIGN KEY ("release_id") REFERENCES "public"."teacher_exam_releases"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_submissions" ADD CONSTRAINT "teacher_exam_submissions_student_id_users_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "teacher_exam_submissions" ADD CONSTRAINT "teacher_exam_submissions_graded_by_users_id_fk" FOREIGN KEY ("graded_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "teacher_exam_assignments_client_uq" ON "teacher_exam_assignments" USING btree ("owner_id","client_key","class_id");--> statement-breakpoint
CREATE INDEX "teacher_exam_assignments_class_idx" ON "teacher_exam_assignments" USING btree ("class_id","created_at");--> statement-breakpoint
CREATE INDEX "teacher_exam_assignments_owner_idx" ON "teacher_exam_assignments" USING btree ("owner_id","created_at");--> statement-breakpoint
CREATE INDEX "teacher_exam_assignments_release_idx" ON "teacher_exam_assignments" USING btree ("release_id");--> statement-breakpoint
CREATE UNIQUE INDEX "teacher_exam_recordings_uq" ON "teacher_exam_recordings" USING btree ("submission_id","question_id");--> statement-breakpoint
CREATE INDEX "teacher_exam_release_files_key_idx" ON "teacher_exam_release_files" USING btree ("storage_key");--> statement-breakpoint
CREATE UNIQUE INDEX "teacher_exam_releases_uq" ON "teacher_exam_releases" USING btree ("exam_id","number");--> statement-breakpoint
CREATE INDEX "teacher_exam_releases_share_idx" ON "teacher_exam_releases" USING btree ("share_status","share_requested_at");--> statement-breakpoint
CREATE INDEX "teacher_exam_releases_owner_idx" ON "teacher_exam_releases" USING btree ("owner_id");--> statement-breakpoint
CREATE UNIQUE INDEX "teacher_exam_submissions_no_uq" ON "teacher_exam_submissions" USING btree ("assignment_id","student_id","attempt_no");--> statement-breakpoint
CREATE UNIQUE INDEX "teacher_exam_submissions_open_uq" ON "teacher_exam_submissions" USING btree ("assignment_id","student_id") WHERE "teacher_exam_submissions"."status" = 'IN_PROGRESS';--> statement-breakpoint
CREATE INDEX "teacher_exam_submissions_student_idx" ON "teacher_exam_submissions" USING btree ("student_id","started_at");--> statement-breakpoint
CREATE INDEX "teacher_exam_submissions_release_idx" ON "teacher_exam_submissions" USING btree ("release_id");