import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_fs_lead_status" AS ENUM('new', 'contacted', 'in_progress', 'closed');
  ALTER TABLE "posts_blocks_blog_image" ADD COLUMN "alt" varchar;
  ALTER TABLE "posts" ADD COLUMN "seo_prevent_indexing" boolean DEFAULT false;
  ALTER TABLE "_posts_v_blocks_blog_image" ADD COLUMN "alt" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_seo_prevent_indexing" boolean DEFAULT false;
  ALTER TABLE "forms" ADD COLUMN "form_key" varchar;
  ALTER TABLE "form_submissions" ADD COLUMN "lead_status" "enum_fs_lead_status" DEFAULT 'new';
  ALTER TABLE "form_submissions" ADD COLUMN "is_seen" boolean DEFAULT false;
  ALTER TABLE "form_submissions" ADD COLUMN "seen_at" timestamp(3) with time zone;
  ALTER TABLE "form_submissions" ADD COLUMN "is_starred" boolean DEFAULT false;
  CREATE UNIQUE INDEX "forms_form_key_idx" ON "forms" USING btree ("form_key");
  CREATE INDEX "form_submissions_lead_status_idx" ON "form_submissions" USING btree ("lead_status");
  CREATE INDEX "form_submissions_is_seen_idx" ON "form_submissions" USING btree ("is_seen");
  CREATE INDEX "form_submissions_is_starred_idx" ON "form_submissions" USING btree ("is_starred");
  UPDATE "forms" SET "form_key" = 'contact-us' WHERE lower(trim("title")) = 'contact us' AND "form_key" IS NULL;
  UPDATE "forms" SET "form_key" = 'request-quote' WHERE lower(trim("title")) = 'request a quote' AND "form_key" IS NULL;
  UPDATE "forms" SET "form_key" = 'career-apply-now' WHERE lower(trim("title")) = 'career apply now' AND "form_key" IS NULL;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "forms_form_key_idx";
  DROP INDEX "form_submissions_lead_status_idx";
  DROP INDEX "form_submissions_is_seen_idx";
  DROP INDEX "form_submissions_is_starred_idx";
  ALTER TABLE "posts_blocks_blog_image" DROP COLUMN "alt";
  ALTER TABLE "posts" DROP COLUMN "seo_prevent_indexing";
  ALTER TABLE "_posts_v_blocks_blog_image" DROP COLUMN "alt";
  ALTER TABLE "_posts_v" DROP COLUMN "version_seo_prevent_indexing";
  ALTER TABLE "forms" DROP COLUMN "form_key";
  ALTER TABLE "form_submissions" DROP COLUMN "lead_status";
  ALTER TABLE "form_submissions" DROP COLUMN "is_seen";
  ALTER TABLE "form_submissions" DROP COLUMN "seen_at";
  ALTER TABLE "form_submissions" DROP COLUMN "is_starred";
  DROP TYPE "public"."enum_fs_lead_status";`)
}
