CREATE TABLE "placement_bank_groups" (
	"key" varchar(40) PRIMARY KEY NOT NULL,
	"grade" smallint NOT NULL,
	"skill" varchar(20) NOT NULL,
	"difficulty" smallint NOT NULL,
	"title" varchar(160) NOT NULL,
	"instructions" text NOT NULL,
	"passage" text,
	"transcript" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "placement_bank_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(40) NOT NULL,
	"grade" smallint NOT NULL,
	"skill" varchar(20) NOT NULL,
	"difficulty" smallint NOT NULL,
	"kind" varchar(8) NOT NULL,
	"prompt" text NOT NULL,
	"options" jsonb,
	"answer" jsonb NOT NULL,
	"explanation_vi" text NOT NULL,
	"group_key" varchar(40),
	"status" "content_status" DEFAULT 'IN_REVIEW' NOT NULL,
	"source" varchar(20) DEFAULT 'AI_DRAFT' NOT NULL,
	"reviewed_by" uuid,
	"reviewed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "placement_bank_items_code_unique" UNIQUE("code")
);
--> statement-breakpoint
ALTER TABLE "placement_bank_items" ADD CONSTRAINT "placement_bank_items_group_key_placement_bank_groups_key_fk" FOREIGN KEY ("group_key") REFERENCES "public"."placement_bank_groups"("key") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "placement_bank_items" ADD CONSTRAINT "placement_bank_items_reviewed_by_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "placement_bank_grade_idx" ON "placement_bank_items" USING btree ("grade","skill","status");