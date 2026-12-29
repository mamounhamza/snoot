CREATE TABLE "dupe" (
	"original_id" text NOT NULL,
	"dupe_id" text NOT NULL,
	"closeness" text NOT NULL,
	"difference" text,
	"sources" jsonb NOT NULL,
	CONSTRAINT "dupe_original_id_dupe_id_pk" PRIMARY KEY("original_id","dupe_id"),
	CONSTRAINT "not_its_own_dupe" CHECK ("dupe"."original_id" <> "dupe"."dupe_id")
);
--> statement-breakpoint
ALTER TABLE "fragrance" ADD COLUMN "notes" jsonb DEFAULT '{"top":[],"heart":[],"base":[]}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "fragrance" ADD COLUMN "price_usd" integer;--> statement-breakpoint
ALTER TABLE "fragrance" ADD COLUMN "size_ml" integer;--> statement-breakpoint
ALTER TABLE "fragrance" ADD COLUMN "source_url" text;--> statement-breakpoint
ALTER TABLE "dupe" ADD CONSTRAINT "dupe_original_id_fragrance_id_fk" FOREIGN KEY ("original_id") REFERENCES "public"."fragrance"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dupe" ADD CONSTRAINT "dupe_dupe_id_fragrance_id_fk" FOREIGN KEY ("dupe_id") REFERENCES "public"."fragrance"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "dupe_of" ON "dupe" USING btree ("dupe_id");