import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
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
  
  ALTER TABLE "pages_blocks_text_box" ADD COLUMN "class_name" varchar;
  ALTER TABLE "_pages_v_blocks_text_box" ADD COLUMN "class_name" varchar;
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
  CREATE INDEX "_pages_v_blocks_engagement_comparison_path_idx" ON "_pages_v_blocks_engagement_comparison" USING btree ("_path");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "ec_hdrs" CASCADE;
  DROP TABLE "ec_rows" CASCADE;
  DROP TABLE "pages_blocks_engagement_comparison" CASCADE;
  DROP TABLE "_ec_hdrs_v" CASCADE;
  DROP TABLE "_ec_rows_v" CASCADE;
  DROP TABLE "_pages_v_blocks_engagement_comparison" CASCADE;
  ALTER TABLE "pages_blocks_text_box" DROP COLUMN "class_name";
  ALTER TABLE "_pages_v_blocks_text_box" DROP COLUMN "class_name";
  DROP TYPE "public"."enum_pages_blocks_engagement_comparison_background";
  DROP TYPE "public"."enum__pages_v_blocks_engagement_comparison_background";`)
}
