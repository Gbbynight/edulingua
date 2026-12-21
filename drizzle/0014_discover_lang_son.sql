CREATE TABLE "local_lessons" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"story_id" uuid NOT NULL,
	"place_key" varchar(60) NOT NULL,
	"position" smallint DEFAULT 100 NOT NULL,
	"meta" jsonb NOT NULL,
	"origin" varchar(12) DEFAULT 'AI_DRAFT' NOT NULL,
	"cover_path" varchar(200),
	"cover_mime" varchar(60),
	"cover_credit" text,
	"sources_reviewed_by" uuid,
	"sources_reviewed_at" timestamp with time zone,
	"updated_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "local_lessons_story_id_unique" UNIQUE("story_id")
);
--> statement-breakpoint
CREATE TABLE "tour_guide_talks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"story_id" uuid NOT NULL,
	"level" varchar(2) NOT NULL,
	"file_path" varchar(200) NOT NULL,
	"size_bytes" integer NOT NULL,
	"duration_ms" integer,
	"note_text" text,
	"status" varchar(12) DEFAULT 'SUBMITTED' NOT NULL,
	"rubric" jsonb,
	"total" smallint,
	"comment_vi" text,
	"reviewed_by" uuid,
	"reviewed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "local_lessons" ADD CONSTRAINT "local_lessons_story_id_stories_id_fk" FOREIGN KEY ("story_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "local_lessons" ADD CONSTRAINT "local_lessons_sources_reviewed_by_users_id_fk" FOREIGN KEY ("sources_reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "local_lessons" ADD CONSTRAINT "local_lessons_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tour_guide_talks" ADD CONSTRAINT "tour_guide_talks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tour_guide_talks" ADD CONSTRAINT "tour_guide_talks_story_id_stories_id_fk" FOREIGN KEY ("story_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tour_guide_talks" ADD CONSTRAINT "tour_guide_talks_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "local_lessons_place_idx" ON "local_lessons" USING btree ("place_key");--> statement-breakpoint
CREATE INDEX "tour_guide_talks_user_story_idx" ON "tour_guide_talks" USING btree ("user_id","story_id");--> statement-breakpoint
CREATE INDEX "tour_guide_talks_status_idx" ON "tour_guide_talks" USING btree ("status");