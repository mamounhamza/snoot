CREATE TABLE "follow" (
	"user_id" text NOT NULL,
	"followed_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "follow_user_id_followed_id_pk" PRIMARY KEY("user_id","followed_id"),
	CONSTRAINT "not_following_yourself" CHECK ("follow"."user_id" <> "follow"."followed_id")
);
--> statement-breakpoint
CREATE TABLE "good_nose" (
	"user_id" text NOT NULL,
	"ranked_by_id" text NOT NULL,
	"fragrance_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "good_nose_user_id_ranked_by_id_fragrance_id_pk" PRIMARY KEY("user_id","ranked_by_id","fragrance_id")
);
--> statement-breakpoint
CREATE TABLE "passed_scent" (
	"user_id" text NOT NULL,
	"to_id" text NOT NULL,
	"fragrance_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "passed_scent_user_id_to_id_fragrance_id_pk" PRIMARY KEY("user_id","to_id","fragrance_id")
);
--> statement-breakpoint
CREATE TABLE "scent_list" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"title" text NOT NULL,
	"is_public" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "scent_list_item" (
	"list_id" text NOT NULL,
	"fragrance_id" text NOT NULL,
	"added_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "scent_list_item_list_id_fragrance_id_pk" PRIMARY KEY("list_id","fragrance_id")
);
--> statement-breakpoint
ALTER TABLE "collection_item" ADD COLUMN "ranked_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "profile" ADD COLUMN "show_wishlist" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "profile" ADD COLUMN "show_wears" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "follow" ADD CONSTRAINT "follow_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "follow" ADD CONSTRAINT "follow_followed_id_user_id_fk" FOREIGN KEY ("followed_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "good_nose" ADD CONSTRAINT "good_nose_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "good_nose" ADD CONSTRAINT "good_nose_ranked_by_id_user_id_fk" FOREIGN KEY ("ranked_by_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "good_nose" ADD CONSTRAINT "good_nose_fragrance_id_fragrance_id_fk" FOREIGN KEY ("fragrance_id") REFERENCES "public"."fragrance"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "passed_scent" ADD CONSTRAINT "passed_scent_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "passed_scent" ADD CONSTRAINT "passed_scent_to_id_user_id_fk" FOREIGN KEY ("to_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "passed_scent" ADD CONSTRAINT "passed_scent_fragrance_id_fragrance_id_fk" FOREIGN KEY ("fragrance_id") REFERENCES "public"."fragrance"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "scent_list" ADD CONSTRAINT "scent_list_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "scent_list_item" ADD CONSTRAINT "scent_list_item_list_id_scent_list_id_fk" FOREIGN KEY ("list_id") REFERENCES "public"."scent_list"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "scent_list_item" ADD CONSTRAINT "scent_list_item_fragrance_id_fragrance_id_fk" FOREIGN KEY ("fragrance_id") REFERENCES "public"."fragrance"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "follow_followed" ON "follow" USING btree ("followed_id");--> statement-breakpoint
CREATE INDEX "good_nose_for" ON "good_nose" USING btree ("ranked_by_id");--> statement-breakpoint
CREATE INDEX "passed_to" ON "passed_scent" USING btree ("to_id");--> statement-breakpoint
CREATE INDEX "list_owner" ON "scent_list" USING btree ("user_id");--> statement-breakpoint
UPDATE "collection_item" SET "ranked_at" = "created_at" WHERE "position" IS NOT NULL;
