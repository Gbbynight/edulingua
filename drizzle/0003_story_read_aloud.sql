CREATE TYPE "public"."recording_status" AS ENUM('PENDING_AI', 'ASSESSED', 'FAILED');--> statement-breakpoint
CREATE TABLE "story_progress" (
	"user_id" uuid NOT NULL,
	"story_id" uuid NOT NULL,
	"sentences_read" integer[] DEFAULT '{}'::integer[] NOT NULL,
	"total_sentences" integer NOT NULL,
	"completed_at" timestamp with time zone,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "story_progress_user_id_story_id_pk" PRIMARY KEY("user_id","story_id")
);
--> statement-breakpoint
CREATE TABLE "story_recordings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"story_id" uuid NOT NULL,
	"sentence_index" smallint NOT NULL,
	"word_index" smallint,
	"target_text" text NOT NULL,
	"file_path" varchar(200) NOT NULL,
	"size_bytes" integer NOT NULL,
	"duration_ms" integer,
	"status" "recording_status" DEFAULT 'PENDING_AI' NOT NULL,
	"assessment" jsonb,
	"error_message" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "stories" ADD COLUMN "body" text;--> statement-breakpoint
ALTER TABLE "stories" ADD COLUMN "audio_path" varchar(200);--> statement-breakpoint
ALTER TABLE "stories" ADD COLUMN "audio_mime" varchar(60);--> statement-breakpoint
ALTER TABLE "stories" ADD COLUMN "source" text;--> statement-breakpoint
ALTER TABLE "stories" ADD COLUMN "rights_confirmed" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "stories" ADD COLUMN "created_by" uuid;--> statement-breakpoint
ALTER TABLE "story_progress" ADD CONSTRAINT "story_progress_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "story_progress" ADD CONSTRAINT "story_progress_story_id_stories_id_fk" FOREIGN KEY ("story_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "story_recordings" ADD CONSTRAINT "story_recordings_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "story_recordings" ADD CONSTRAINT "story_recordings_story_id_stories_id_fk" FOREIGN KEY ("story_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "story_recordings_user_story_idx" ON "story_recordings" USING btree ("user_id","story_id");--> statement-breakpoint
ALTER TABLE "stories" ADD CONSTRAINT "stories_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;