import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pages_blocks_cta_banner_variant" ADD VALUE 'wlp-flex-wrap' BEFORE 'two-col-cta';
  ALTER TYPE "public"."enum__pages_v_blocks_cta_banner_variant" ADD VALUE 'wlp-flex-wrap' BEFORE 'two-col-cta';
  ALTER TYPE "public"."e_csp_csp_b_cta_banner_variant" ADD VALUE 'wlp-flex-wrap' BEFORE 'two-col-cta';
  ALTER TYPE "public"."e_blp_blp_b_cta_banner_variant" ADD VALUE 'wlp-flex-wrap' BEFORE 'two-col-cta';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_cta_banner" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_cta_banner" ALTER COLUMN "variant" SET DEFAULT 'gradient'::text;
  DROP TYPE "public"."enum_pages_blocks_cta_banner_variant";
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_variant" AS ENUM('gradient', 'image', 'white-label', 'home-white-label', 'two-col-cta');
  ALTER TABLE "pages_blocks_cta_banner" ALTER COLUMN "variant" SET DEFAULT 'gradient'::"public"."enum_pages_blocks_cta_banner_variant";
  ALTER TABLE "pages_blocks_cta_banner" ALTER COLUMN "variant" SET DATA TYPE "public"."enum_pages_blocks_cta_banner_variant" USING "variant"::"public"."enum_pages_blocks_cta_banner_variant";
  ALTER TABLE "_pages_v_blocks_cta_banner" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_cta_banner" ALTER COLUMN "variant" SET DEFAULT 'gradient'::text;
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_variant";
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_variant" AS ENUM('gradient', 'image', 'white-label', 'home-white-label', 'two-col-cta');
  ALTER TABLE "_pages_v_blocks_cta_banner" ALTER COLUMN "variant" SET DEFAULT 'gradient'::"public"."enum__pages_v_blocks_cta_banner_variant";
  ALTER TABLE "_pages_v_blocks_cta_banner" ALTER COLUMN "variant" SET DATA TYPE "public"."enum__pages_v_blocks_cta_banner_variant" USING "variant"::"public"."enum__pages_v_blocks_cta_banner_variant";
  ALTER TABLE "csp_b_cta_banner" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "csp_b_cta_banner" ALTER COLUMN "variant" SET DEFAULT 'gradient'::text;
  DROP TYPE "public"."e_csp_csp_b_cta_banner_variant";
  CREATE TYPE "public"."e_csp_csp_b_cta_banner_variant" AS ENUM('gradient', 'image', 'white-label', 'home-white-label', 'two-col-cta');
  ALTER TABLE "csp_b_cta_banner" ALTER COLUMN "variant" SET DEFAULT 'gradient'::"public"."e_csp_csp_b_cta_banner_variant";
  ALTER TABLE "csp_b_cta_banner" ALTER COLUMN "variant" SET DATA TYPE "public"."e_csp_csp_b_cta_banner_variant" USING "variant"::"public"."e_csp_csp_b_cta_banner_variant";
  ALTER TABLE "blp_b_cta_banner" ALTER COLUMN "variant" SET DATA TYPE text;
  ALTER TABLE "blp_b_cta_banner" ALTER COLUMN "variant" SET DEFAULT 'gradient'::text;
  DROP TYPE "public"."e_blp_blp_b_cta_banner_variant";
  CREATE TYPE "public"."e_blp_blp_b_cta_banner_variant" AS ENUM('gradient', 'image', 'white-label', 'home-white-label', 'two-col-cta');
  ALTER TABLE "blp_b_cta_banner" ALTER COLUMN "variant" SET DEFAULT 'gradient'::"public"."e_blp_blp_b_cta_banner_variant";
  ALTER TABLE "blp_b_cta_banner" ALTER COLUMN "variant" SET DATA TYPE "public"."e_blp_blp_b_cta_banner_variant" USING "variant"::"public"."e_blp_blp_b_cta_banner_variant";`)
}
