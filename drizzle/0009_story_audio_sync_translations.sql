CREATE TABLE "story_audio_timings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"story_id" uuid NOT NULL,
	"audio_path" varchar(200) NOT NULL,
	"source" varchar(20) NOT NULL,
	"status" varchar(12) NOT NULL,
	"granularity" varchar(10) DEFAULT 'sentence' NOT NULL,
	"coverage" real DEFAULT 0 NOT NULL,
	"body_hash" varchar(64) NOT NULL,
	"words" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"sentences" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"voice" varchar(80),
	"error" text,
	"created_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "story_translations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"story_id" uuid NOT NULL,
	"sentence_index" integer NOT NULL,
	"source_text" text NOT NULL,
	"text_vi" text NOT NULL,
	"status" varchar(12) DEFAULT 'DRAFT' NOT NULL,
	"origin" varchar(12) NOT NULL,
	"updated_by" uuid,
	"approved_by" uuid,
	"approved_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "story_audio_timings" ADD CONSTRAINT "story_audio_timings_story_id_stories_id_fk" FOREIGN KEY ("story_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "story_audio_timings" ADD CONSTRAINT "story_audio_timings_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "story_translations" ADD CONSTRAINT "story_translations_story_id_stories_id_fk" FOREIGN KEY ("story_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "story_translations" ADD CONSTRAINT "story_translations_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "story_translations" ADD CONSTRAINT "story_translations_approved_by_users_id_fk" FOREIGN KEY ("approved_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "story_audio_timings_story_audio" ON "story_audio_timings" USING btree ("story_id","audio_path");--> statement-breakpoint
CREATE UNIQUE INDEX "story_translations_story_sentence" ON "story_translations" USING btree ("story_id","sentence_index");