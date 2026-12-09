import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_services_grid_box_layout" AS ENUM('cards', 'bordered-flat');
  CREATE TYPE "public"."enum_pages_blocks_theme_customization_approach_variant" AS ENUM('cards', 'bordered-prose');
  CREATE TYPE "public"."enum__pages_v_blocks_services_grid_box_layout" AS ENUM('cards', 'bordered-flat');
  CREATE TYPE "public"."enum__pages_v_blocks_theme_customization_approach_variant" AS ENUM('cards', 'bordered-prose');
  ALTER TABLE "pages_blocks_services_grid" ADD COLUMN "box_layout" "enum_pages_blocks_services_grid_box_layout" DEFAULT 'cards';
  ALTER TABLE "pages_blocks_theme_customization_approach" ADD COLUMN "variant" "enum_pages_blocks_theme_customization_approach_variant" DEFAULT 'cards';
  ALTER TABLE "pages_blocks_theme_customization_approach" ADD COLUMN "quote_banner_heading" varchar;
  ALTER TABLE "pages_blocks_theme_customization_approach" ADD COLUMN "quote_banner_description" varchar;
  ALTER TABLE "pages_blocks_theme_customization_approach" ADD COLUMN "quote_banner_cta_label" varchar;
  ALTER TABLE "pages_blocks_theme_customization_approach" ADD COLUMN "quote_banner_cta_href" varchar;
  ALTER TABLE "pages" ADD COLUMN "seo_social_title" varchar;
  ALTER TABLE "_pages_v_blocks_services_grid" ADD COLUMN "box_layout" "enum__pages_v_blocks_services_grid_box_layout" DEFAULT 'cards';
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" ADD COLUMN "variant" "enum__pages_v_blocks_theme_customization_approach_variant" DEFAULT 'cards';
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" ADD COLUMN "quote_banner_heading" varchar;
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" ADD COLUMN "quote_banner_description" varchar;
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" ADD COLUMN "quote_banner_cta_label" varchar;
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" ADD COLUMN "quote_banner_cta_href" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_seo_social_title" varchar;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_services_grid" DROP COLUMN "box_layout";
  ALTER TABLE "pages_blocks_theme_customization_approach" DROP COLUMN "variant";
  ALTER TABLE "pages_blocks_theme_customization_approach" DROP COLUMN "quote_banner_heading";
  ALTER TABLE "pages_blocks_theme_customization_approach" DROP COLUMN "quote_banner_description";
  ALTER TABLE "pages_blocks_theme_customization_approach" DROP COLUMN "quote_banner_cta_label";
  ALTER TABLE "pages_blocks_theme_customization_approach" DROP COLUMN "quote_banner_cta_href";
  ALTER TABLE "pages" DROP COLUMN "seo_social_title";
  ALTER TABLE "_pages_v_blocks_services_grid" DROP COLUMN "box_layout";
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" DROP COLUMN "variant";
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" DROP COLUMN "quote_banner_heading";
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" DROP COLUMN "quote_banner_description";
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" DROP COLUMN "quote_banner_cta_label";
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" DROP COLUMN "quote_banner_cta_href";
  ALTER TABLE "_pages_v" DROP COLUMN "version_seo_social_title";
  DROP TYPE "public"."enum_pages_blocks_services_grid_box_layout";
  DROP TYPE "public"."enum_pages_blocks_theme_customization_approach_variant";
  DROP TYPE "public"."enum__pages_v_blocks_services_grid_box_layout";
  DROP TYPE "public"."enum__pages_v_blocks_theme_customization_approach_variant";`)
}
