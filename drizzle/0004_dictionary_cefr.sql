ALTER TABLE "dictionary_entries" ALTER COLUMN "part_of_speech" SET DATA TYPE varchar(40);--> statement-breakpoint
ALTER TABLE "dictionary_entries" ALTER COLUMN "ipa_uk" SET DATA TYPE varchar(120);--> statement-breakpoint
ALTER TABLE "dictionary_entries" ALTER COLUMN "ipa_us" SET DATA TYPE varchar(120);--> statement-breakpoint
ALTER TABLE "dictionary_entries" ALTER COLUMN "ipa_us" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "dictionary_entries" ALTER COLUMN "definition_en" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "dictionary_entries" ALTER COLUMN "example" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "dictionary_entries" ADD COLUMN "cefr" varchar(2);--> statement-breakpoint
ALTER TABLE "dictionary_entries" ADD COLUMN "source" varchar(40);