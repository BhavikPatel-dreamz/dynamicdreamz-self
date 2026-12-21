import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_thank_you_variant" AS ENUM('thank-you', 'newyork');
  CREATE TYPE "public"."enum__pages_v_blocks_thank_you_variant" AS ENUM('thank-you', 'newyork');
  ALTER TYPE "public"."enum_pages_blocks_testimonials_carousel_variant" ADD VALUE 'founder-stories' BEFORE 'home';
  ALTER TYPE "public"."enum__pages_v_blocks_testimonials_carousel_variant" ADD VALUE 'founder-stories' BEFORE 'home';
  ALTER TYPE "public"."e_csp_csp_b_testimonials_carousel_variant" ADD VALUE 'founder-stories' BEFORE 'home';
  ALTER TYPE "public"."e_blp_blp_b_testimonials_carousel_variant" ADD VALUE 'founder-stories' BEFORE 'home';
  CREATE TABLE "pages_blocks_city_contact_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"heading" varchar,
  	"paragraph" varchar,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pch_checks" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"badge" varchar,
  	"title_prefix" varchar,
  	"title_accent" varchar,
  	"title_suffix" varchar,
  	"link_label" varchar,
  	"href" varchar,
  	"aria_label" varchar,
  	"interactive" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_partner_check_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"title_highlight" varchar,
  	"subtitle" varchar,
  	"lead" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"cta_note" varchar,
  	"card_header_left" varchar,
  	"card_header_right" varchar,
  	"scroll_target_id" varchar DEFAULT 'why',
  	"block_name" varchar
  );
  
  CREATE TABLE "pm_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"technology" varchar,
  	"location" varchar,
  	"highlight_location" boolean DEFAULT false,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"width" numeric DEFAULT 793,
  	"height" numeric DEFAULT 446
  );
  
  CREATE TABLE "pages_blocks_portfolio_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ptc_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"metric_prefix" varchar,
  	"metric_value" varchar,
  	"count_to" numeric,
  	"metric_suffix" varchar,
  	"label" varchar,
  	"sublabel" varchar,
  	"accent" boolean DEFAULT false,
  	"is_featured" boolean DEFAULT false,
  	"featured_name" varchar,
  	"featured_badge" varchar
  );
  
  CREATE TABLE "pages_blocks_partner_tier_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'why',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_highlight" varchar,
  	"subheading" varchar,
  	"subheading_highlight" varchar,
  	"description_parts_before_bold1" varchar,
  	"description_parts_bold1" varchar,
  	"description_parts_between" varchar,
  	"description_parts_bold2" varchar,
  	"description_parts_after_bold2" varchar,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tt_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"give_up" varchar,
  	"instead_title" varchar,
  	"instead_description" varchar
  );
  
  CREATE TABLE "pages_blocks_timezone_tradeoffs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'catch',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_highlight" varchar,
  	"description" varchar,
  	"give_up_column_label" varchar,
  	"instead_column_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "fpc_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_fixed_price_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'services',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_highlight" varchar,
  	"description_parts_before_bold" varchar,
  	"description_parts_bold" varchar,
  	"description_parts_after_bold" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "st_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "st_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_sample_task" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'start',
  	"eyebrow" varchar,
  	"heading_line1" varchar,
  	"heading_highlight" varchar,
  	"card_title" varchar,
  	"thank_you_heading" varchar,
  	"thank_you_description" varchar,
  	"redirect_href" varchar,
  	"page_name" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_city_contact_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"heading" varchar,
  	"paragraph" varchar,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pch_checks_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"badge" varchar,
  	"title_prefix" varchar,
  	"title_accent" varchar,
  	"title_suffix" varchar,
  	"link_label" varchar,
  	"href" varchar,
  	"aria_label" varchar,
  	"interactive" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_check_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"title_highlight" varchar,
  	"subtitle" varchar,
  	"lead" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"cta_note" varchar,
  	"card_header_left" varchar,
  	"card_header_right" varchar,
  	"scroll_target_id" varchar DEFAULT 'why',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pm_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"technology" varchar,
  	"location" varchar,
  	"highlight_location" boolean DEFAULT false,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"width" numeric DEFAULT 793,
  	"height" numeric DEFAULT 446,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_portfolio_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ptc_rows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"metric_prefix" varchar,
  	"metric_value" varchar,
  	"count_to" numeric,
  	"metric_suffix" varchar,
  	"label" varchar,
  	"sublabel" varchar,
  	"accent" boolean DEFAULT false,
  	"is_featured" boolean DEFAULT false,
  	"featured_name" varchar,
  	"featured_badge" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_tier_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'why',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_highlight" varchar,
  	"subheading" varchar,
  	"subheading_highlight" varchar,
  	"description_parts_before_bold1" varchar,
  	"description_parts_bold1" varchar,
  	"description_parts_between" varchar,
  	"description_parts_bold2" varchar,
  	"description_parts_after_bold2" varchar,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tt_rows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"give_up" varchar,
  	"instead_title" varchar,
  	"instead_description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_timezone_tradeoffs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'catch',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_highlight" varchar,
  	"description" varchar,
  	"give_up_column_label" varchar,
  	"instead_column_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_fpc_chips_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_fixed_price_capabilities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'services',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"heading_highlight" varchar,
  	"description_parts_before_bold" varchar,
  	"description_parts_bold" varchar,
  	"description_parts_after_bold" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_st_steps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_st_trust_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sample_task" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar DEFAULT 'start',
  	"eyebrow" varchar,
  	"heading_line1" varchar,
  	"heading_highlight" varchar,
  	"card_title" varchar,
  	"thank_you_heading" varchar,
  	"thank_you_description" varchar,
  	"redirect_href" varchar,
  	"page_name" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  DROP TABLE "ec_hdrs" CASCADE;
  DROP TABLE "ec_rows" CASCADE;
  DROP TABLE "pages_blocks_engagement_comparison" CASCADE;
  DROP TABLE "_ec_hdrs_v" CASCADE;
  DROP TABLE "_ec_rows_v" CASCADE;
  DROP TABLE "_pages_v_blocks_engagement_comparison" CASCADE;
  ALTER TABLE "pages_blocks_testimonials_carousel" ADD COLUMN "heading_highlight" varchar;
  ALTER TABLE "pages_blocks_thank_you" ADD COLUMN "variant" "enum_pages_blocks_thank_you_variant" DEFAULT 'thank-you';
  ALTER TABLE "pages_blocks_thank_you" ADD COLUMN "hide_home_cta" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_thank_you" ADD COLUMN "cta_card_title" varchar;
  ALTER TABLE "pages_blocks_thank_you" ADD COLUMN "cta_card_description" varchar;
  ALTER TABLE "pages_blocks_thank_you" ADD COLUMN "cta_card_cta_label" varchar;
  ALTER TABLE "pages_blocks_thank_you" ADD COLUMN "cta_card_cta_href" varchar;
  ALTER TABLE "_pages_v_blocks_testimonials_carousel" ADD COLUMN "heading_highlight" varchar;
  ALTER TABLE "_pages_v_blocks_thank_you" ADD COLUMN "variant" "enum__pages_v_blocks_thank_you_variant" DEFAULT 'thank-you';
  ALTER TABLE "_pages_v_blocks_thank_you" ADD COLUMN "hide_home_cta" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_thank_you" ADD COLUMN "cta_card_title" varchar;
  ALTER TABLE "_pages_v_blocks_thank_you" ADD COLUMN "cta_card_description" varchar;
  ALTER TABLE "_pages_v_blocks_thank_you" ADD COLUMN "cta_card_cta_label" varchar;
  ALTER TABLE "_pages_v_blocks_thank_you" ADD COLUMN "cta_card_cta_href" varchar;
  ALTER TABLE "csp_b_testimonials_carousel" ADD COLUMN "heading_highlight" varchar;
  ALTER TABLE "blp_b_testimonials_carousel" ADD COLUMN "heading_highlight" varchar;
  ALTER TABLE "pages_blocks_city_contact_cta" ADD CONSTRAINT "pages_blocks_city_contact_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pch_checks" ADD CONSTRAINT "pch_checks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_check_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_check_hero" ADD CONSTRAINT "pages_blocks_partner_check_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pm_items" ADD CONSTRAINT "pm_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pm_items" ADD CONSTRAINT "pm_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_portfolio_marquee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_portfolio_marquee" ADD CONSTRAINT "pages_blocks_portfolio_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ptc_rows" ADD CONSTRAINT "ptc_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_tier_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_tier_comparison" ADD CONSTRAINT "pages_blocks_partner_tier_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tt_rows" ADD CONSTRAINT "tt_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timezone_tradeoffs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timezone_tradeoffs" ADD CONSTRAINT "pages_blocks_timezone_tradeoffs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fpc_chips" ADD CONSTRAINT "fpc_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_fixed_price_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_fixed_price_capabilities" ADD CONSTRAINT "pages_blocks_fixed_price_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "st_steps" ADD CONSTRAINT "st_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sample_task"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "st_trust" ADD CONSTRAINT "st_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_sample_task"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sample_task" ADD CONSTRAINT "pages_blocks_sample_task_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_city_contact_cta" ADD CONSTRAINT "_pages_v_blocks_city_contact_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pch_checks_v" ADD CONSTRAINT "_pch_checks_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_check_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_check_hero" ADD CONSTRAINT "_pages_v_blocks_partner_check_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pm_items_v" ADD CONSTRAINT "_pm_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pm_items_v" ADD CONSTRAINT "_pm_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_portfolio_marquee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_portfolio_marquee" ADD CONSTRAINT "_pages_v_blocks_portfolio_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ptc_rows_v" ADD CONSTRAINT "_ptc_rows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_tier_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_tier_comparison" ADD CONSTRAINT "_pages_v_blocks_partner_tier_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tt_rows_v" ADD CONSTRAINT "_tt_rows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timezone_tradeoffs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timezone_tradeoffs" ADD CONSTRAINT "_pages_v_blocks_timezone_tradeoffs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fpc_chips_v" ADD CONSTRAINT "_fpc_chips_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_fixed_price_capabilities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_fixed_price_capabilities" ADD CONSTRAINT "_pages_v_blocks_fixed_price_capabilities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_st_steps_v" ADD CONSTRAINT "_st_steps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sample_task"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_st_trust_v" ADD CONSTRAINT "_st_trust_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_sample_task"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sample_task" ADD CONSTRAINT "_pages_v_blocks_sample_task_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_city_contact_cta_order_idx" ON "pages_blocks_city_contact_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_city_contact_cta_parent_id_idx" ON "pages_blocks_city_contact_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_city_contact_cta_path_idx" ON "pages_blocks_city_contact_cta" USING btree ("_path");
  CREATE INDEX "pch_checks_order_idx" ON "pch_checks" USING btree ("_order");
  CREATE INDEX "pch_checks_parent_id_idx" ON "pch_checks" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_check_hero_order_idx" ON "pages_blocks_partner_check_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_check_hero_parent_id_idx" ON "pages_blocks_partner_check_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_check_hero_path_idx" ON "pages_blocks_partner_check_hero" USING btree ("_path");
  CREATE INDEX "pm_items_order_idx" ON "pm_items" USING btree ("_order");
  CREATE INDEX "pm_items_parent_id_idx" ON "pm_items" USING btree ("_parent_id");
  CREATE INDEX "pm_items_image_idx" ON "pm_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_portfolio_marquee_order_idx" ON "pages_blocks_portfolio_marquee" USING btree ("_order");
  CREATE INDEX "pages_blocks_portfolio_marquee_parent_id_idx" ON "pages_blocks_portfolio_marquee" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_portfolio_marquee_path_idx" ON "pages_blocks_portfolio_marquee" USING btree ("_path");
  CREATE INDEX "ptc_rows_order_idx" ON "ptc_rows" USING btree ("_order");
  CREATE INDEX "ptc_rows_parent_id_idx" ON "ptc_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_tier_comparison_order_idx" ON "pages_blocks_partner_tier_comparison" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_tier_comparison_parent_id_idx" ON "pages_blocks_partner_tier_comparison" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_tier_comparison_path_idx" ON "pages_blocks_partner_tier_comparison" USING btree ("_path");
  CREATE INDEX "tt_rows_order_idx" ON "tt_rows" USING btree ("_order");
  CREATE INDEX "tt_rows_parent_id_idx" ON "tt_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timezone_tradeoffs_order_idx" ON "pages_blocks_timezone_tradeoffs" USING btree ("_order");
  CREATE INDEX "pages_blocks_timezone_tradeoffs_parent_id_idx" ON "pages_blocks_timezone_tradeoffs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timezone_tradeoffs_path_idx" ON "pages_blocks_timezone_tradeoffs" USING btree ("_path");
  CREATE INDEX "fpc_chips_order_idx" ON "fpc_chips" USING btree ("_order");
  CREATE INDEX "fpc_chips_parent_id_idx" ON "fpc_chips" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_fixed_price_capabilities_order_idx" ON "pages_blocks_fixed_price_capabilities" USING btree ("_order");
  CREATE INDEX "pages_blocks_fixed_price_capabilities_parent_id_idx" ON "pages_blocks_fixed_price_capabilities" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_fixed_price_capabilities_path_idx" ON "pages_blocks_fixed_price_capabilities" USING btree ("_path");
  CREATE INDEX "st_steps_order_idx" ON "st_steps" USING btree ("_order");
  CREATE INDEX "st_steps_parent_id_idx" ON "st_steps" USING btree ("_parent_id");
  CREATE INDEX "st_trust_order_idx" ON "st_trust" USING btree ("_order");
  CREATE INDEX "st_trust_parent_id_idx" ON "st_trust" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sample_task_order_idx" ON "pages_blocks_sample_task" USING btree ("_order");
  CREATE INDEX "pages_blocks_sample_task_parent_id_idx" ON "pages_blocks_sample_task" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sample_task_path_idx" ON "pages_blocks_sample_task" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_city_contact_cta_order_idx" ON "_pages_v_blocks_city_contact_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_city_contact_cta_parent_id_idx" ON "_pages_v_blocks_city_contact_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_city_contact_cta_path_idx" ON "_pages_v_blocks_city_contact_cta" USING btree ("_path");
  CREATE INDEX "_pch_checks_v_order_idx" ON "_pch_checks_v" USING btree ("_order");
  CREATE INDEX "_pch_checks_v_parent_id_idx" ON "_pch_checks_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_check_hero_order_idx" ON "_pages_v_blocks_partner_check_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_check_hero_parent_id_idx" ON "_pages_v_blocks_partner_check_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_check_hero_path_idx" ON "_pages_v_blocks_partner_check_hero" USING btree ("_path");
  CREATE INDEX "_pm_items_v_order_idx" ON "_pm_items_v" USING btree ("_order");
  CREATE INDEX "_pm_items_v_parent_id_idx" ON "_pm_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pm_items_v_image_idx" ON "_pm_items_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_portfolio_marquee_order_idx" ON "_pages_v_blocks_portfolio_marquee" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_portfolio_marquee_parent_id_idx" ON "_pages_v_blocks_portfolio_marquee" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_portfolio_marquee_path_idx" ON "_pages_v_blocks_portfolio_marquee" USING btree ("_path");
  CREATE INDEX "_ptc_rows_v_order_idx" ON "_ptc_rows_v" USING btree ("_order");
  CREATE INDEX "_ptc_rows_v_parent_id_idx" ON "_ptc_rows_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_tier_comparison_order_idx" ON "_pages_v_blocks_partner_tier_comparison" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_tier_comparison_parent_id_idx" ON "_pages_v_blocks_partner_tier_comparison" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_tier_comparison_path_idx" ON "_pages_v_blocks_partner_tier_comparison" USING btree ("_path");
  CREATE INDEX "_tt_rows_v_order_idx" ON "_tt_rows_v" USING btree ("_order");
  CREATE INDEX "_tt_rows_v_parent_id_idx" ON "_tt_rows_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timezone_tradeoffs_order_idx" ON "_pages_v_blocks_timezone_tradeoffs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timezone_tradeoffs_parent_id_idx" ON "_pages_v_blocks_timezone_tradeoffs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timezone_tradeoffs_path_idx" ON "_pages_v_blocks_timezone_tradeoffs" USING btree ("_path");
  CREATE INDEX "_fpc_chips_v_order_idx" ON "_fpc_chips_v" USING btree ("_order");
  CREATE INDEX "_fpc_chips_v_parent_id_idx" ON "_fpc_chips_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_fixed_price_capabilities_order_idx" ON "_pages_v_blocks_fixed_price_capabilities" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_fixed_price_capabilities_parent_id_idx" ON "_pages_v_blocks_fixed_price_capabilities" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_fixed_price_capabilities_path_idx" ON "_pages_v_blocks_fixed_price_capabilities" USING btree ("_path");
  CREATE INDEX "_st_steps_v_order_idx" ON "_st_steps_v" USING btree ("_order");
  CREATE INDEX "_st_steps_v_parent_id_idx" ON "_st_steps_v" USING btree ("_parent_id");
  CREATE INDEX "_st_trust_v_order_idx" ON "_st_trust_v" USING btree ("_order");
  CREATE INDEX "_st_trust_v_parent_id_idx" ON "_st_trust_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sample_task_order_idx" ON "_pages_v_blocks_sample_task" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sample_task_parent_id_idx" ON "_pages_v_blocks_sample_task" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sample_task_path_idx" ON "_pages_v_blocks_sample_task" USING btree ("_path");
  DROP TYPE "public"."enum_pages_blocks_engagement_comparison_background";
  DROP TYPE "public"."enum__pages_v_blocks_engagement_comparison_background";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_engagement_comparison_background" AS ENUM('cream', 'white', 'warm', 'pista');
  CREATE TYPE "public"."enum__pages_v_blocks_engagement_comparison_background" AS ENUM('cream', 'white', 'warm', 'pista');
  CREATE TABLE "ec_hdrs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "ec_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"model" varchar,
  	"rate" varchar,
  	"scope" varchar,
  	"best_for" varchar
  );
  
  CREATE TABLE "pages_blocks_engagement_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar,
  	"background" "enum_pages_blocks_engagement_comparison_background" DEFAULT 'cream',
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ec_hdrs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ec_rows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"model" varchar,
  	"rate" varchar,
  	"scope" varchar,
  	"best_for" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_engagement_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar,
  	"background" "enum__pages_v_blocks_engagement_comparison_background" DEFAULT 'cream',
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  DROP TABLE "pages_blocks_city_contact_cta" CASCADE;
  DROP TABLE "pch_checks" CASCADE;
  DROP TABLE "pages_blocks_partner_check_hero" CASCADE;
  DROP TABLE "pm_items" CASCADE;
  DROP TABLE "pages_blocks_portfolio_marquee" CASCADE;
  DROP TABLE "ptc_rows" CASCADE;
  DROP TABLE "pages_blocks_partner_tier_comparison" CASCADE;
  DROP TABLE "tt_rows" CASCADE;
  DROP TABLE "pages_blocks_timezone_tradeoffs" CASCADE;
  DROP TABLE "fpc_chips" CASCADE;
  DROP TABLE "pages_blocks_fixed_price_capabilities" CASCADE;
  DROP TABLE "st_steps" CASCADE;
  DROP TABLE "st_trust" CASCADE;
  DROP TABLE "pages_blocks_sample_task" CASCADE;
  DROP TABLE "_pages_v_blocks_city_contact_cta" CASCADE;
  DROP TABLE "_pch_checks_v" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_check_hero" CASCADE;
  DROP TABLE "_pm_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_portfolio_marquee" CASCADE;
  DROP TABLE "_ptc_rows_v" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_tier_comparison" CASCADE;
  DROP TABLE "_tt_rows_v" CASCADE;
  DROP TABLE "_pages_v_blocks_timezone_tradeoffs" CASCADE;
  DROP TABLE "_fpc_chips_v" CASCADE;
  DROP TABLE "_pages_v_blocks_fixed_price_capabilities" CASCADE;
  DROP TABLE "_st_steps_v" CASCADE;
  DROP TABLE "_st_trust_v" CASCADE;
  DROP TABLE "_pages_v_blocks_sample_task" CASCADE;
  ALTER TABLE "pages_blocks_testimonials_carousel" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_testimonials_carousel" ALTER COLUMN "variant" SET DEFAULT 'classic'::text;
  DROP TYPE "public"."enum_pages_blocks_testimonials_carousel_variant";
  CREATE TYPE "public"."enum_pages_blocks_testimonials_carousel_variant" AS ENUM('classic', 'client-stories', 'home');
  ALTER TABLE "pages_blocks_testimonials_carousel" ALTER COLUMN "variant" SET DEFAULT 'classic'::"public"."enum_pages_blocks_testimonials_carousel_variant";
  ALTER TABLE "pages_blocks_testimonials_carousel" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_testimonials_carousel_variant" USING "variant"::"public"."enum_pages_blocks_testimonials_carousel_variant";
  ALTER TABLE "_pages_v_blocks_testimonials_carousel" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_testimonials_carousel" ALTER COLUMN "variant" SET DEFAULT 'classic'::text;
  DROP TYPE "public"."enum__pages_v_blocks_testimonials_carousel_variant";
  CREATE TYPE "public"."enum__pages_v_blocks_testimonials_carousel_variant" AS ENUM('classic', 'client-stories', 'home');
  ALTER TABLE "_pages_v_blocks_testimonials_carousel" ALTER COLUMN "variant" SET DEFAULT 'classic'::"public"."enum__pages_v_blocks_testimonials_carousel_variant";
  ALTER TABLE "_pages_v_blocks_testimonials_carousel" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_testimonials_carousel_variant" USING "variant"::"public"."enum__pages_v_blocks_testimonials_carousel_variant";
  ALTER TABLE "csp_b_testimonials_carousel" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "csp_b_testimonials_carousel" ALTER COLUMN "variant" SET DEFAULT 'classic'::text;
  DROP TYPE "public"."e_csp_csp_b_testimonials_carousel_variant";
  CREATE TYPE "public"."e_csp_csp_b_testimonials_carousel_variant" AS ENUM('classic', 'client-stories', 'home');
  ALTER TABLE "csp_b_testimonials_carousel" ALTER COLUMN "variant" SET DEFAULT 'classic'::"public"."e_csp_csp_b_testimonials_carousel_variant";
  ALTER TABLE "csp_b_testimonials_carousel" ALTER COLUMN "variant" SET DATA TYPE "public"."e_csp_csp_b_testimonials_carousel_variant" USING "variant"::"public"."e_csp_csp_b_testimonials_carousel_variant";
  ALTER TABLE "blp_b_testimonials_carousel" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "blp_b_testimonials_carousel" ALTER COLUMN "variant" SET DEFAULT 'classic'::text;
  DROP TYPE "public"."e_blp_blp_b_testimonials_carousel_variant";
  CREATE TYPE "public"."e_blp_blp_b_testimonials_carousel_variant" AS ENUM('classic', 'client-stories', 'home');
  ALTER TABLE "blp_b_testimonials_carousel" ALTER COLUMN "variant" SET DEFAULT 'classic'::"public"."e_blp_blp_b_testimonials_carousel_variant";
  ALTER TABLE "blp_b_testimonials_carousel" ALTER COLUMN "variant" SET DATA TYPE "public"."e_blp_blp_b_testimonials_carousel_variant" USING "variant"::"public"."e_blp_blp_b_testimonials_carousel_variant";
  ALTER TABLE "ec_hdrs" ADD CONSTRAINT "ec_hdrs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_engagement_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ec_rows" ADD CONSTRAINT "ec_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_engagement_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_engagement_comparison" ADD CONSTRAINT "pages_blocks_engagement_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ec_hdrs_v" ADD CONSTRAINT "_ec_hdrs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_engagement_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ec_rows_v" ADD CONSTRAINT "_ec_rows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_engagement_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_engagement_comparison" ADD CONSTRAINT "_pages_v_blocks_engagement_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "ec_hdrs_order_idx" ON "ec_hdrs" USING btree ("_order");
  CREATE INDEX "ec_hdrs_parent_id_idx" ON "ec_hdrs" USING btree ("_parent_id");
  CREATE INDEX "ec_rows_order_idx" ON "ec_rows" USING btree ("_order");
  CREATE INDEX "ec_rows_parent_id_idx" ON "ec_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagement_comparison_order_idx" ON "pages_blocks_engagement_comparison" USING btree ("_order");
  CREATE INDEX "pages_blocks_engagement_comparison_parent_id_idx" ON "pages_blocks_engagement_comparison" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_engagement_comparison_path_idx" ON "pages_blocks_engagement_comparison" USING btree ("_path");
  CREATE INDEX "_ec_hdrs_v_order_idx" ON "_ec_hdrs_v" USING btree ("_order");
  CREATE INDEX "_ec_hdrs_v_parent_id_idx" ON "_ec_hdrs_v" USING btree ("_parent_id");
  CREATE INDEX "_ec_rows_v_order_idx" ON "_ec_rows_v" USING btree ("_order");
  CREATE INDEX "_ec_rows_v_parent_id_idx" ON "_ec_rows_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_engagement_comparison_order_idx" ON "_pages_v_blocks_engagement_comparison" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_engagement_comparison_parent_id_idx" ON "_pages_v_blocks_engagement_comparison" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_engagement_comparison_path_idx" ON "_pages_v_blocks_engagement_comparison" USING btree ("_path");
  ALTER TABLE "pages_blocks_testimonials_carousel" DROP COLUMN "heading_highlight";
  ALTER TABLE "pages_blocks_thank_you" DROP COLUMN "variant";
  ALTER TABLE "pages_blocks_thank_you" DROP COLUMN "hide_home_cta";
  ALTER TABLE "pages_blocks_thank_you" DROP COLUMN "cta_card_title";
  ALTER TABLE "pages_blocks_thank_you" DROP COLUMN "cta_card_description";
  ALTER TABLE "pages_blocks_thank_you" DROP COLUMN "cta_card_cta_label";
  ALTER TABLE "pages_blocks_thank_you" DROP COLUMN "cta_card_cta_href";
  ALTER TABLE "_pages_v_blocks_testimonials_carousel" DROP COLUMN "heading_highlight";
  ALTER TABLE "_pages_v_blocks_thank_you" DROP COLUMN "variant";
  ALTER TABLE "_pages_v_blocks_thank_you" DROP COLUMN "hide_home_cta";
  ALTER TABLE "_pages_v_blocks_thank_you" DROP COLUMN "cta_card_title";
  ALTER TABLE "_pages_v_blocks_thank_you" DROP COLUMN "cta_card_description";
  ALTER TABLE "_pages_v_blocks_thank_you" DROP COLUMN "cta_card_cta_label";
  ALTER TABLE "_pages_v_blocks_thank_you" DROP COLUMN "cta_card_cta_href";
  ALTER TABLE "csp_b_testimonials_carousel" DROP COLUMN "heading_highlight";
  ALTER TABLE "blp_b_testimonials_carousel" DROP COLUMN "heading_highlight";
  DROP TYPE "public"."enum_pages_blocks_thank_you_variant";
  DROP TYPE "public"."enum__pages_v_blocks_thank_you_variant";`)
}
