import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_posts_blocks_blog_heading_variant" AS ENUM('default', 'bullet');
  CREATE TYPE "public"."enum__posts_v_blocks_blog_heading_variant" AS ENUM('default', 'bullet');
  CREATE TABLE "posts_blocks_blog_highlight_box" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_text" varchar,
  	"link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_blog_highlight_box" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_text" varchar,
  	"link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "posts_blocks_blog_heading" ADD COLUMN "variant" "enum_posts_blocks_blog_heading_variant" DEFAULT 'default';
  ALTER TABLE "_posts_v_blocks_blog_heading" ADD COLUMN "variant" "enum__posts_v_blocks_blog_heading_variant" DEFAULT 'default';
  ALTER TABLE "posts_blocks_blog_highlight_box" ADD CONSTRAINT "posts_blocks_blog_highlight_box_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_highlight_box" ADD CONSTRAINT "_posts_v_blocks_blog_highlight_box_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "posts_blocks_blog_highlight_box_order_idx" ON "posts_blocks_blog_highlight_box" USING btree ("_order");
  CREATE INDEX "posts_blocks_blog_highlight_box_parent_id_idx" ON "posts_blocks_blog_highlight_box" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_highlight_box_path_idx" ON "posts_blocks_blog_highlight_box" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_blog_highlight_box_order_idx" ON "_posts_v_blocks_blog_highlight_box" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_blog_highlight_box_parent_id_idx" ON "_posts_v_blocks_blog_highlight_box" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_highlight_box_path_idx" ON "_posts_v_blocks_blog_highlight_box" USING btree ("_path");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "posts_blocks_blog_highlight_box" CASCADE;
  DROP TABLE "_posts_v_blocks_blog_highlight_box" CASCADE;
  ALTER TABLE "posts_blocks_blog_heading" DROP COLUMN "variant";
  ALTER TABLE "_posts_v_blocks_blog_heading" DROP COLUMN "variant";
  DROP TYPE "public"."enum_posts_blocks_blog_heading_variant";
  DROP TYPE "public"."enum__posts_v_blocks_blog_heading_variant";`)
}
