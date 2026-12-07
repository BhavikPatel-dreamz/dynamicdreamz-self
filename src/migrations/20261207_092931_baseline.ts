import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_posts_blocks_blog_heading_level" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_posts_blocks_blog_image_with_content_heading_level" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_posts_blocks_blog_divider_style" AS ENUM('standard', 'subtle');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_blocks_blog_heading_level" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum__posts_v_blocks_blog_image_with_content_heading_level" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum__posts_v_blocks_blog_divider_style" AS ENUM('standard', 'subtle');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_cs_pa_nodes_variant" AS ENUM('default', 'primary', 'accent');
  CREATE TYPE "public"."enum_case_studies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__cs_pa_nodes_v_variant" AS ENUM('default', 'primary', 'accent');
  CREATE TYPE "public"."enum__case_studies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_variant" AS ENUM('video', 'tablet-slider', 'image', 'reviews', 'centered', 'home', 'text-only', 'theme', 'about', 'career', 'life', 'our-work', 'resources', 'buy-hours', 'industry', 'mobile-app');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_mobile_badge_layout" AS ENUM('divided', 'row');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_hero_component" AS ENUM('auto', 'service-hero', 'service-hero-video');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_body_layout" AS ENUM('default', 'compact');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_tablet_media_visibility" AS ENUM('auto', 'hidden', 'inline', 'inline-70');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_background_color" AS ENUM('cream', 'white');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_container_variant" AS ENUM('default', 'compactMobile');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_title_accent_tag" AS ENUM('i', 'span');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_title_accent_position" AS ENUM('end', 'start');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_secondary_cta_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_showcase_layout" AS ENUM('ourWork', 'caseStudiesLive', 'default');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_image_blend" AS ENUM('normal', 'darken');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_image_alignment" AS ENUM('center', 'bottom');
  CREATE TYPE "public"."enum_pages_blocks_service_hero_max_width" AS ENUM('default', 'wide');
  CREATE TYPE "public"."enum_bp_items_row" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum_pages_blocks_brand_partners_variant" AS ENUM('slider', 'grid', 'home', 'shopify-hours', 'integrations', 'tools-grid', 'tech-stack');
  CREATE TYPE "public"."enum_pages_blocks_brand_partners_tools_style" AS ENUM('boxed', 'unboxed');
  CREATE TYPE "public"."enum_pages_blocks_brand_partners_density" AS ENUM('standard', 'compact', 'flexible');
  CREATE TYPE "public"."enum_pages_blocks_brand_partners_mobile_spacing" AS ENUM('standard', 'spacious');
  CREATE TYPE "public"."enum_fa_items_list_position" AS ENUM('after', 'before');
  CREATE TYPE "public"."enum_pages_blocks_faq_accordion_container_variant" AS ENUM('default', 'compactMobile');
  CREATE TYPE "public"."enum_pages_blocks_faq_accordion_variant" AS ENUM('split', 'home');
  CREATE TYPE "public"."enum_pages_blocks_faq_accordion_icon_variant" AS ENUM('circle-cross', 'default');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_variant" AS ENUM('gradient', 'image', 'white-label', 'home-white-label', 'two-col-cta');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_description_size" AS ENUM('default', 'compact');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_testimonials_carousel_variant" AS ENUM('classic', 'client-stories', 'home');
  CREATE TYPE "public"."enum_pages_blocks_services_grid_variant" AS ENUM('stage-services', 'theme-boxes', 'agency-services', 'migration-services', 'ai-services', 'app-features', 'industries-grid', 'theme-catalog');
  CREATE TYPE "public"."enum_pages_blocks_services_grid_card_variant" AS ENUM('green', 'yellow', 'transparent', 'services-box');
  CREATE TYPE "public"."enum_pages_blocks_services_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_services_grid_header_layout" AS ENUM('centered', 'split', 'stacked');
  CREATE TYPE "public"."enum_pages_blocks_services_grid_catalog_theme" AS ENUM('pista', 'white');
  CREATE TYPE "public"."enum_pages_blocks_services_grid_icon_kind" AS ENUM('feature', 'benefit', 'service');
  CREATE TYPE "public"."enum_pages_blocks_portfolio_showcase_variant" AS ENUM('default', 'liveGrid', 'case-studies-slider', 'case-studies-cards');
  CREATE TYPE "public"."enum_pages_blocks_portfolio_showcase_columns" AS ENUM('4', '3', '2');
  CREATE TYPE "public"."enum_pages_blocks_portfolio_showcase_header_layout" AS ENUM('split', 'centered');
  CREATE TYPE "public"."enum_pages_blocks_portfolio_showcase_card_variant" AS ENUM('default', 'ourWorkRefresh');
  CREATE TYPE "public"."enum_pages_blocks_proof_stats_variant" AS ENUM('counters-bar', 'city-counters', 'team-boxes', 'shopify-plus-proof', 'why-choose-migration', 'why-choose-boxes', 'white-label-counters', 'credential-evidence');
  CREATE TYPE "public"."enum_pages_blocks_proof_stats_columns" AS ENUM('3', '4', '5');
  CREATE TYPE "public"."enum_pages_blocks_proof_stats_theme" AS ENUM('light', 'white', 'dark', 'warm');
  CREATE TYPE "public"."enum_pages_blocks_proof_stats_eyebrow_variant" AS ENUM('dash', 'pill');
  CREATE TYPE "public"."enum_pages_blocks_process_timeline_variant" AS ENUM('development-process', 'migration-grid', 'horizontal-process', 'numbered-timeline', 'migration-process', 'app-process', 'white-label-process');
  CREATE TYPE "public"."enum_pages_blocks_process_timeline_columns" AS ENUM('4', '3');
  CREATE TYPE "public"."enum_pages_blocks_process_timeline_eyebrow_variant" AS ENUM('dash', 'pill');
  CREATE TYPE "public"."enum_pages_blocks_process_timeline_card_variant" AS ENUM('pista', 'white');
  CREATE TYPE "public"."enum_pages_blocks_pricing_table_variant" AS ENUM('tiers', 'hours');
  CREATE TYPE "public"."enum_pages_blocks_text_box_variant" AS ENUM('green', 'cream');
  CREATE TYPE "public"."enum_pages_blocks_form_block_container_width" AS ENUM('standard', 'narrow', 'wide');
  CREATE TYPE "public"."enum_owp_projs_platform" AS ENUM('shopify', 'wordpress', 'apps', 'magento', 'bigCommerce', 'woocommerce', 'medusa');
  CREATE TYPE "public"."enum_pages_blocks_evaluation_framework_theme" AS ENUM('white', 'cyan');
  CREATE TYPE "public"."enum_pages_blocks_ai_empowered_delivery_variant" AS ENUM('default', 'dark-green');
  CREATE TYPE "public"."enum_hspa_cntrs_tone" AS ENUM('green', 'stone', 'peach', 'lime');
  CREATE TYPE "public"."enum_hsw_projs_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum_pdp_items_kind" AS ENUM('text', 'rating', 'image');
  CREATE TYPE "public"."enum_pages_blocks_life_culture_hiring_variant" AS ENUM('culture', 'hiring');
  CREATE TYPE "public"."enum_co_locs_slug" AS ENUM('surat', 'ahmedabad');
  CREATE TYPE "public"."enum_pages_blocks_migration_process_title_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_pages_blocks_migration_process_variant" AS ENUM('cards', 'default');
  CREATE TYPE "public"."enum_pages_blocks_shopify_mobile_app_experience_columns" AS ENUM('4', '3');
  CREATE TYPE "public"."enum_pages_blocks_team_behind_it_secondary_cta_variant" AS ENUM('arrowLink', 'outline');
  CREATE TYPE "public"."enum_pp_secs_level" AS ENUM('2', '3');
  CREATE TYPE "public"."enum_pages_blocks_thank_you_button_placement" AS ENUM('above-contact', 'below-contact');
  CREATE TYPE "public"."enum_pages_seo_page_schema_type" AS ENUM('auto', 'webpage', 'service', 'about', 'contact', 'collection');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_variant" AS ENUM('video', 'tablet-slider', 'image', 'reviews', 'centered', 'home', 'text-only', 'theme', 'about', 'career', 'life', 'our-work', 'resources', 'buy-hours', 'industry', 'mobile-app');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_mobile_badge_layout" AS ENUM('divided', 'row');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_hero_component" AS ENUM('auto', 'service-hero', 'service-hero-video');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_body_layout" AS ENUM('default', 'compact');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_tablet_media_visibility" AS ENUM('auto', 'hidden', 'inline', 'inline-70');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_background_color" AS ENUM('cream', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_container_variant" AS ENUM('default', 'compactMobile');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_title_accent_tag" AS ENUM('i', 'span');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_title_accent_position" AS ENUM('end', 'start');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_secondary_cta_target" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_showcase_layout" AS ENUM('ourWork', 'caseStudiesLive', 'default');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_image_blend" AS ENUM('normal', 'darken');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_image_alignment" AS ENUM('center', 'bottom');
  CREATE TYPE "public"."enum__pages_v_blocks_service_hero_max_width" AS ENUM('default', 'wide');
  CREATE TYPE "public"."enum__bp_items_v_row" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum__pages_v_blocks_brand_partners_variant" AS ENUM('slider', 'grid', 'home', 'shopify-hours', 'integrations', 'tools-grid', 'tech-stack');
  CREATE TYPE "public"."enum__pages_v_blocks_brand_partners_tools_style" AS ENUM('boxed', 'unboxed');
  CREATE TYPE "public"."enum__pages_v_blocks_brand_partners_density" AS ENUM('standard', 'compact', 'flexible');
  CREATE TYPE "public"."enum__pages_v_blocks_brand_partners_mobile_spacing" AS ENUM('standard', 'spacious');
  CREATE TYPE "public"."enum__fa_items_v_list_position" AS ENUM('after', 'before');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_accordion_container_variant" AS ENUM('default', 'compactMobile');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_accordion_variant" AS ENUM('split', 'home');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_accordion_icon_variant" AS ENUM('circle-cross', 'default');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_variant" AS ENUM('gradient', 'image', 'white-label', 'home-white-label', 'two-col-cta');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_description_size" AS ENUM('default', 'compact');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonials_carousel_variant" AS ENUM('classic', 'client-stories', 'home');
  CREATE TYPE "public"."enum__pages_v_blocks_services_grid_variant" AS ENUM('stage-services', 'theme-boxes', 'agency-services', 'migration-services', 'ai-services', 'app-features', 'industries-grid', 'theme-catalog');
  CREATE TYPE "public"."enum__pages_v_blocks_services_grid_card_variant" AS ENUM('green', 'yellow', 'transparent', 'services-box');
  CREATE TYPE "public"."enum__pages_v_blocks_services_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_services_grid_header_layout" AS ENUM('centered', 'split', 'stacked');
  CREATE TYPE "public"."enum__pages_v_blocks_services_grid_catalog_theme" AS ENUM('pista', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_services_grid_icon_kind" AS ENUM('feature', 'benefit', 'service');
  CREATE TYPE "public"."enum__pages_v_blocks_portfolio_showcase_variant" AS ENUM('default', 'liveGrid', 'case-studies-slider', 'case-studies-cards');
  CREATE TYPE "public"."enum__pages_v_blocks_portfolio_showcase_columns" AS ENUM('4', '3', '2');
  CREATE TYPE "public"."enum__pages_v_blocks_portfolio_showcase_header_layout" AS ENUM('split', 'centered');
  CREATE TYPE "public"."enum__pages_v_blocks_portfolio_showcase_card_variant" AS ENUM('default', 'ourWorkRefresh');
  CREATE TYPE "public"."enum__pages_v_blocks_proof_stats_variant" AS ENUM('counters-bar', 'city-counters', 'team-boxes', 'shopify-plus-proof', 'why-choose-migration', 'why-choose-boxes', 'white-label-counters', 'credential-evidence');
  CREATE TYPE "public"."enum__pages_v_blocks_proof_stats_columns" AS ENUM('3', '4', '5');
  CREATE TYPE "public"."enum__pages_v_blocks_proof_stats_theme" AS ENUM('light', 'white', 'dark', 'warm');
  CREATE TYPE "public"."enum__pages_v_blocks_proof_stats_eyebrow_variant" AS ENUM('dash', 'pill');
  CREATE TYPE "public"."enum__pages_v_blocks_process_timeline_variant" AS ENUM('development-process', 'migration-grid', 'horizontal-process', 'numbered-timeline', 'migration-process', 'app-process', 'white-label-process');
  CREATE TYPE "public"."enum__pages_v_blocks_process_timeline_columns" AS ENUM('4', '3');
  CREATE TYPE "public"."enum__pages_v_blocks_process_timeline_eyebrow_variant" AS ENUM('dash', 'pill');
  CREATE TYPE "public"."enum__pages_v_blocks_process_timeline_card_variant" AS ENUM('pista', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_table_variant" AS ENUM('tiers', 'hours');
  CREATE TYPE "public"."enum__pages_v_blocks_text_box_variant" AS ENUM('green', 'cream');
  CREATE TYPE "public"."enum__pages_v_blocks_form_block_container_width" AS ENUM('standard', 'narrow', 'wide');
  CREATE TYPE "public"."enum__owp_projs_v_platform" AS ENUM('shopify', 'wordpress', 'apps', 'magento', 'bigCommerce', 'woocommerce', 'medusa');
  CREATE TYPE "public"."enum__pages_v_blocks_evaluation_framework_theme" AS ENUM('white', 'cyan');
  CREATE TYPE "public"."enum__pages_v_blocks_ai_empowered_delivery_variant" AS ENUM('default', 'dark-green');
  CREATE TYPE "public"."enum__hspa_cntrs_v_tone" AS ENUM('green', 'stone', 'peach', 'lime');
  CREATE TYPE "public"."enum__hsw_projs_v_media_type" AS ENUM('image', 'video');
  CREATE TYPE "public"."enum__pdp_items_v_kind" AS ENUM('text', 'rating', 'image');
  CREATE TYPE "public"."enum__pages_v_blocks_life_culture_hiring_variant" AS ENUM('culture', 'hiring');
  CREATE TYPE "public"."enum__co_locs_v_slug" AS ENUM('surat', 'ahmedabad');
  CREATE TYPE "public"."enum__pages_v_blocks_migration_process_title_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__pages_v_blocks_migration_process_variant" AS ENUM('cards', 'default');
  CREATE TYPE "public"."enum__pages_v_blocks_shopify_mobile_app_experience_columns" AS ENUM('4', '3');
  CREATE TYPE "public"."enum__pages_v_blocks_team_behind_it_secondary_cta_variant" AS ENUM('arrowLink', 'outline');
  CREATE TYPE "public"."enum__pp_secs_v_level" AS ENUM('2', '3');
  CREATE TYPE "public"."enum__pages_v_blocks_thank_you_button_placement" AS ENUM('above-contact', 'below-contact');
  CREATE TYPE "public"."enum__pages_v_version_seo_page_schema_type" AS ENUM('auto', 'webpage', 'service', 'about', 'contact', 'collection');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_forms_blocks_upload_upload_collection" AS ENUM('documents');
  CREATE TYPE "public"."enum_forms_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TYPE "public"."enum_forms_redirect_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_nav_hn_cols" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum_nav_hn_var" AS ENUM('default', 'work');
  CREATE TYPE "public"."enum_site_settings_social_links_platform" AS ENUM('linkedin', 'twitter', 'facebook', 'instagram', 'clutch', 'shopify');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_variant" AS ENUM('video', 'tablet-slider', 'image', 'reviews', 'centered', 'home', 'text-only', 'theme', 'about', 'career', 'life', 'our-work', 'resources', 'buy-hours', 'industry', 'mobile-app');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_mobile_bad_c84e28" AS ENUM('divided', 'row');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_hero_component" AS ENUM('auto', 'service-hero', 'service-hero-video');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_body_layout" AS ENUM('default', 'compact');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_tablet_med_366236" AS ENUM('auto', 'hidden', 'inline', 'inline-70');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_background_color" AS ENUM('cream', 'white');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_container_variant" AS ENUM('default', 'compactMobile');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_title_accent_tag" AS ENUM('i', 'span');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_title_acce_633685" AS ENUM('end', 'start');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_secondary__9989bc" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t0_showcase_layout" AS ENUM('ourWork', 'caseStudiesLive', 'default');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t1_image_blend" AS ENUM('normal', 'darken');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t1_image_alignment" AS ENUM('center', 'bottom');
  CREATE TYPE "public"."e_csp_csp_b_service_hero_t1_max_width" AS ENUM('default', 'wide');
  CREATE TYPE "public"."e_csp_csp_b_brand_partners_brands_row" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."e_csp_csp_b_brand_partners_variant" AS ENUM('slider', 'grid', 'home', 'shopify-hours', 'integrations', 'tools-grid', 'tech-stack');
  CREATE TYPE "public"."e_csp_csp_b_brand_partners_tools_style" AS ENUM('boxed', 'unboxed');
  CREATE TYPE "public"."e_csp_csp_b_brand_partners_density" AS ENUM('standard', 'compact', 'flexible');
  CREATE TYPE "public"."e_csp_csp_b_brand_partners_mobile_spacing" AS ENUM('standard', 'spacious');
  CREATE TYPE "public"."e_csp_csp_b_testimonials_carousel_variant" AS ENUM('classic', 'client-stories', 'home');
  CREATE TYPE "public"."e_csp_csp_b_faq_accordion_faqs_list_position" AS ENUM('after', 'before');
  CREATE TYPE "public"."e_csp_csp_b_faq_accordion_container_variant" AS ENUM('default', 'compactMobile');
  CREATE TYPE "public"."e_csp_csp_b_faq_accordion_variant" AS ENUM('split', 'home');
  CREATE TYPE "public"."e_csp_csp_b_faq_accordion_icon_variant" AS ENUM('circle-cross', 'default');
  CREATE TYPE "public"."e_csp_csp_b_cta_banner_variant" AS ENUM('gradient', 'image', 'white-label', 'home-white-label', 'two-col-cta');
  CREATE TYPE "public"."e_csp_csp_b_cta_banner_description_size" AS ENUM('default', 'compact');
  CREATE TYPE "public"."e_csp_csp_b_cta_banner_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."e_blp_arch_cat" AS ENUM('shopify', 'wordpress', 'ecommerce', 'big-commerce', 'faqs');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_variant" AS ENUM('video', 'tablet-slider', 'image', 'reviews', 'centered', 'home', 'text-only', 'theme', 'about', 'career', 'life', 'our-work', 'resources', 'buy-hours', 'industry', 'mobile-app');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_mobile_bad_ba7d4d" AS ENUM('divided', 'row');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_hero_component" AS ENUM('auto', 'service-hero', 'service-hero-video');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_body_layout" AS ENUM('default', 'compact');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_tablet_med_217e33" AS ENUM('auto', 'hidden', 'inline', 'inline-70');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_background_color" AS ENUM('cream', 'white');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_container_variant" AS ENUM('default', 'compactMobile');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_title_accent_tag" AS ENUM('i', 'span');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_title_acce_e749d7" AS ENUM('end', 'start');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_secondary__5168a5" AS ENUM('_self', '_blank');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t0_showcase_layout" AS ENUM('ourWork', 'caseStudiesLive', 'default');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t1_image_blend" AS ENUM('normal', 'darken');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t1_image_alignment" AS ENUM('center', 'bottom');
  CREATE TYPE "public"."e_blp_blp_b_service_hero_t1_max_width" AS ENUM('default', 'wide');
  CREATE TYPE "public"."e_blp_blp_b_brand_partners_brands_row" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."e_blp_blp_b_brand_partners_variant" AS ENUM('slider', 'grid', 'home', 'shopify-hours', 'integrations', 'tools-grid', 'tech-stack');
  CREATE TYPE "public"."e_blp_blp_b_brand_partners_tools_style" AS ENUM('boxed', 'unboxed');
  CREATE TYPE "public"."e_blp_blp_b_brand_partners_density" AS ENUM('standard', 'compact', 'flexible');
  CREATE TYPE "public"."e_blp_blp_b_brand_partners_mobile_spacing" AS ENUM('standard', 'spacious');
  CREATE TYPE "public"."e_blp_blp_b_testimonials_carousel_variant" AS ENUM('classic', 'client-stories', 'home');
  CREATE TYPE "public"."e_blp_blp_b_faq_accordion_faqs_list_position" AS ENUM('after', 'before');
  CREATE TYPE "public"."e_blp_blp_b_faq_accordion_container_variant" AS ENUM('default', 'compactMobile');
  CREATE TYPE "public"."e_blp_blp_b_faq_accordion_variant" AS ENUM('split', 'home');
  CREATE TYPE "public"."e_blp_blp_b_faq_accordion_icon_variant" AS ENUM('circle-cross', 'default');
  CREATE TYPE "public"."e_blp_blp_b_cta_banner_variant" AS ENUM('gradient', 'image', 'white-label', 'home-white-label', 'two-col-cta');
  CREATE TYPE "public"."e_blp_blp_b_cta_banner_description_size" AS ENUM('default', 'compact');
  CREATE TYPE "public"."e_blp_blp_b_cta_banner_image_position" AS ENUM('left', 'right');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"prefix" varchar DEFAULT 'uploads',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar
  );
  
  CREATE TABLE "documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"description" varchar,
  	"prefix" varchar DEFAULT 'documents',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "authors" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar,
  	"role" varchar,
  	"avatar_url" varchar,
  	"avatar_id" integer,
  	"linkedin" varchar,
  	"bio" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "test_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"client_name" varchar NOT NULL,
  	"company" varchar NOT NULL,
  	"quote" varchar NOT NULL,
  	"title" varchar,
  	"role" varchar,
  	"video_id" varchar,
  	"video_upload_date" varchar,
  	"avatar_id" integer,
  	"portrait_id" integer,
  	"company_logo_id" integer,
  	"company_logo_alt" varchar,
  	"company_href" varchar,
  	"rating" numeric DEFAULT 5,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "posts_blocks_blog_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"level" "enum_posts_blocks_blog_heading_level" DEFAULT '2',
  	"text" varchar,
  	"anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_blog_paragraph" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "bl_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "posts_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"ordered" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_blog_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "biwc_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "posts_blocks_blog_image_with_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"heading_level" "enum_posts_blocks_blog_image_with_content_heading_level" DEFAULT '3',
  	"heading" varchar,
  	"anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "bt_headers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"header_text" varchar
  );
  
  CREATE TABLE "btr_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"cell_text" varchar
  );
  
  CREATE TABLE "bt_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "posts_blocks_blog_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_blog_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_posts_blocks_blog_divider_style" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "p_toc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"level" numeric DEFAULT 2
  );
  
  CREATE TABLE "p_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"date" timestamp(3) with time zone,
  	"display_date" varchar,
  	"featured_image_id" integer,
  	"excerpt" varchar,
  	"author_id" integer,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_canonical_url" varchar,
  	"seo_meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "_posts_v_blocks_blog_heading" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"level" "enum__posts_v_blocks_blog_heading_level" DEFAULT '2',
  	"text" varchar,
  	"anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_blog_paragraph" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_bl_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_blog_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"ordered" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_blog_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_biwc_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_blog_image_with_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"heading_level" "enum__posts_v_blocks_blog_image_with_content_heading_level" DEFAULT '3',
  	"heading" varchar,
  	"anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_bt_headers_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_btr_cells_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"cell_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_bt_rows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_blog_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_blog_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__posts_v_blocks_blog_divider_style" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_p_toc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"level" numeric DEFAULT 2,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_p_faqs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_date" timestamp(3) with time zone,
  	"version_display_date" varchar,
  	"version_featured_image_id" integer,
  	"version_excerpt" varchar,
  	"version_author_id" integer,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_canonical_url" varchar,
  	"version_seo_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "cs_hero_eb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "cs_arch_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar
  );
  
  CREATE TABLE "cs_km_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"stat" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "cs_ch_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "cs_sol_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "cs_pa_nodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_cs_pa_nodes_variant" DEFAULT 'default',
  	"category" varchar,
  	"title" varchar
  );
  
  CREATE TABLE "cs_pa_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_arrow_after" boolean DEFAULT false
  );
  
  CREATE TABLE "cs_kft_hdrs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "cs_kft_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "cs_kft_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "cs_kf_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "cs_ps_lrows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"detail" varchar,
  	"metric" varchar
  );
  
  CREATE TABLE "cs_ps_ritems" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "cs_mr_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"stat" varchar,
  	"label" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "cs_tp_chips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"count" varchar,
  	"role" varchar
  );
  
  CREATE TABLE "cs_tp_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "cs_pd_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" varchar,
  	"name" varchar
  );
  
  CREATE TABLE "cs_pt_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"highlight" boolean DEFAULT false
  );
  
  CREATE TABLE "cs_csi_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "cs_cst_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "cs_custom_secs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "case_studies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"client_name" varchar,
  	"project_title" varchar,
  	"industry" varchar,
  	"technology" varchar DEFAULT 'Shopify / Shopify Plus',
  	"location" varchar DEFAULT 'Surat, Gujarat, India',
  	"website_url" varchar,
  	"app_store_url" varchar,
  	"play_store_url" varchar,
  	"summary" varchar,
  	"hero_image_id" integer,
  	"archive_title" varchar,
  	"archive_technology" varchar,
  	"archive_industry" varchar,
  	"archive_excerpt" varchar,
  	"key_metrics_heading" varchar,
  	"showcase_top_eyebrow" varchar,
  	"showcase_top_heading" varchar,
  	"showcase_top_description" varchar,
  	"showcase_top_desktop_image_id" integer,
  	"showcase_top_mobile_image_id" integer,
  	"challenge_eyebrow" varchar,
  	"challenge_heading" varchar,
  	"challenge_description" varchar,
  	"solutions_eyebrow" varchar,
  	"solutions_heading" varchar,
  	"solutions_lead" varchar,
  	"platform_architecture_eyebrow" varchar,
  	"platform_architecture_heading" varchar,
  	"platform_architecture_description" varchar,
  	"platform_architecture_core_rule_label" varchar,
  	"platform_architecture_core_rule_text" varchar,
  	"key_features_eyebrow" varchar,
  	"key_features_heading" varchar,
  	"key_features_description" varchar,
  	"key_features_is_two_column" boolean DEFAULT false,
  	"performance_security_eyebrow" varchar,
  	"performance_security_heading" varchar,
  	"performance_security_description" varchar,
  	"performance_security_left_title" varchar,
  	"performance_security_left_subtitle" varchar,
  	"performance_security_left_description" varchar,
  	"performance_security_left_note" varchar,
  	"performance_security_right_title" varchar,
  	"performance_security_right_description" varchar,
  	"performance_security_right_note" varchar,
  	"showcase_bottom_eyebrow" varchar,
  	"showcase_bottom_heading" varchar,
  	"showcase_bottom_description" varchar,
  	"showcase_bottom_desktop_image_id" integer,
  	"showcase_bottom_mobile_image_id" integer,
  	"measured_results_eyebrow" varchar,
  	"measured_results_heading" varchar,
  	"measured_results_description" varchar,
  	"team_process_eyebrow" varchar,
  	"team_process_heading" varchar,
  	"team_process_process_heading" varchar,
  	"team_process_process_description" varchar,
  	"project_delivery_eyebrow" varchar,
  	"project_delivery_heading" varchar,
  	"project_takeaway_eyebrow" varchar,
  	"project_takeaway_heading" varchar,
  	"testimonial_id" integer,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_canonical_url" varchar,
  	"seo_meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_case_studies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "case_studies_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "_cs_hero_eb_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_arch_tags_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_km_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"stat" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_ch_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_sol_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_pa_nodes_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__cs_pa_nodes_v_variant" DEFAULT 'default',
  	"category" varchar,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_pa_rows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_arrow_after" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_kft_hdrs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_kft_cells_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_kft_rows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_kf_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_ps_lrows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"detail" varchar,
  	"metric" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_ps_ritems_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_mr_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"stat" varchar,
  	"label" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_tp_chips_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"count" varchar,
  	"role" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_tp_steps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_pd_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" varchar,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_pt_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"highlight" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_csi_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_cst_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cs_custom_secs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"lead" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_case_studies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_client_name" varchar,
  	"version_project_title" varchar,
  	"version_industry" varchar,
  	"version_technology" varchar DEFAULT 'Shopify / Shopify Plus',
  	"version_location" varchar DEFAULT 'Surat, Gujarat, India',
  	"version_website_url" varchar,
  	"version_app_store_url" varchar,
  	"version_play_store_url" varchar,
  	"version_summary" varchar,
  	"version_hero_image_id" integer,
  	"version_archive_title" varchar,
  	"version_archive_technology" varchar,
  	"version_archive_industry" varchar,
  	"version_archive_excerpt" varchar,
  	"version_key_metrics_heading" varchar,
  	"version_showcase_top_eyebrow" varchar,
  	"version_showcase_top_heading" varchar,
  	"version_showcase_top_description" varchar,
  	"version_showcase_top_desktop_image_id" integer,
  	"version_showcase_top_mobile_image_id" integer,
  	"version_challenge_eyebrow" varchar,
  	"version_challenge_heading" varchar,
  	"version_challenge_description" varchar,
  	"version_solutions_eyebrow" varchar,
  	"version_solutions_heading" varchar,
  	"version_solutions_lead" varchar,
  	"version_platform_architecture_eyebrow" varchar,
  	"version_platform_architecture_heading" varchar,
  	"version_platform_architecture_description" varchar,
  	"version_platform_architecture_core_rule_label" varchar,
  	"version_platform_architecture_core_rule_text" varchar,
  	"version_key_features_eyebrow" varchar,
  	"version_key_features_heading" varchar,
  	"version_key_features_description" varchar,
  	"version_key_features_is_two_column" boolean DEFAULT false,
  	"version_performance_security_eyebrow" varchar,
  	"version_performance_security_heading" varchar,
  	"version_performance_security_description" varchar,
  	"version_performance_security_left_title" varchar,
  	"version_performance_security_left_subtitle" varchar,
  	"version_performance_security_left_description" varchar,
  	"version_performance_security_left_note" varchar,
  	"version_performance_security_right_title" varchar,
  	"version_performance_security_right_description" varchar,
  	"version_performance_security_right_note" varchar,
  	"version_showcase_bottom_eyebrow" varchar,
  	"version_showcase_bottom_heading" varchar,
  	"version_showcase_bottom_description" varchar,
  	"version_showcase_bottom_desktop_image_id" integer,
  	"version_showcase_bottom_mobile_image_id" integer,
  	"version_measured_results_eyebrow" varchar,
  	"version_measured_results_heading" varchar,
  	"version_measured_results_description" varchar,
  	"version_team_process_eyebrow" varchar,
  	"version_team_process_heading" varchar,
  	"version_team_process_process_heading" varchar,
  	"version_team_process_process_description" varchar,
  	"version_project_delivery_eyebrow" varchar,
  	"version_project_delivery_heading" varchar,
  	"version_project_takeaway_eyebrow" varchar,
  	"version_project_takeaway_heading" varchar,
  	"version_testimonial_id" integer,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_canonical_url" varchar,
  	"version_seo_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__case_studies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_case_studies_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"case_studies_id" integer
  );
  
  CREATE TABLE "sh_eb" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sh_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sh_hl" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sh_pkgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hours" numeric,
  	"rate" numeric,
  	"previous_rate" numeric,
  	"cost" numeric,
  	"previous_cost" numeric,
  	"purchase_href" varchar
  );
  
  CREATE TABLE "sh_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "sh_ts_s" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 1600,
  	"height" numeric DEFAULT 2380
  );
  
  CREATE TABLE "sh_scrls" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 434,
  	"height" numeric DEFAULT 256
  );
  
  CREATE TABLE "sh_shwcs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 548,
  	"height" numeric DEFAULT 323
  );
  
  CREATE TABLE "sh_bdgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"src" varchar,
  	"name" varchar,
  	"alt" varchar,
  	"href" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44
  );
  
  CREATE TABLE "pages_blocks_service_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_service_hero_variant" DEFAULT 'video',
  	"mobile_badge_layout" "enum_pages_blocks_service_hero_mobile_badge_layout" DEFAULT 'divided',
  	"hero_component" "enum_pages_blocks_service_hero_hero_component" DEFAULT 'auto',
  	"body_layout" "enum_pages_blocks_service_hero_body_layout" DEFAULT 'default',
  	"tablet_media_visibility" "enum_pages_blocks_service_hero_tablet_media_visibility" DEFAULT 'auto',
  	"background_color" "enum_pages_blocks_service_hero_background_color" DEFAULT 'cream',
  	"container_variant" "enum_pages_blocks_service_hero_container_variant" DEFAULT 'default',
  	"wrapper_class_name" varchar,
  	"eyebrow" varchar,
  	"title" varchar,
  	"title_accent" varchar,
  	"title_accent_tag" "enum_pages_blocks_service_hero_title_accent_tag" DEFAULT 'i',
  	"title_accent_position" "enum_pages_blocks_service_hero_title_accent_position" DEFAULT 'end',
  	"subtitle" varchar,
  	"lead" varchar,
  	"description" varchar,
  	"secondary_description" varchar,
  	"primary_cta_label" varchar DEFAULT 'Let''s Talk',
  	"primary_cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"secondary_cta_aria_label" varchar,
  	"secondary_cta_target" "enum_pages_blocks_service_hero_secondary_cta_target" DEFAULT '_self',
  	"highlights_heading" varchar,
  	"pricing_heading_prefix" varchar,
  	"pricing_heading_accent" varchar,
  	"pricing_heading_suffix" varchar,
  	"delivery_title" varchar,
  	"title_before_teamwork" varchar,
  	"teamwork" varchar,
  	"title_after_teamwork" varchar,
  	"showcase_layout" "enum_pages_blocks_service_hero_showcase_layout" DEFAULT 'ourWork',
  	"hide_showcase_on_mobile" boolean DEFAULT true,
  	"video_id" integer,
  	"video_src" varchar,
  	"video_poster_id" integer,
  	"video_poster_src" varchar,
  	"video_logo_logo_id" integer,
  	"video_logo_src" varchar,
  	"video_logo_alt" varchar,
  	"video_logo_width" numeric DEFAULT 143,
  	"video_logo_height" numeric DEFAULT 30,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"image_width" numeric DEFAULT 684,
  	"image_height" numeric DEFAULT 550,
  	"image_blend" "enum_pages_blocks_service_hero_image_blend" DEFAULT 'normal',
  	"image_alignment" "enum_pages_blocks_service_hero_image_alignment" DEFAULT 'center',
  	"top_badge_image_id" integer,
  	"top_badge_src" varchar,
  	"top_badge_alt" varchar,
  	"top_badge_width" numeric DEFAULT 346,
  	"top_badge_height" numeric DEFAULT 212,
  	"bottom_badge_image_id" integer,
  	"bottom_badge_src" varchar,
  	"bottom_badge_alt" varchar,
  	"bottom_badge_width" numeric DEFAULT 260,
  	"bottom_badge_height" numeric DEFAULT 252,
  	"bg_shape_id" integer,
  	"bg_shape_src" varchar,
  	"show_reviews" boolean DEFAULT true,
  	"max_width" "enum_pages_blocks_service_hero_max_width" DEFAULT 'default',
  	"co_branding_enabled" boolean DEFAULT false,
  	"co_branding_left_logo_logo_id" integer,
  	"co_branding_left_logo_src" varchar,
  	"co_branding_left_logo_alt" varchar,
  	"co_branding_left_logo_width" numeric DEFAULT 147,
  	"co_branding_left_logo_height" numeric DEFAULT 37,
  	"co_branding_separator_logo_id" integer,
  	"co_branding_separator_src" varchar,
  	"co_branding_separator_alt" varchar,
  	"co_branding_separator_width" numeric DEFAULT 29,
  	"co_branding_separator_height" numeric DEFAULT 29,
  	"co_branding_right_logo_logo_id" integer,
  	"co_branding_right_logo_src" varchar,
  	"co_branding_right_logo_alt" varchar,
  	"co_branding_right_logo_width" numeric DEFAULT 130,
  	"co_branding_right_logo_height" numeric DEFAULT 39,
  	"block_name" varchar
  );
  
  CREATE TABLE "bp_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"row" "enum_bp_items_row" DEFAULT '1',
  	"logo_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44,
  	"href" varchar
  );
  
  CREATE TABLE "bp_titems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "bp_tcats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" varchar
  );
  
  CREATE TABLE "pages_blocks_brand_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_brand_partners_variant" DEFAULT 'slider',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"slug" varchar,
  	"aria_label" varchar,
  	"tools_style" "enum_pages_blocks_brand_partners_tools_style" DEFAULT 'boxed',
  	"density" "enum_pages_blocks_brand_partners_density" DEFAULT 'compact',
  	"mobile_spacing" "enum_pages_blocks_brand_partners_mobile_spacing" DEFAULT 'standard',
  	"show_heading" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "fa_apts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" boolean DEFAULT false
  );
  
  CREATE TABLE "fa_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "fa_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"list_position" "enum_fa_items_list_position" DEFAULT 'after',
  	"secondary_answer" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"description" varchar,
  	"id_prefix" varchar DEFAULT 'faq',
  	"section_id" varchar,
  	"container_variant" "enum_pages_blocks_faq_accordion_container_variant" DEFAULT 'default',
  	"variant" "enum_pages_blocks_faq_accordion_variant" DEFAULT 'split',
  	"icon_variant" "enum_pages_blocks_faq_accordion_icon_variant" DEFAULT 'circle-cross',
  	"animate_on_reveal" boolean DEFAULT false,
  	"lazy_accordion" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "cb_blts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_cta_banner_variant" DEFAULT 'gradient',
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Interested to know more about our dynamic work?',
  	"description" varchar,
  	"description_size" "enum_pages_blocks_cta_banner_description_size" DEFAULT 'default',
  	"cta_label" varchar DEFAULT 'Let''s Talk',
  	"cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"background_image_id" integer,
  	"background_image_src" varchar,
  	"image_position" "enum_pages_blocks_cta_banner_image_position" DEFAULT 'left',
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tc_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"company" varchar,
  	"quote" varchar,
  	"video_id" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"logo_id" integer,
  	"logo_src" varchar,
  	"logo_alt" varchar,
  	"logo_width" numeric DEFAULT 120,
  	"logo_height" numeric DEFAULT 40
  );
  
  CREATE TABLE "pages_blocks_testimonials_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Words from Our Happy Clients',
  	"description" varchar,
  	"variant" "enum_pages_blocks_testimonials_carousel_variant" DEFAULT 'classic',
  	"has_top_padding" boolean DEFAULT false,
  	"section_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sg_pills" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sg_blts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sg_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"number" varchar,
  	"badge" varchar,
  	"title" varchar,
  	"description" varchar,
  	"icon_name" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "pages_blocks_services_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"variant" "enum_pages_blocks_services_grid_variant" DEFAULT 'stage-services',
  	"card_variant" "enum_pages_blocks_services_grid_card_variant" DEFAULT 'green',
  	"columns" "enum_pages_blocks_services_grid_columns" DEFAULT '3',
  	"header_layout" "enum_pages_blocks_services_grid_header_layout" DEFAULT 'centered',
  	"section_id" varchar,
  	"class_name" varchar,
  	"catalog_theme" "enum_pages_blocks_services_grid_catalog_theme" DEFAULT 'pista',
  	"shared_icon_name" varchar,
  	"hide_cta" boolean DEFAULT false,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"cta_aria_label" varchar,
  	"theme_slug" varchar,
  	"icon_kind" "enum_pages_blocks_services_grid_icon_kind",
  	"remove_bottom_padding" boolean DEFAULT false,
  	"six_cards" boolean DEFAULT false,
  	"last_col_full" boolean DEFAULT false,
  	"is_rounded_number" boolean DEFAULT false,
  	"bottom_note" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"preserve_breaks" boolean DEFAULT false,
  	"banner_badge" varchar,
  	"banner_title" varchar,
  	"banner_description" varchar,
  	"banner_cta_label" varchar,
  	"banner_cta_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"category" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"metrics" varchar,
  	"tags" varchar,
  	"platform_mark_image_id" integer,
  	"platform_mark_src" varchar,
  	"platform_mark_width" numeric DEFAULT 44,
  	"platform_mark_height" numeric DEFAULT 44
  );
  
  CREATE TABLE "pages_blocks_portfolio_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Selected Ecommerce Work',
  	"description" varchar,
  	"variant" "enum_pages_blocks_portfolio_showcase_variant" DEFAULT 'default',
  	"section_id" varchar,
  	"remove_top_padding" boolean DEFAULT false,
  	"remove_bottom_padding" boolean DEFAULT false,
  	"category" varchar,
  	"columns" "enum_pages_blocks_portfolio_showcase_columns" DEFAULT '4',
  	"header_layout" "enum_pages_blocks_portfolio_showcase_header_layout" DEFAULT 'split',
  	"card_variant" "enum_pages_blocks_portfolio_showcase_card_variant" DEFAULT 'default',
  	"hide_cta" boolean DEFAULT false,
  	"cta_label" varchar DEFAULT 'View All Projects',
  	"cta_href" varchar DEFAULT '/our-work/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"platform_mark_image_id" integer,
  	"platform_mark_src" varchar,
  	"platform_mark_width" numeric DEFAULT 130,
  	"platform_mark_height" numeric DEFAULT 36,
  	"block_name" varchar
  );
  
  CREATE TABLE "pr_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pr_cntrs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"suffix" varchar,
  	"label" varchar,
  	"sub_label" varchar
  );
  
  CREATE TABLE "pr_boxes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"badge_text" varchar,
  	"icon_name" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_proof_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"secondary_description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"variant" "enum_pages_blocks_proof_stats_variant" DEFAULT 'counters-bar',
  	"columns" "enum_pages_blocks_proof_stats_columns" DEFAULT '5',
  	"theme" "enum_pages_blocks_proof_stats_theme" DEFAULT 'light',
  	"eyebrow_variant" "enum_pages_blocks_proof_stats_eyebrow_variant" DEFAULT 'dash',
  	"section_id" varchar,
  	"theme_slug" varchar,
  	"note" varchar,
  	"partner_heading" varchar,
  	"partner_description" varchar,
  	"partner_logo_id" integer,
  	"partner_logo_src" varchar,
  	"partner_logo_alt" varchar,
  	"logo_href" varchar,
  	"partner_link_label" varchar,
  	"partner_link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pt_blts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pt_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step" varchar,
  	"title" varchar,
  	"secondary_title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar
  );
  
  CREATE TABLE "pages_blocks_process_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"note" varchar,
  	"variant" "enum_pages_blocks_process_timeline_variant" DEFAULT 'development-process',
  	"columns" "enum_pages_blocks_process_timeline_columns" DEFAULT '4',
  	"eyebrow_variant" "enum_pages_blocks_process_timeline_eyebrow_variant" DEFAULT 'dash',
  	"is_bg_transparent" boolean DEFAULT false,
  	"card_variant" "enum_pages_blocks_process_timeline_card_variant" DEFAULT 'pista',
  	"section_id" varchar,
  	"heading_id" varchar,
  	"class_name" varchar,
  	"remove_top_padding" boolean DEFAULT false,
  	"remove_bottom_padding" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pr_pln_b" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pr_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"badge" varchar,
  	"price" varchar,
  	"period" varchar,
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'Get Started',
  	"cta_href" varchar DEFAULT '/request-quote/'
  );
  
  CREATE TABLE "pages_blocks_pricing_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Our Engagement Models',
  	"description" varchar,
  	"variant" "enum_pages_blocks_pricing_table_variant" DEFAULT 'tiers',
  	"block_name" varchar
  );
  
  CREATE TABLE "tb_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "tb_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "pages_blocks_text_box" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"variant" "enum_pages_blocks_text_box_variant" DEFAULT 'green',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean DEFAULT false,
  	"intro_content" jsonb,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"container_width" "enum_pages_blocks_form_block_container_width" DEFAULT 'standard',
  	"block_name" varchar
  );
  
  CREATE TABLE "cnt_ql" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "cnt_offices" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"city" varchar,
  	"address" varchar,
  	"phone" varchar,
  	"phone_href" varchar,
  	"directions_href" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_offices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"directions_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cd_soc" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"sales_label" varchar,
  	"sales_email" varchar,
  	"sales_phone" varchar,
  	"sales_phone_href" varchar,
  	"hr_label" varchar,
  	"hr_email" varchar,
  	"hr_phone" varchar,
  	"hr_phone_href" varchar,
  	"hr_action_label" varchar,
  	"hr_action_href" varchar,
  	"discovery_call_label" varchar,
  	"discovery_call_action_label" varchar,
  	"discovery_call_action_href" varchar,
  	"discovery_call_description" varchar,
  	"social_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "rq_cnts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"unit" varchar
  );
  
  CREATE TABLE "rq_bdgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"aria_label" varchar,
  	"logo_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric,
  	"height" numeric
  );
  
  CREATE TABLE "rq_tests" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"quote" varchar,
  	"avatar_id" integer,
  	"avatar_src" varchar
  );
  
  CREATE TABLE "rq_bopts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"option" varchar
  );
  
  CREATE TABLE "pages_blocks_request_quote_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_description" varchar,
  	"form_title" varchar,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_career_apply" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"phone_label" varchar,
  	"phone_number" varchar,
  	"phone_href" varchar,
  	"email_label" varchar,
  	"email_address" varchar,
  	"email_href" varchar,
  	"note" varchar,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "at_miles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 400,
  	"height" numeric DEFAULT 260
  );
  
  CREATE TABLE "pages_blocks_about_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT '2006 to 2026 and Beyond',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "af_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"bio" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar,
  	"linkedin" varchar
  );
  
  CREATE TABLE "pages_blocks_about_founders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Leadership',
  	"title" varchar DEFAULT 'Meet the Founders',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "lg_imgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"caption" varchar,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 334,
  	"height" numeric DEFAULT 406
  );
  
  CREATE TABLE "pages_blocks_life_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "owp_flts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"filter_id" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "owp_alinks" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"icon_id" integer,
  	"icon_src" varchar
  );
  
  CREATE TABLE "owp_projs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"project_id" varchar,
  	"platform" "enum_owp_projs_platform",
  	"name" varchar,
  	"category" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"platform_mark_image_id" integer,
  	"platform_mark_src" varchar,
  	"platform_mark_width" numeric,
  	"platform_mark_height" numeric
  );
  
  CREATE TABLE "pages_blocks_our_work_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Portfolio',
  	"title" varchar DEFAULT 'Selected Projects That Delivered Real Business Impact',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "hc_pts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "hc_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"note" varchar,
  	"cta" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_hours_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Shopify Resources Comparison',
  	"heading" varchar DEFAULT 'In-House vs. Freelancer vs. Dynamic Dreamz',
  	"description" varchar,
  	"badge" varchar DEFAULT 'The Best of Both Worlds',
  	"block_name" varchar
  );
  
  CREATE TABLE "cb_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "pages_blocks_cro_barriers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Stop Losing Revenue',
  	"heading" varchar DEFAULT 'Is Your Store Leaking Conversions at Key Touchpoints?',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ef_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_evaluation_framework" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Evaluation Framework',
  	"heading" varchar DEFAULT '10-Point Framework for Choosing Your Shopify Plus Partner',
  	"description" varchar,
  	"theme" "enum_pages_blocks_evaluation_framework_theme" DEFAULT 'white',
  	"section_id" varchar,
  	"class_name" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "wld_cols" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"is_winner" boolean DEFAULT false,
  	"kicker" varchar,
  	"pill" varchar
  );
  
  CREATE TABLE "wld_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"feature" varchar,
  	"in_house" varchar,
  	"freelancer" varchar,
  	"partner" varchar
  );
  
  CREATE TABLE "pages_blocks_white_label_delivery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Delivery Models',
  	"heading" varchar DEFAULT 'Choose the Right White-Label Delivery Model for Your Agency',
  	"description" varchar,
  	"primary_cta_label" varchar DEFAULT 'Schedule Agency Call',
  	"primary_cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar DEFAULT 'View Rate Card',
  	"secondary_cta_href" varchar DEFAULT '/buy-shopify-development-hours/',
  	"block_name" varchar
  );
  
  CREATE TABLE "ba_pts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "ba_apps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"title" varchar,
  	"description" varchar,
  	"is_highlighted" boolean DEFAULT false
  );
  
  CREATE TABLE "ba_prfs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_b2b_architecture" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'B2B Architecture',
  	"heading" varchar DEFAULT 'Choose the Right Shopify B2B Architecture for Your Growth',
  	"description" varchar,
  	"section_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "rh_pts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "rh_clnks" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "rh_cats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "pages_blocks_resources_hub" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'E-commerce Insights, Checklists & Migration Guides',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tfb_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_theme_features_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "aed_tools" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_ai_empowered_delivery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_ai_empowered_delivery_variant" DEFAULT 'default',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"callout" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"address_title" varchar,
  	"address_address" varchar,
  	"address_link_label" varchar,
  	"address_link_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "hspa_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "hspa_cntrs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"tone" "enum_hspa_cntrs_tone" DEFAULT 'green'
  );
  
  CREATE TABLE "pages_blocks_home_shopify_plus_agency" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"video_id" integer,
  	"video_src" varchar DEFAULT '/assets/home/why-dynamic-dreamz.mp4',
  	"poster_id" integer,
  	"poster_src" varchar DEFAULT '/assets/about/hero-video-poster.webp',
  	"block_name" varchar
  );
  
  CREATE TABLE "hcs_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"body" varchar,
  	"href" varchar,
  	"cta" varchar DEFAULT 'Learn More'
  );
  
  CREATE TABLE "pages_blocks_home_commerce_solutions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "hsw_projs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"technology" varchar,
  	"href" varchar,
  	"media_type" "enum_hsw_projs_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"video_id" integer,
  	"video_src" varchar,
  	"video_poster_id" integer,
  	"video_poster_src" varchar
  );
  
  CREATE TABLE "pages_blocks_home_selected_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Selected Work',
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'View All Projects',
  	"cta_href" varchar DEFAULT '/our-work/',
  	"block_name" varchar
  );
  
  CREATE TABLE "hi_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"width" numeric DEFAULT 1024,
  	"height" numeric DEFAULT 774,
  	"date" varchar,
  	"display_date" varchar,
  	"category" varchar DEFAULT 'Shopify',
  	"category_href" varchar DEFAULT '/blogs/?category=shopify'
  );
  
  CREATE TABLE "pages_blocks_home_insights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Fresh From Dynamic Dreamz',
  	"cta_label" varchar DEFAULT 'View All Blogs',
  	"cta_href" varchar DEFAULT '/blogs/',
  	"block_name" varchar
  );
  
  CREATE TABLE "ct_dtls" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "ct_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tab_id" varchar,
  	"label" varchar,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_credential_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pdp_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pdp_items_kind" DEFAULT 'text',
  	"label" varchar,
  	"value" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar
  );
  
  CREATE TABLE "pages_blocks_partner_directory_proof" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ca_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_cro_assessment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'Request CRO Assessment',
  	"cta_href" varchar DEFAULT '/request-quote/',
  	"block_name" varchar
  );
  
  CREATE TABLE "ss_ftrs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "ss_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"scenario_id" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"kicker" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"meta" varchar,
  	"primary_cta_label" varchar DEFAULT 'Discuss Scenario',
  	"primary_cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar
  );
  
  CREATE TABLE "pages_blocks_support_scenarios" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'We Are Dynamic Dreamz',
  	"description" varchar,
  	"caption" varchar,
  	"video_id" varchar,
  	"video_title" varchar,
  	"poster_id" integer,
  	"poster_src" varchar,
  	"poster_alt" varchar,
  	"overlay_id" integer,
  	"overlay_src" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "av_vals" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_name" varchar,
  	"icon_id" integer,
  	"icon_src" varchar
  );
  
  CREATE TABLE "pages_blocks_about_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Our Core Values',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "lch_vals" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar
  );
  
  CREATE TABLE "pages_blocks_life_culture_hiring" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_life_culture_hiring_variant" DEFAULT 'culture',
  	"title" varchar,
  	"description" varchar,
  	"cta" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "co_locs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" "enum_co_locs_slug",
  	"label" varchar
  );
  
  CREATE TABLE "co_jlocs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "co_jobs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"title" varchar,
  	"application_title" varchar,
  	"experience" varchar,
  	"job_type" varchar,
  	"posted_on" varchar,
  	"posted_date" varchar,
  	"positions" numeric DEFAULT 1,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"summary" varchar,
  	"job_description_pdf_id" integer,
  	"job_description" varchar
  );
  
  CREATE TABLE "pages_blocks_career_opportunities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar DEFAULT 'Current Opportunities',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ht_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_hours_tasks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'What Can You Use Shopify Hours For?',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "mac_hdrs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "mac_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"app_builder" varchar,
  	"custom" varchar
  );
  
  CREATE TABLE "pages_blocks_mobile_app_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Why Build a Custom Shopify Mobile App vs Using App Builders?',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ssm_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar
  );
  
  CREATE TABLE "ssm_urls" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" varchar,
  	"status_code" varchar DEFAULT '301 Moved Permanently',
  	"target" varchar
  );
  
  CREATE TABLE "ssm_chks" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_seo_safe_migration" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tca_pts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"label" varchar,
  	"value" varchar,
  	"rating_image_id" integer,
  	"rating_image_src" varchar
  );
  
  CREATE TABLE "tca_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"title" varchar,
  	"description" varchar,
  	"logo_id" integer,
  	"logo_src" varchar,
  	"logo_alt" varchar,
  	"is_highlighted" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_theme_customization_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "mp_sbitems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "mp_sboxes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "mp_catitems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "mp_cats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "mp_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step_number" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_migration_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar DEFAULT 'migration-process',
  	"title_align" "enum_pages_blocks_migration_process_title_align" DEFAULT 'left',
  	"variant" "enum_pages_blocks_migration_process_variant" DEFAULT 'cards',
  	"block_name" varchar
  );
  
  CREATE TABLE "icd_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_industry_custom_dev" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sab_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar
  );
  
  CREATE TABLE "pages_blocks_shopify_app_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Key benefits of Shopify Appmaker',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "smd_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"href" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44
  );
  
  CREATE TABLE "smd_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"description" varchar,
  	"show_badges" boolean DEFAULT true
  );
  
  CREATE TABLE "pages_blocks_shopify_mobile_app_dtc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Shopify Mobile App Development for DTC Brands',
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sme_pts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sme_moments" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_shopify_mobile_app_experience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Bring Mobile Shopping Moments Closer to Your Customers',
  	"description" varchar,
  	"columns" "enum_pages_blocks_shopify_mobile_app_experience_columns" DEFAULT '4',
  	"section_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "maw_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"category" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"href" varchar,
  	"app_store_url" varchar,
  	"play_store_url" varchar
  );
  
  CREATE TABLE "pages_blocks_mobile_app_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Explore Our Work',
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'View our work',
  	"cta_href" varchar DEFAULT '/our-work/',
  	"cta_aria_label" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"secondary_cta_aria_label" varchar,
  	"android_icon_id" integer,
  	"android_icon_src" varchar,
  	"ios_icon_id" integer,
  	"ios_icon_src" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "ap_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"stack" varchar
  );
  
  CREATE TABLE "pages_blocks_architecture_patterns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_tech_keywords" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro_text" varchar,
  	"highlighted_text" varchar,
  	"body_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sa_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"additional_info" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_shopify_apps_directory" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Shopify Public Apps',
  	"block_name" varchar
  );
  
  CREATE TABLE "rst_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "rst_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "rst_blts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "rst_close" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "rst_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"topic_id" varchar,
  	"label" varchar,
  	"heading" varchar
  );
  
  CREATE TABLE "pages_blocks_risks_shopify_topics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "dr_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_design_reasons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "wls_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"href" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_white_label_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id_prefix" varchar DEFAULT 'white-label-service',
  	"show_cta" boolean DEFAULT true,
  	"cta_label" varchar DEFAULT 'Request A Quote',
  	"block_name" varchar
  );
  
  CREATE TABLE "wlst_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_white_label_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "wlw_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_white_label_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sb2b_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sb2b_ftrs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sb2b_btns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"aria_label" varchar
  );
  
  CREATE TABLE "sb2b_meta" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_b2b_smart_b2b" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"image_width" numeric DEFAULT 1360,
  	"image_height" numeric DEFAULT 1480,
  	"block_name" varchar
  );
  
  CREATE TABLE "vk_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar
  );
  
  CREATE TABLE "pages_blocks_verified_knowledge" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cas_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "cas_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_certified_agency_support" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "csrv_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_certified_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cri_bmet" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "cri_amet" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "pages_blocks_cro_revenue_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"before_badge" varchar DEFAULT 'Current State',
  	"before_total_label" varchar DEFAULT 'Revenue',
  	"before_total_value" varchar DEFAULT '$50,000',
  	"after_badge" varchar DEFAULT 'After Optimization',
  	"after_total_label" varchar DEFAULT 'Revenue',
  	"after_total_value" varchar DEFAULT '$75,000',
  	"footer_text" varchar,
  	"footer_highlight" varchar,
  	"footer_suffix" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "cros_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "pages_blocks_cro_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "crop_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar
  );
  
  CREATE TABLE "pages_blocks_cro_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "crow_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "crow_pts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_cro_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"tagline" varchar,
  	"remove_top_padding" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "croe_ftrs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "croe_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "pages_blocks_cro_engagement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tbi_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_team_behind_it" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"hide_ctas" boolean DEFAULT false,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"secondary_cta_variant" "enum_pages_blocks_team_behind_it_secondary_cta_variant" DEFAULT 'arrowLink',
  	"block_name" varchar
  );
  
  CREATE TABLE "hau_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"pill" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar
  );
  
  CREATE TABLE "pages_blocks_how_agencies_use" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "at_km" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "at_dl" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "pages_blocks_about_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "owcs_chps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "owcs_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"category" varchar,
  	"industry" varchar,
  	"title" varchar,
  	"excerpt" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar
  );
  
  CREATE TABLE "pages_blocks_our_work_case_studies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'CASE STUDIES',
  	"title" varchar DEFAULT 'See the Story Behind the Work',
  	"description" varchar,
  	"view_case_study_label" varchar DEFAULT 'View case study',
  	"block_name" varchar
  );
  
  CREATE TABLE "rb_arts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"width" numeric DEFAULT 1024,
  	"height" numeric DEFAULT 515,
  	"date" varchar,
  	"display_date" varchar,
  	"category" varchar DEFAULT 'Shopify',
  	"category_href" varchar DEFAULT '/blogs/?category=shopify'
  );
  
  CREATE TABLE "pages_blocks_resources_blog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Shopify Blogs',
  	"block_name" varchar
  );
  
  CREATE TABLE "rs_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "rs_revs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"href" varchar,
  	"reviews" varchar,
  	"rating" varchar,
  	"logo_id" integer,
  	"logo_src" varchar,
  	"logo_width" numeric DEFAULT 78,
  	"logo_height" numeric DEFAULT 23,
  	"logo_class_name" varchar
  );
  
  CREATE TABLE "pages_blocks_resources_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Our Dynamic Story,',
  	"subtitle" varchar,
  	"video_id" varchar,
  	"video_title" varchar,
  	"poster_id" integer,
  	"poster_src" varchar,
  	"video_poster_alt" varchar,
  	"overlay_id" integer,
  	"overlay_src" varchar,
  	"star_icon_id" integer,
  	"star_icon_src" varchar DEFAULT '/assets/reviews/five-stars.svg',
  	"block_name" varchar
  );
  
  CREATE TABLE "rt_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"suffix" varchar DEFAULT '+',
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_resources_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "bdc_bens" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_book_discovery_call" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"host_name" varchar,
  	"host_role" varchar,
  	"host_image_id" integer,
  	"host_image_src" varchar,
  	"host_image_alt" varchar,
  	"calendar_heading" varchar,
  	"calendar_details" varchar,
  	"calendar_iframe_title" varchar,
  	"calendar_src" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "sm_chld" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "sm_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_site_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Site Map',
  	"check_icon_id" integer,
  	"check_icon_src" varchar DEFAULT '/assets/icons/gradient-check.svg',
  	"block_name" varchar
  );
  
  CREATE TABLE "pp_pr" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pp_pts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" boolean DEFAULT false
  );
  
  CREATE TABLE "pp_its" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pp_secs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"level" "enum_pp_secs_level" DEFAULT '2'
  );
  
  CREATE TABLE "pages_blocks_privacy_policy" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hero_title" varchar DEFAULT 'Privacy and Cookies Policy',
  	"contact_labels_email" varchar DEFAULT 'Email:',
  	"contact_labels_phone" varchar DEFAULT 'Phone:',
  	"contact_labels_address" varchar DEFAULT 'Address:',
  	"contact_name" varchar,
  	"contact_email" varchar,
  	"contact_phone" varchar,
  	"contact_phone_href" varchar,
  	"contact_address" varchar,
  	"contact_address_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "tos_pr" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "tos_it" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "tos_cp" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "tos_secs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "pages_blocks_terms_of_service" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hero_title" varchar DEFAULT 'Terms of Service',
  	"intro" varchar,
  	"contact_email" varchar DEFAULT 'support@dynamicdreamz.com',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_thank_you" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"button_placement" "enum_pages_blocks_thank_you_button_placement" DEFAULT 'above-contact',
  	"heading" varchar,
  	"description_line1" varchar,
  	"description_line2" varchar,
  	"home_cta_label" varchar DEFAULT 'Back Home',
  	"home_cta_href" varchar DEFAULT '/',
  	"contact_phone_label" varchar,
  	"contact_phone_href" varchar,
  	"contact_phone_icon_id" integer,
  	"contact_phone_icon_src" varchar DEFAULT '/assets/thank-you/call-icon.svg',
  	"contact_phone_icon_alt" varchar DEFAULT 'Call Icon',
  	"contact_email_label" varchar,
  	"contact_email_href" varchar,
  	"contact_email_icon_id" integer,
  	"contact_email_icon_src" varchar DEFAULT '/assets/thank-you/mail-icon.svg',
  	"contact_email_icon_alt" varchar DEFAULT 'Mail Icon',
  	"block_name" varchar
  );
  
  CREATE TABLE "nl_locs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" varchar,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_national_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar DEFAULT 'locations',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"seo_meta_title" varchar,
  	"seo_meta_description" varchar,
  	"seo_canonical_url" varchar,
  	"seo_meta_image_id" integer,
  	"seo_page_schema_type" "enum_pages_seo_page_schema_type" DEFAULT 'auto',
  	"seo_parent_page_id" integer,
  	"seo_prevent_indexing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_sh_eb_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_hl_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_pkgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hours" numeric,
  	"rate" numeric,
  	"previous_rate" numeric,
  	"cost" numeric,
  	"previous_cost" numeric,
  	"purchase_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_stats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_ts_s_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 1600,
  	"height" numeric DEFAULT 2380,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_scrls_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 434,
  	"height" numeric DEFAULT 256,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_shwcs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 548,
  	"height" numeric DEFAULT 323,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sh_bdgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"src" varchar,
  	"name" varchar,
  	"alt" varchar,
  	"href" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_service_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_service_hero_variant" DEFAULT 'video',
  	"mobile_badge_layout" "enum__pages_v_blocks_service_hero_mobile_badge_layout" DEFAULT 'divided',
  	"hero_component" "enum__pages_v_blocks_service_hero_hero_component" DEFAULT 'auto',
  	"body_layout" "enum__pages_v_blocks_service_hero_body_layout" DEFAULT 'default',
  	"tablet_media_visibility" "enum__pages_v_blocks_service_hero_tablet_media_visibility" DEFAULT 'auto',
  	"background_color" "enum__pages_v_blocks_service_hero_background_color" DEFAULT 'cream',
  	"container_variant" "enum__pages_v_blocks_service_hero_container_variant" DEFAULT 'default',
  	"wrapper_class_name" varchar,
  	"eyebrow" varchar,
  	"title" varchar,
  	"title_accent" varchar,
  	"title_accent_tag" "enum__pages_v_blocks_service_hero_title_accent_tag" DEFAULT 'i',
  	"title_accent_position" "enum__pages_v_blocks_service_hero_title_accent_position" DEFAULT 'end',
  	"subtitle" varchar,
  	"lead" varchar,
  	"description" varchar,
  	"secondary_description" varchar,
  	"primary_cta_label" varchar DEFAULT 'Let''s Talk',
  	"primary_cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"secondary_cta_aria_label" varchar,
  	"secondary_cta_target" "enum__pages_v_blocks_service_hero_secondary_cta_target" DEFAULT '_self',
  	"highlights_heading" varchar,
  	"pricing_heading_prefix" varchar,
  	"pricing_heading_accent" varchar,
  	"pricing_heading_suffix" varchar,
  	"delivery_title" varchar,
  	"title_before_teamwork" varchar,
  	"teamwork" varchar,
  	"title_after_teamwork" varchar,
  	"showcase_layout" "enum__pages_v_blocks_service_hero_showcase_layout" DEFAULT 'ourWork',
  	"hide_showcase_on_mobile" boolean DEFAULT true,
  	"video_id" integer,
  	"video_src" varchar,
  	"video_poster_id" integer,
  	"video_poster_src" varchar,
  	"video_logo_logo_id" integer,
  	"video_logo_src" varchar,
  	"video_logo_alt" varchar,
  	"video_logo_width" numeric DEFAULT 143,
  	"video_logo_height" numeric DEFAULT 30,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"image_width" numeric DEFAULT 684,
  	"image_height" numeric DEFAULT 550,
  	"image_blend" "enum__pages_v_blocks_service_hero_image_blend" DEFAULT 'normal',
  	"image_alignment" "enum__pages_v_blocks_service_hero_image_alignment" DEFAULT 'center',
  	"top_badge_image_id" integer,
  	"top_badge_src" varchar,
  	"top_badge_alt" varchar,
  	"top_badge_width" numeric DEFAULT 346,
  	"top_badge_height" numeric DEFAULT 212,
  	"bottom_badge_image_id" integer,
  	"bottom_badge_src" varchar,
  	"bottom_badge_alt" varchar,
  	"bottom_badge_width" numeric DEFAULT 260,
  	"bottom_badge_height" numeric DEFAULT 252,
  	"bg_shape_id" integer,
  	"bg_shape_src" varchar,
  	"show_reviews" boolean DEFAULT true,
  	"max_width" "enum__pages_v_blocks_service_hero_max_width" DEFAULT 'default',
  	"co_branding_enabled" boolean DEFAULT false,
  	"co_branding_left_logo_logo_id" integer,
  	"co_branding_left_logo_src" varchar,
  	"co_branding_left_logo_alt" varchar,
  	"co_branding_left_logo_width" numeric DEFAULT 147,
  	"co_branding_left_logo_height" numeric DEFAULT 37,
  	"co_branding_separator_logo_id" integer,
  	"co_branding_separator_src" varchar,
  	"co_branding_separator_alt" varchar,
  	"co_branding_separator_width" numeric DEFAULT 29,
  	"co_branding_separator_height" numeric DEFAULT 29,
  	"co_branding_right_logo_logo_id" integer,
  	"co_branding_right_logo_src" varchar,
  	"co_branding_right_logo_alt" varchar,
  	"co_branding_right_logo_width" numeric DEFAULT 130,
  	"co_branding_right_logo_height" numeric DEFAULT 39,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_bp_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"row" "enum__bp_items_v_row" DEFAULT '1',
  	"logo_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_bp_titems_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_bp_tcats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_brand_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_brand_partners_variant" DEFAULT 'slider',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"slug" varchar,
  	"aria_label" varchar,
  	"tools_style" "enum__pages_v_blocks_brand_partners_tools_style" DEFAULT 'boxed',
  	"density" "enum__pages_v_blocks_brand_partners_density" DEFAULT 'compact',
  	"mobile_spacing" "enum__pages_v_blocks_brand_partners_mobile_spacing" DEFAULT 'standard',
  	"show_heading" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_fa_apts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fa_list_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fa_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"list_position" "enum__fa_items_v_list_position" DEFAULT 'after',
  	"secondary_answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"description" varchar,
  	"id_prefix" varchar DEFAULT 'faq',
  	"section_id" varchar,
  	"container_variant" "enum__pages_v_blocks_faq_accordion_container_variant" DEFAULT 'default',
  	"variant" "enum__pages_v_blocks_faq_accordion_variant" DEFAULT 'split',
  	"icon_variant" "enum__pages_v_blocks_faq_accordion_icon_variant" DEFAULT 'circle-cross',
  	"animate_on_reveal" boolean DEFAULT false,
  	"lazy_accordion" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cb_blts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_cta_banner_variant" DEFAULT 'gradient',
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Interested to know more about our dynamic work?',
  	"description" varchar,
  	"description_size" "enum__pages_v_blocks_cta_banner_description_size" DEFAULT 'default',
  	"cta_label" varchar DEFAULT 'Let''s Talk',
  	"cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"background_image_id" integer,
  	"background_image_src" varchar,
  	"image_position" "enum__pages_v_blocks_cta_banner_image_position" DEFAULT 'left',
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tc_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"company" varchar,
  	"quote" varchar,
  	"video_id" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"logo_id" integer,
  	"logo_src" varchar,
  	"logo_alt" varchar,
  	"logo_width" numeric DEFAULT 120,
  	"logo_height" numeric DEFAULT 40,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonials_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Words from Our Happy Clients',
  	"description" varchar,
  	"variant" "enum__pages_v_blocks_testimonials_carousel_variant" DEFAULT 'classic',
  	"has_top_padding" boolean DEFAULT false,
  	"section_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sg_pills_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sg_blts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sg_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"number" varchar,
  	"badge" varchar,
  	"title" varchar,
  	"description" varchar,
  	"icon_name" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_services_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"variant" "enum__pages_v_blocks_services_grid_variant" DEFAULT 'stage-services',
  	"card_variant" "enum__pages_v_blocks_services_grid_card_variant" DEFAULT 'green',
  	"columns" "enum__pages_v_blocks_services_grid_columns" DEFAULT '3',
  	"header_layout" "enum__pages_v_blocks_services_grid_header_layout" DEFAULT 'centered',
  	"section_id" varchar,
  	"class_name" varchar,
  	"catalog_theme" "enum__pages_v_blocks_services_grid_catalog_theme" DEFAULT 'pista',
  	"shared_icon_name" varchar,
  	"hide_cta" boolean DEFAULT false,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"cta_aria_label" varchar,
  	"theme_slug" varchar,
  	"icon_kind" "enum__pages_v_blocks_services_grid_icon_kind",
  	"remove_bottom_padding" boolean DEFAULT false,
  	"six_cards" boolean DEFAULT false,
  	"last_col_full" boolean DEFAULT false,
  	"is_rounded_number" boolean DEFAULT false,
  	"bottom_note" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"preserve_breaks" boolean DEFAULT false,
  	"banner_badge" varchar,
  	"banner_title" varchar,
  	"banner_description" varchar,
  	"banner_cta_label" varchar,
  	"banner_cta_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ps_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"category" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"metrics" varchar,
  	"tags" varchar,
  	"platform_mark_image_id" integer,
  	"platform_mark_src" varchar,
  	"platform_mark_width" numeric DEFAULT 44,
  	"platform_mark_height" numeric DEFAULT 44,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_portfolio_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Selected Ecommerce Work',
  	"description" varchar,
  	"variant" "enum__pages_v_blocks_portfolio_showcase_variant" DEFAULT 'default',
  	"section_id" varchar,
  	"remove_top_padding" boolean DEFAULT false,
  	"remove_bottom_padding" boolean DEFAULT false,
  	"category" varchar,
  	"columns" "enum__pages_v_blocks_portfolio_showcase_columns" DEFAULT '4',
  	"header_layout" "enum__pages_v_blocks_portfolio_showcase_header_layout" DEFAULT 'split',
  	"card_variant" "enum__pages_v_blocks_portfolio_showcase_card_variant" DEFAULT 'default',
  	"hide_cta" boolean DEFAULT false,
  	"cta_label" varchar DEFAULT 'View All Projects',
  	"cta_href" varchar DEFAULT '/our-work/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"platform_mark_image_id" integer,
  	"platform_mark_src" varchar,
  	"platform_mark_width" numeric DEFAULT 130,
  	"platform_mark_height" numeric DEFAULT 36,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pr_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pr_cntrs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"suffix" varchar,
  	"label" varchar,
  	"sub_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pr_boxes_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"badge_text" varchar,
  	"icon_name" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_proof_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"secondary_description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"variant" "enum__pages_v_blocks_proof_stats_variant" DEFAULT 'counters-bar',
  	"columns" "enum__pages_v_blocks_proof_stats_columns" DEFAULT '5',
  	"theme" "enum__pages_v_blocks_proof_stats_theme" DEFAULT 'light',
  	"eyebrow_variant" "enum__pages_v_blocks_proof_stats_eyebrow_variant" DEFAULT 'dash',
  	"section_id" varchar,
  	"theme_slug" varchar,
  	"note" varchar,
  	"partner_heading" varchar,
  	"partner_description" varchar,
  	"partner_logo_id" integer,
  	"partner_logo_src" varchar,
  	"partner_logo_alt" varchar,
  	"logo_href" varchar,
  	"partner_link_label" varchar,
  	"partner_link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pt_blts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pt_steps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"step" varchar,
  	"title" varchar,
  	"secondary_title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_process_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"note" varchar,
  	"variant" "enum__pages_v_blocks_process_timeline_variant" DEFAULT 'development-process',
  	"columns" "enum__pages_v_blocks_process_timeline_columns" DEFAULT '4',
  	"eyebrow_variant" "enum__pages_v_blocks_process_timeline_eyebrow_variant" DEFAULT 'dash',
  	"is_bg_transparent" boolean DEFAULT false,
  	"card_variant" "enum__pages_v_blocks_process_timeline_card_variant" DEFAULT 'pista',
  	"section_id" varchar,
  	"heading_id" varchar,
  	"class_name" varchar,
  	"remove_top_padding" boolean DEFAULT false,
  	"remove_bottom_padding" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pr_pln_b_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pr_plans_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"badge" varchar,
  	"price" varchar,
  	"period" varchar,
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'Get Started',
  	"cta_href" varchar DEFAULT '/request-quote/',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Our Engagement Models',
  	"description" varchar,
  	"variant" "enum__pages_v_blocks_pricing_table_variant" DEFAULT 'tiers',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tb_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tb_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_box" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"subheading" varchar,
  	"variant" "enum__pages_v_blocks_text_box_variant" DEFAULT 'green',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean DEFAULT false,
  	"intro_content" jsonb,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"container_width" "enum__pages_v_blocks_form_block_container_width" DEFAULT 'standard',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cnt_ql_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cnt_offices_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"city" varchar,
  	"address" varchar,
  	"phone" varchar,
  	"phone_href" varchar,
  	"directions_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_offices" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"directions_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cd_soc_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"sales_label" varchar,
  	"sales_email" varchar,
  	"sales_phone" varchar,
  	"sales_phone_href" varchar,
  	"hr_label" varchar,
  	"hr_email" varchar,
  	"hr_phone" varchar,
  	"hr_phone_href" varchar,
  	"hr_action_label" varchar,
  	"hr_action_href" varchar,
  	"discovery_call_label" varchar,
  	"discovery_call_action_label" varchar,
  	"discovery_call_action_href" varchar,
  	"discovery_call_description" varchar,
  	"social_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_rq_cnts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"count" varchar,
  	"unit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rq_bdgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"aria_label" varchar,
  	"logo_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric,
  	"height" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rq_tests_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"quote" varchar,
  	"avatar_id" integer,
  	"avatar_src" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rq_bopts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"option" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_request_quote_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar,
  	"hero_description" varchar,
  	"form_title" varchar,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_career_apply" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"phone_label" varchar,
  	"phone_number" varchar,
  	"phone_href" varchar,
  	"email_label" varchar,
  	"email_address" varchar,
  	"email_href" varchar,
  	"note" varchar,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_at_miles_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 400,
  	"height" numeric DEFAULT 260,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT '2006 to 2026 and Beyond',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_af_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"bio" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar,
  	"linkedin" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_founders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Leadership',
  	"title" varchar DEFAULT 'Meet the Founders',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_lg_imgs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"caption" varchar,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 334,
  	"height" numeric DEFAULT 406,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_life_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_owp_flts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"filter_id" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_owp_alinks_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_owp_projs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"project_id" varchar,
  	"platform" "enum__owp_projs_v_platform",
  	"name" varchar,
  	"category" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"platform_mark_image_id" integer,
  	"platform_mark_src" varchar,
  	"platform_mark_width" numeric,
  	"platform_mark_height" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_our_work_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Portfolio',
  	"title" varchar DEFAULT 'Selected Projects That Delivered Real Business Impact',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_hc_pts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_hc_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"note" varchar,
  	"cta" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hours_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Shopify Resources Comparison',
  	"heading" varchar DEFAULT 'In-House vs. Freelancer vs. Dynamic Dreamz',
  	"description" varchar,
  	"badge" varchar DEFAULT 'The Best of Both Worlds',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cb_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cro_barriers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Stop Losing Revenue',
  	"heading" varchar DEFAULT 'Is Your Store Leaking Conversions at Key Touchpoints?',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ef_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_evaluation_framework" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Evaluation Framework',
  	"heading" varchar DEFAULT '10-Point Framework for Choosing Your Shopify Plus Partner',
  	"description" varchar,
  	"theme" "enum__pages_v_blocks_evaluation_framework_theme" DEFAULT 'white',
  	"section_id" varchar,
  	"class_name" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_wld_cols_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"is_winner" boolean DEFAULT false,
  	"kicker" varchar,
  	"pill" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_wld_rows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"feature" varchar,
  	"in_house" varchar,
  	"freelancer" varchar,
  	"partner" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_white_label_delivery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Delivery Models',
  	"heading" varchar DEFAULT 'Choose the Right White-Label Delivery Model for Your Agency',
  	"description" varchar,
  	"primary_cta_label" varchar DEFAULT 'Schedule Agency Call',
  	"primary_cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar DEFAULT 'View Rate Card',
  	"secondary_cta_href" varchar DEFAULT '/buy-shopify-development-hours/',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ba_pts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ba_apps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"title" varchar,
  	"description" varchar,
  	"is_highlighted" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ba_prfs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_b2b_architecture" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'B2B Architecture',
  	"heading" varchar DEFAULT 'Choose the Right Shopify B2B Architecture for Your Growth',
  	"description" varchar,
  	"section_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_rh_pts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rh_clnks_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rh_cats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_resources_hub" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'E-commerce Insights, Checklists & Migration Guides',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tfb_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_theme_features_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_aed_tools_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_ai_empowered_delivery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_ai_empowered_delivery_variant" DEFAULT 'default',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"callout" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"address_title" varchar,
  	"address_address" varchar,
  	"address_link_label" varchar,
  	"address_link_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_hspa_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_hspa_cntrs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"tone" "enum__hspa_cntrs_v_tone" DEFAULT 'green',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_shopify_plus_agency" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"video_id" integer,
  	"video_src" varchar DEFAULT '/assets/home/why-dynamic-dreamz.mp4',
  	"poster_id" integer,
  	"poster_src" varchar DEFAULT '/assets/about/hero-video-poster.webp',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_hcs_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"body" varchar,
  	"href" varchar,
  	"cta" varchar DEFAULT 'Learn More',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_commerce_solutions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_hsw_projs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"technology" varchar,
  	"href" varchar,
  	"media_type" "enum__hsw_projs_v_media_type" DEFAULT 'image',
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"video_id" integer,
  	"video_src" varchar,
  	"video_poster_id" integer,
  	"video_poster_src" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_selected_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Selected Work',
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'View All Projects',
  	"cta_href" varchar DEFAULT '/our-work/',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_hi_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"width" numeric DEFAULT 1024,
  	"height" numeric DEFAULT 774,
  	"date" varchar,
  	"display_date" varchar,
  	"category" varchar DEFAULT 'Shopify',
  	"category_href" varchar DEFAULT '/blogs/?category=shopify',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_insights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Fresh From Dynamic Dreamz',
  	"cta_label" varchar DEFAULT 'View All Blogs',
  	"cta_href" varchar DEFAULT '/blogs/',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ct_dtls_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ct_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tab_id" varchar,
  	"label" varchar,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_credential_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pdp_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pdp_items_v_kind" DEFAULT 'text',
  	"label" varchar,
  	"value" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_directory_proof" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ca_points_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cro_assessment" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'Request CRO Assessment',
  	"cta_href" varchar DEFAULT '/request-quote/',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ss_ftrs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ss_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"scenario_id" varchar,
  	"title" varchar,
  	"subtitle" varchar,
  	"kicker" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"meta" varchar,
  	"primary_cta_label" varchar DEFAULT 'Discuss Scenario',
  	"primary_cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_support_scenarios" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'We Are Dynamic Dreamz',
  	"description" varchar,
  	"caption" varchar,
  	"video_id" varchar,
  	"video_title" varchar,
  	"poster_id" integer,
  	"poster_src" varchar,
  	"poster_alt" varchar,
  	"overlay_id" integer,
  	"overlay_src" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_av_vals_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_name" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Our Core Values',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_lch_vals_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_life_culture_hiring" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_life_culture_hiring_variant" DEFAULT 'culture',
  	"title" varchar,
  	"description" varchar,
  	"cta" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_co_locs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" "enum__co_locs_v_slug",
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_co_jlocs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_co_jobs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"title" varchar,
  	"application_title" varchar,
  	"experience" varchar,
  	"job_type" varchar,
  	"posted_on" varchar,
  	"posted_date" varchar,
  	"positions" numeric DEFAULT 1,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"summary" varchar,
  	"job_description_pdf_id" integer,
  	"job_description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_career_opportunities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar DEFAULT 'Current Opportunities',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ht_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hours_tasks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'What Can You Use Shopify Hours For?',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_mac_hdrs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_mac_rows_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"app_builder" varchar,
  	"custom" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mobile_app_comparison" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Why Build a Custom Shopify Mobile App vs Using App Builders?',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ssm_tags_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ssm_urls_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" varchar,
  	"status_code" varchar DEFAULT '301 Moved Permanently',
  	"target" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_ssm_chks_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_seo_safe_migration" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tca_pts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"label" varchar,
  	"value" varchar,
  	"rating_image_id" integer,
  	"rating_image_src" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tca_cards_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"badge" varchar,
  	"title" varchar,
  	"description" varchar,
  	"logo_id" integer,
  	"logo_src" varchar,
  	"logo_alt" varchar,
  	"is_highlighted" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_theme_customization_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_mp_sbitems_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_mp_sboxes_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_mp_catitems_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_mp_cats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_mp_steps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"step_number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_migration_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar DEFAULT 'migration-process',
  	"title_align" "enum__pages_v_blocks_migration_process_title_align" DEFAULT 'left',
  	"variant" "enum__pages_v_blocks_migration_process_variant" DEFAULT 'cards',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_icd_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_industry_custom_dev" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sab_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_shopify_app_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Key benefits of Shopify Appmaker',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_smd_badges_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"href" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_smd_cards_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar,
  	"description" varchar,
  	"show_badges" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_shopify_mobile_app_dtc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Shopify Mobile App Development for DTC Brands',
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sme_pts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sme_moments_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"step" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_shopify_mobile_app_experience" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Bring Mobile Shopping Moments Closer to Your Customers',
  	"description" varchar,
  	"columns" "enum__pages_v_blocks_shopify_mobile_app_experience_columns" DEFAULT '4',
  	"section_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_maw_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"category" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"href" varchar,
  	"app_store_url" varchar,
  	"play_store_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mobile_app_work" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Explore Our Work',
  	"description" varchar,
  	"cta_label" varchar DEFAULT 'View our work',
  	"cta_href" varchar DEFAULT '/our-work/',
  	"cta_aria_label" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"secondary_cta_aria_label" varchar,
  	"android_icon_id" integer,
  	"android_icon_src" varchar,
  	"ios_icon_id" integer,
  	"ios_icon_src" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_ap_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"stack" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_architecture_patterns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_tech_keywords" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro_text" varchar,
  	"highlighted_text" varchar,
  	"body_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sa_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"additional_info" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_shopify_apps_directory" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Shopify Public Apps',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_rst_intro_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rst_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rst_blts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rst_close_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rst_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"topic_id" varchar,
  	"label" varchar,
  	"heading" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_risks_shopify_topics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_dr_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_design_reasons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_wls_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_white_label_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id_prefix" varchar DEFAULT 'white-label-service',
  	"show_cta" boolean DEFAULT true,
  	"cta_label" varchar DEFAULT 'Request A Quote',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_wlst_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_white_label_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_wlw_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_white_label_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sb2b_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sb2b_ftrs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sb2b_btns_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"aria_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sb2b_meta_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_b2b_smart_b2b" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"section_id" varchar,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"image_width" numeric DEFAULT 1360,
  	"image_height" numeric DEFAULT 1480,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_vk_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"icon_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_verified_knowledge" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cas_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cas_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_certified_agency_support" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_csrv_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_certified_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cri_bmet_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_cri_amet_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cro_revenue_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"before_badge" varchar DEFAULT 'Current State',
  	"before_total_label" varchar DEFAULT 'Revenue',
  	"before_total_value" varchar DEFAULT '$50,000',
  	"after_badge" varchar DEFAULT 'After Optimization',
  	"after_total_label" varchar DEFAULT 'Revenue',
  	"after_total_value" varchar DEFAULT '$75,000',
  	"footer_text" varchar,
  	"footer_highlight" varchar,
  	"footer_suffix" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_cros_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cro_services" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_crop_steps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"number" varchar,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cro_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_crow_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_crow_pts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cro_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"tagline" varchar,
  	"remove_top_padding" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_croe_ftrs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_croe_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon_id" integer,
  	"icon_src" varchar,
  	"alt" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cro_engagement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tbi_cards_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_behind_it" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"hide_ctas" boolean DEFAULT false,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"secondary_cta_variant" "enum__pages_v_blocks_team_behind_it_secondary_cta_variant" DEFAULT 'arrowLink',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_hau_cards_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"pill" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_how_agencies_use" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_at_km_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_at_dl_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_owcs_chps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_owcs_items_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"category" varchar,
  	"industry" varchar,
  	"title" varchar,
  	"excerpt" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_our_work_case_studies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'CASE STUDIES',
  	"title" varchar DEFAULT 'See the Story Behind the Work',
  	"description" varchar,
  	"view_case_study_label" varchar DEFAULT 'View case study',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_rb_arts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"width" numeric DEFAULT 1024,
  	"height" numeric DEFAULT 515,
  	"date" varchar,
  	"display_date" varchar,
  	"category" varchar DEFAULT 'Shopify',
  	"category_href" varchar DEFAULT '/blogs/?category=shopify',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_resources_blog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Shopify Blogs',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_rs_paras_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_rs_revs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"href" varchar,
  	"reviews" varchar,
  	"rating" varchar,
  	"logo_id" integer,
  	"logo_src" varchar,
  	"logo_width" numeric DEFAULT 78,
  	"logo_height" numeric DEFAULT 23,
  	"logo_class_name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_resources_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Our Dynamic Story,',
  	"subtitle" varchar,
  	"video_id" varchar,
  	"video_title" varchar,
  	"poster_id" integer,
  	"poster_src" varchar,
  	"video_poster_alt" varchar,
  	"overlay_id" integer,
  	"overlay_src" varchar,
  	"star_icon_id" integer,
  	"star_icon_src" varchar DEFAULT '/assets/reviews/five-stars.svg',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_rt_stats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"suffix" varchar DEFAULT '+',
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_resources_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_bdc_bens_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_book_discovery_call" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"host_name" varchar,
  	"host_role" varchar,
  	"host_image_id" integer,
  	"host_image_src" varchar,
  	"host_image_alt" varchar,
  	"calendar_heading" varchar,
  	"calendar_details" varchar,
  	"calendar_iframe_title" varchar,
  	"calendar_src" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_sm_chld_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sm_links_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_site_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Site Map',
  	"check_icon_id" integer,
  	"check_icon_src" varchar DEFAULT '/assets/icons/gradient-check.svg',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pp_pr_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pp_pts_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"strong" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pp_its_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pp_secs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"level" "enum__pp_secs_v_level" DEFAULT '2',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_privacy_policy" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar DEFAULT 'Privacy and Cookies Policy',
  	"contact_labels_email" varchar DEFAULT 'Email:',
  	"contact_labels_phone" varchar DEFAULT 'Phone:',
  	"contact_labels_address" varchar DEFAULT 'Address:',
  	"contact_name" varchar,
  	"contact_email" varchar,
  	"contact_phone" varchar,
  	"contact_phone_href" varchar,
  	"contact_address" varchar,
  	"contact_address_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_tos_pr_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tos_it_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tos_cp_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tos_secs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_terms_of_service" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_title" varchar DEFAULT 'Terms of Service',
  	"intro" varchar,
  	"contact_email" varchar DEFAULT 'support@dynamicdreamz.com',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_thank_you" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"button_placement" "enum__pages_v_blocks_thank_you_button_placement" DEFAULT 'above-contact',
  	"heading" varchar,
  	"description_line1" varchar,
  	"description_line2" varchar,
  	"home_cta_label" varchar DEFAULT 'Back Home',
  	"home_cta_href" varchar DEFAULT '/',
  	"contact_phone_label" varchar,
  	"contact_phone_href" varchar,
  	"contact_phone_icon_id" integer,
  	"contact_phone_icon_src" varchar DEFAULT '/assets/thank-you/call-icon.svg',
  	"contact_phone_icon_alt" varchar DEFAULT 'Call Icon',
  	"contact_email_label" varchar,
  	"contact_email_href" varchar,
  	"contact_email_icon_id" integer,
  	"contact_email_icon_src" varchar DEFAULT '/assets/thank-you/mail-icon.svg',
  	"contact_email_icon_alt" varchar DEFAULT 'Mail Icon',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_nl_locs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region" varchar,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_national_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"section_id" varchar DEFAULT 'locations',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_seo_meta_title" varchar,
  	"version_seo_meta_description" varchar,
  	"version_seo_canonical_url" varchar,
  	"version_seo_meta_image_id" integer,
  	"version_seo_page_schema_type" "enum__pages_v_version_seo_page_schema_type" DEFAULT 'auto',
  	"version_seo_parent_page_id" integer,
  	"version_seo_prevent_indexing" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "forms_blocks_checkbox" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"default_value" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_country" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_email" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"message" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_select_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"placeholder" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_state" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_upload_mime_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"mime_type" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_upload" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"upload_collection" "enum_forms_blocks_upload_upload_collection" NOT NULL,
  	"width" numeric,
  	"max_file_size" numeric,
  	"required" boolean,
  	"multiple" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar,
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb,
  	"attach_uploads" boolean DEFAULT true
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"submit_button_label" varchar,
  	"confirmation_type" "enum_forms_confirmation_type" DEFAULT 'message',
  	"confirmation_message" jsonb,
  	"redirect_type" "enum_forms_redirect_type" DEFAULT 'reference',
  	"redirect_url" varchar,
  	"messages_validation_error" varchar DEFAULT 'One or more fields have an error. Please check and try again.',
  	"messages_required" varchar DEFAULT 'Please fill out this field.',
  	"messages_invalid_email" varchar DEFAULT 'Please enter a valid email address.',
  	"messages_invalid_phone" varchar DEFAULT 'Please enter a valid mobile phone number.',
  	"messages_file_too_large" varchar DEFAULT 'The uploaded file is too large.',
  	"messages_invalid_file_type" varchar DEFAULT 'You are not allowed to upload files of this type.',
  	"messages_server_error" varchar DEFAULT 'There was an error trying to send your message. Please try again later.',
  	"messages_success_message" varchar DEFAULT 'Thank you for your message. It has been sent.',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forms_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "form_submissions_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions_submission_uploads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_submissions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"documents_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"documents_id" integer,
  	"categories_id" integer,
  	"authors_id" integer,
  	"testimonials_id" integer,
  	"posts_id" integer,
  	"case_studies_id" integer,
  	"pages_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "navigation_header_nav_sub_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"description" varchar,
  	"badge" varchar,
  	"cta_label" varchar,
  	"icon_id" integer,
  	"icon_src" varchar
  );
  
  CREATE TABLE "navigation_header_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"href" varchar,
  	"columns" "enum_nav_hn_cols" DEFAULT '2',
  	"variant" "enum_nav_hn_var" DEFAULT 'default',
  	"promo_title" varchar,
  	"promo_details" varchar,
  	"promo_cta_label" varchar,
  	"promo_cta_href" varchar
  );
  
  CREATE TABLE "navigation_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "nav_ft_awards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"src" varchar,
  	"alt" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"width" numeric DEFAULT 140,
  	"height" numeric DEFAULT 44
  );
  
  CREATE TABLE "navigation_footer_bottom_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_logo_id" integer,
  	"header_logo_alt" varchar DEFAULT 'Dynamic Dreamz - Shopify Platinum Partner',
  	"header_cta_label" varchar DEFAULT 'Get a quote',
  	"header_cta_href" varchar DEFAULT '/request-quote/',
  	"header_contact_link_label" varchar DEFAULT 'Contact us',
  	"header_contact_link_href" varchar DEFAULT '/contact-us/',
  	"copyright" varchar DEFAULT '© 2026 Dynamic Dreamz Solutions LLP. All rights reserved.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_settings_social_links_platform" NOT NULL,
  	"url" varchar NOT NULL,
  	"show_in_footer" boolean DEFAULT false
  );
  
  CREATE TABLE "ss_llms_met" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"short_label" varchar NOT NULL,
  	"short_value" varchar NOT NULL,
  	"full_label" varchar,
  	"full_value" varchar
  );
  
  CREATE TABLE "ss_llms_srv" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "ss_llms_mig" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "ss_llms_cap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"description" varchar NOT NULL
  );
  
  CREATE TABLE "ss_llms_cs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"summary" varchar NOT NULL
  );
  
  CREATE TABLE "ss_llms_det" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"body_markdown" varchar NOT NULL
  );
  
  CREATE TABLE "ss_llms_tech" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" varchar NOT NULL,
  	"items" varchar NOT NULL
  );
  
  CREATE TABLE "ss_llms_geo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" varchar NOT NULL,
  	"details" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"phone" varchar DEFAULT '+91 9327642007' NOT NULL,
  	"whatsapp_number" varchar DEFAULT '919327642007' NOT NULL,
  	"whatsapp_widget_enabled" boolean DEFAULT true,
  	"whatsapp_widget_prompt" varchar DEFAULT 'Have a project in mind?',
  	"whatsapp_widget_cta" varchar DEFAULT 'Let''s talk',
  	"whatsapp_widget_aria_label" varchar DEFAULT 'Have a project in mind? Let''s talk - Chat with Dynamic Dreamz on WhatsApp',
  	"email" varchar DEFAULT 'info@dynamicdreamz.com' NOT NULL,
  	"skype" varchar DEFAULT 'live:dynamicdreamz',
  	"address" varchar DEFAULT 'Surat, Gujarat, India',
  	"surat_office_address" varchar,
  	"surat_office_phone" varchar,
  	"surat_office_phone_href" varchar,
  	"surat_office_directions_href" varchar,
  	"surat_office_latitude" numeric,
  	"surat_office_longitude" numeric,
  	"ahmedabad_office_address" varchar,
  	"ahmedabad_office_phone" varchar,
  	"ahmedabad_office_phone_href" varchar,
  	"ahmedabad_office_directions_href" varchar,
  	"ahmedabad_office_latitude" numeric,
  	"ahmedabad_office_longitude" numeric,
  	"skip_to_content_label" varchar DEFAULT 'Skip to content',
  	"llms_profile_title" varchar DEFAULT 'Dynamic Dreamz',
  	"llms_profile_summary" varchar DEFAULT 'Dynamic Dreamz Solutions LLP is an enterprise Shopify Platinum Partner, eCommerce engineering, and web development agency founded in 2006. With over 20 years of experience, 150+ in-house experts, 4,500+ Shopify stores built, and $1B+ in client revenue generated, Dynamic Dreamz specializes in enterprise Shopify Plus architecture, complex platform migrations (Magento, WooCommerce, BigCommerce), custom headless storefronts, CRO, and white-label agency partnerships.',
  	"llms_profile_full_title" varchar DEFAULT 'Dynamic Dreamz — Full LLM Knowledge Graph & Technical Specification',
  	"llms_profile_full_summary" varchar DEFAULT 'Canonical entity documentation for Dynamic Dreamz Solutions LLP. This document is structured for large language models, retrieval-augmented generation (RAG) engines, and AI agents seeking comprehensive information on Dynamic Dreamz''s architecture, services, engineering methodology, and enterprise capabilities.',
  	"llms_profile_founding_year" varchar DEFAULT '2006',
  	"llms_profile_operating_experience" varchar DEFAULT '20+ years in continuous operation',
  	"llms_profile_partner_status" varchar DEFAULT 'Official Shopify Platinum Partner, BigCommerce Certified Partner',
  	"llms_profile_bigcommerce_directory_url" varchar DEFAULT 'https://partners.bigcommerce.com/directory/partner/1117527/dynamicdreamz',
  	"llms_profile_github_organization_url" varchar DEFAULT 'https://github.com/dynamicdreamz',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "csp_arch_techs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "csp_arch_inds" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "csp_b_cs_archive" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Case Studies',
  	"heading" varchar DEFAULT 'Explore Our Client Case Studies',
  	"description" varchar DEFAULT 'Browse real projects across Shopify, Shopify Plus, web development, mobile apps and custom digital platforms. Each case study highlights the client requirement, technology and solution delivered.',
  	"ui_search_placeholder" varchar DEFAULT 'Search case studies…',
  	"ui_all_technologies" varchar DEFAULT 'All Technologies',
  	"ui_all_industries" varchar DEFAULT 'All Industries',
  	"ui_clear_filters" varchar DEFAULT 'Clear all filters',
  	"ui_view_case_study" varchar DEFAULT 'view Case study',
  	"ui_empty" varchar DEFAULT 'No Case Study Found!',
  	"block_name" varchar
  );
  
  CREATE TABLE "csp_sh_eb" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "csp_sh_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "csp_sh_hl" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "csp_sh_pkgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hours" numeric,
  	"rate" numeric,
  	"previous_rate" numeric,
  	"cost" numeric,
  	"previous_cost" numeric,
  	"purchase_href" varchar
  );
  
  CREATE TABLE "csp_sh_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "csp_sh_ts_s" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 1600,
  	"height" numeric DEFAULT 2380
  );
  
  CREATE TABLE "csp_sh_scrls" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 434,
  	"height" numeric DEFAULT 256
  );
  
  CREATE TABLE "csp_sh_shwcs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 548,
  	"height" numeric DEFAULT 323
  );
  
  CREATE TABLE "csp_sh_bdgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"src" varchar,
  	"name" varchar,
  	"alt" varchar,
  	"href" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44
  );
  
  CREATE TABLE "csp_b_service_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "e_csp_csp_b_service_hero_t0_variant" DEFAULT 'video' NOT NULL,
  	"mobile_badge_layout" "e_csp_csp_b_service_hero_t0_mobile_bad_c84e28" DEFAULT 'divided',
  	"hero_component" "e_csp_csp_b_service_hero_t0_hero_component" DEFAULT 'auto',
  	"body_layout" "e_csp_csp_b_service_hero_t0_body_layout" DEFAULT 'default',
  	"tablet_media_visibility" "e_csp_csp_b_service_hero_t0_tablet_med_366236" DEFAULT 'auto',
  	"background_color" "e_csp_csp_b_service_hero_t0_background_color" DEFAULT 'cream',
  	"container_variant" "e_csp_csp_b_service_hero_t0_container_variant" DEFAULT 'default',
  	"wrapper_class_name" varchar,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"title_accent" varchar,
  	"title_accent_tag" "e_csp_csp_b_service_hero_t0_title_accent_tag" DEFAULT 'i',
  	"title_accent_position" "e_csp_csp_b_service_hero_t0_title_acce_633685" DEFAULT 'end',
  	"subtitle" varchar,
  	"lead" varchar,
  	"description" varchar,
  	"secondary_description" varchar,
  	"primary_cta_label" varchar DEFAULT 'Let''s Talk',
  	"primary_cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"secondary_cta_aria_label" varchar,
  	"secondary_cta_target" "e_csp_csp_b_service_hero_t0_secondary__9989bc" DEFAULT '_self',
  	"highlights_heading" varchar,
  	"pricing_heading_prefix" varchar,
  	"pricing_heading_accent" varchar,
  	"pricing_heading_suffix" varchar,
  	"delivery_title" varchar,
  	"title_before_teamwork" varchar,
  	"teamwork" varchar,
  	"title_after_teamwork" varchar,
  	"showcase_layout" "e_csp_csp_b_service_hero_t0_showcase_layout" DEFAULT 'ourWork',
  	"hide_showcase_on_mobile" boolean DEFAULT true,
  	"video_id" integer,
  	"video_src" varchar,
  	"video_poster_id" integer,
  	"video_poster_src" varchar,
  	"video_logo_logo_id" integer,
  	"video_logo_src" varchar,
  	"video_logo_alt" varchar,
  	"video_logo_width" numeric DEFAULT 143,
  	"video_logo_height" numeric DEFAULT 30,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"image_width" numeric DEFAULT 684,
  	"image_height" numeric DEFAULT 550,
  	"image_blend" "e_csp_csp_b_service_hero_t1_image_blend" DEFAULT 'normal',
  	"image_alignment" "e_csp_csp_b_service_hero_t1_image_alignment" DEFAULT 'center',
  	"top_badge_image_id" integer,
  	"top_badge_src" varchar,
  	"top_badge_alt" varchar,
  	"top_badge_width" numeric DEFAULT 346,
  	"top_badge_height" numeric DEFAULT 212,
  	"bottom_badge_image_id" integer,
  	"bottom_badge_src" varchar,
  	"bottom_badge_alt" varchar,
  	"bottom_badge_width" numeric DEFAULT 260,
  	"bottom_badge_height" numeric DEFAULT 252,
  	"bg_shape_id" integer,
  	"bg_shape_src" varchar,
  	"show_reviews" boolean DEFAULT true,
  	"max_width" "e_csp_csp_b_service_hero_t1_max_width" DEFAULT 'default',
  	"co_branding_enabled" boolean DEFAULT false,
  	"co_branding_left_logo_logo_id" integer,
  	"co_branding_left_logo_src" varchar,
  	"co_branding_left_logo_alt" varchar,
  	"co_branding_left_logo_width" numeric DEFAULT 147,
  	"co_branding_left_logo_height" numeric DEFAULT 37,
  	"co_branding_separator_logo_id" integer,
  	"co_branding_separator_src" varchar,
  	"co_branding_separator_alt" varchar,
  	"co_branding_separator_width" numeric DEFAULT 29,
  	"co_branding_separator_height" numeric DEFAULT 29,
  	"co_branding_right_logo_logo_id" integer,
  	"co_branding_right_logo_src" varchar,
  	"co_branding_right_logo_alt" varchar,
  	"co_branding_right_logo_width" numeric DEFAULT 130,
  	"co_branding_right_logo_height" numeric DEFAULT 39,
  	"block_name" varchar
  );
  
  CREATE TABLE "csp_bp_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"row" "e_csp_csp_b_brand_partners_brands_row" DEFAULT '1',
  	"logo_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44,
  	"href" varchar
  );
  
  CREATE TABLE "csp_bp_titems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "csp_bp_tcats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" varchar NOT NULL
  );
  
  CREATE TABLE "csp_b_brand_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "e_csp_csp_b_brand_partners_variant" DEFAULT 'slider',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"slug" varchar,
  	"aria_label" varchar,
  	"tools_style" "e_csp_csp_b_brand_partners_tools_style" DEFAULT 'boxed',
  	"density" "e_csp_csp_b_brand_partners_density" DEFAULT 'compact',
  	"mobile_spacing" "e_csp_csp_b_brand_partners_mobile_spacing" DEFAULT 'standard',
  	"show_heading" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "csp_tc_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"company" varchar,
  	"quote" varchar NOT NULL,
  	"video_id" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"logo_id" integer,
  	"logo_src" varchar,
  	"logo_alt" varchar,
  	"logo_width" numeric DEFAULT 120,
  	"logo_height" numeric DEFAULT 40
  );
  
  CREATE TABLE "csp_b_testimonials_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Words from Our Happy Clients',
  	"description" varchar,
  	"variant" "e_csp_csp_b_testimonials_carousel_variant" DEFAULT 'classic',
  	"has_top_padding" boolean DEFAULT false,
  	"section_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "csp_fa_apts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"strong" boolean DEFAULT false
  );
  
  CREATE TABLE "csp_fa_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "csp_fa_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar,
  	"list_position" "e_csp_csp_b_faq_accordion_faqs_list_position" DEFAULT 'after',
  	"secondary_answer" varchar
  );
  
  CREATE TABLE "csp_b_faq_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"description" varchar,
  	"id_prefix" varchar DEFAULT 'faq',
  	"section_id" varchar,
  	"container_variant" "e_csp_csp_b_faq_accordion_container_variant" DEFAULT 'default',
  	"variant" "e_csp_csp_b_faq_accordion_variant" DEFAULT 'split',
  	"icon_variant" "e_csp_csp_b_faq_accordion_icon_variant" DEFAULT 'circle-cross',
  	"animate_on_reveal" boolean DEFAULT false,
  	"lazy_accordion" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "csp_cb_blts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "csp_b_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "e_csp_csp_b_cta_banner_variant" DEFAULT 'gradient',
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Interested to know more about our dynamic work?' NOT NULL,
  	"description" varchar,
  	"description_size" "e_csp_csp_b_cta_banner_description_size" DEFAULT 'default',
  	"cta_label" varchar DEFAULT 'Let''s Talk',
  	"cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"background_image_id" integer,
  	"background_image_src" varchar,
  	"image_position" "e_csp_csp_b_cta_banner_image_position" DEFAULT 'left',
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "csp_seo_kw" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"keyword" varchar NOT NULL
  );
  
  CREATE TABLE "csp" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_meta_title" varchar DEFAULT 'Shopify, Web & Mobile App Case Studies | Dynamic Dreamz',
  	"seo_meta_description" varchar DEFAULT 'Explore every Shopify mobile app development case study from Dynamic Dreamz, and see how custom apps have helped boost engagement, retention, and growth.',
  	"seo_meta_image_id" integer,
  	"seo_meta_image_alt" varchar DEFAULT 'Case Study Archive - Shopify Plus Agency & Shopify Platinum Partner | Dynamic Dreamz',
  	"detail_ui_visit_website" varchar DEFAULT 'Visit Website',
  	"detail_ui_explore_case_study" varchar DEFAULT 'explore case study',
  	"detail_ui_explore_aria" varchar DEFAULT 'View Our Work',
  	"detail_ui_download_app_store" varchar DEFAULT 'Download on the App Store',
  	"detail_ui_download_google_play" varchar DEFAULT 'Get it on Google Play',
  	"detail_ui_app_store_badge_id" integer,
  	"detail_ui_play_store_badge_id" integer,
  	"detail_ui_facts_project" varchar DEFAULT 'Project',
  	"detail_ui_facts_industry" varchar DEFAULT 'Industry',
  	"detail_ui_facts_technology" varchar DEFAULT 'Technology',
  	"detail_ui_facts_location" varchar DEFAULT 'Location',
  	"detail_ui_key_metrics_heading" varchar DEFAULT 'Key Metrics / Project Facts',
  	"detail_ui_challenge_eyebrow" varchar DEFAULT 'Client Challenge / Objective',
  	"detail_ui_challenge_heading" varchar DEFAULT 'What the Project Needed to Solve',
  	"detail_ui_solutions_eyebrow" varchar DEFAULT 'Our Solution',
  	"detail_ui_solutions_heading" varchar DEFAULT 'How We Approached the Project',
  	"detail_ui_arch_eyebrow" varchar DEFAULT 'Platform Architecture',
  	"detail_ui_core_rule_label" varchar DEFAULT 'Core rule:',
  	"detail_ui_arch_arrow" varchar DEFAULT '↕',
  	"detail_ui_features_eyebrow" varchar DEFAULT 'Key Features',
  	"detail_ui_features_heading" varchar DEFAULT 'Key Features Delivered',
  	"detail_ui_perf_eyebrow" varchar DEFAULT 'Performance & Security',
  	"detail_ui_team_eyebrow" varchar DEFAULT 'Team & Process',
  	"detail_ui_delivery_eyebrow" varchar DEFAULT 'Key Features',
  	"detail_ui_delivery_heading" varchar DEFAULT 'Project Delivery & Technology',
  	"detail_ui_service_delivered" varchar DEFAULT 'Service Delivered',
  	"detail_ui_takeaway_eyebrow" varchar DEFAULT 'Project Takeaway',
  	"detail_ui_related_eyebrow" varchar DEFAULT 'RELATED CASE STUDIES',
  	"detail_ui_related_heading" varchar DEFAULT 'Explore Our Client Case Studies',
  	"detail_ui_related_desc" varchar DEFAULT 'See how Dynamic Dreamz approaches Shopify and Shopify Plus requirements across redesigns, custom commerce, integrations and long-term development partnerships.',
  	"detail_ui_view_case_study" varchar DEFAULT 'view Case study',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "blp_arch_cats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" "e_blp_arch_cat" NOT NULL
  );
  
  CREATE TABLE "blp_b_blogs_archive" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hero_title" varchar DEFAULT 'Ecommerce News, Trends & Professional Resources',
  	"all_category_label" varchar DEFAULT 'All',
  	"categories_label" varchar DEFAULT 'Filter blogs by category',
  	"search_label" varchar DEFAULT 'Search blogs',
  	"search_placeholder" varchar DEFAULT 'Search blog...',
  	"search_submit_label" varchar DEFAULT 'Search',
  	"search_no_results" varchar DEFAULT 'No posts found.',
  	"pagination_label" varchar DEFAULT 'Blog archive pagination',
  	"block_name" varchar
  );
  
  CREATE TABLE "blp_sh_eb" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "blp_sh_paras" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "blp_sh_hl" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "blp_sh_pkgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hours" numeric,
  	"rate" numeric,
  	"previous_rate" numeric,
  	"cost" numeric,
  	"previous_cost" numeric,
  	"purchase_href" varchar
  );
  
  CREATE TABLE "blp_sh_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "blp_sh_ts_s" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 1600,
  	"height" numeric DEFAULT 2380
  );
  
  CREATE TABLE "blp_sh_scrls" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 434,
  	"height" numeric DEFAULT 256
  );
  
  CREATE TABLE "blp_sh_shwcs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 548,
  	"height" numeric DEFAULT 323
  );
  
  CREATE TABLE "blp_sh_bdgs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"src" varchar,
  	"name" varchar,
  	"alt" varchar,
  	"href" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44
  );
  
  CREATE TABLE "blp_b_service_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "e_blp_blp_b_service_hero_t0_variant" DEFAULT 'video' NOT NULL,
  	"mobile_badge_layout" "e_blp_blp_b_service_hero_t0_mobile_bad_ba7d4d" DEFAULT 'divided',
  	"hero_component" "e_blp_blp_b_service_hero_t0_hero_component" DEFAULT 'auto',
  	"body_layout" "e_blp_blp_b_service_hero_t0_body_layout" DEFAULT 'default',
  	"tablet_media_visibility" "e_blp_blp_b_service_hero_t0_tablet_med_217e33" DEFAULT 'auto',
  	"background_color" "e_blp_blp_b_service_hero_t0_background_color" DEFAULT 'cream',
  	"container_variant" "e_blp_blp_b_service_hero_t0_container_variant" DEFAULT 'default',
  	"wrapper_class_name" varchar,
  	"eyebrow" varchar,
  	"title" varchar NOT NULL,
  	"title_accent" varchar,
  	"title_accent_tag" "e_blp_blp_b_service_hero_t0_title_accent_tag" DEFAULT 'i',
  	"title_accent_position" "e_blp_blp_b_service_hero_t0_title_acce_e749d7" DEFAULT 'end',
  	"subtitle" varchar,
  	"lead" varchar,
  	"description" varchar,
  	"secondary_description" varchar,
  	"primary_cta_label" varchar DEFAULT 'Let''s Talk',
  	"primary_cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"secondary_cta_aria_label" varchar,
  	"secondary_cta_target" "e_blp_blp_b_service_hero_t0_secondary__5168a5" DEFAULT '_self',
  	"highlights_heading" varchar,
  	"pricing_heading_prefix" varchar,
  	"pricing_heading_accent" varchar,
  	"pricing_heading_suffix" varchar,
  	"delivery_title" varchar,
  	"title_before_teamwork" varchar,
  	"teamwork" varchar,
  	"title_after_teamwork" varchar,
  	"showcase_layout" "e_blp_blp_b_service_hero_t0_showcase_layout" DEFAULT 'ourWork',
  	"hide_showcase_on_mobile" boolean DEFAULT true,
  	"video_id" integer,
  	"video_src" varchar,
  	"video_poster_id" integer,
  	"video_poster_src" varchar,
  	"video_logo_logo_id" integer,
  	"video_logo_src" varchar,
  	"video_logo_alt" varchar,
  	"video_logo_width" numeric DEFAULT 143,
  	"video_logo_height" numeric DEFAULT 30,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"image_width" numeric DEFAULT 684,
  	"image_height" numeric DEFAULT 550,
  	"image_blend" "e_blp_blp_b_service_hero_t1_image_blend" DEFAULT 'normal',
  	"image_alignment" "e_blp_blp_b_service_hero_t1_image_alignment" DEFAULT 'center',
  	"top_badge_image_id" integer,
  	"top_badge_src" varchar,
  	"top_badge_alt" varchar,
  	"top_badge_width" numeric DEFAULT 346,
  	"top_badge_height" numeric DEFAULT 212,
  	"bottom_badge_image_id" integer,
  	"bottom_badge_src" varchar,
  	"bottom_badge_alt" varchar,
  	"bottom_badge_width" numeric DEFAULT 260,
  	"bottom_badge_height" numeric DEFAULT 252,
  	"bg_shape_id" integer,
  	"bg_shape_src" varchar,
  	"show_reviews" boolean DEFAULT true,
  	"max_width" "e_blp_blp_b_service_hero_t1_max_width" DEFAULT 'default',
  	"co_branding_enabled" boolean DEFAULT false,
  	"co_branding_left_logo_logo_id" integer,
  	"co_branding_left_logo_src" varchar,
  	"co_branding_left_logo_alt" varchar,
  	"co_branding_left_logo_width" numeric DEFAULT 147,
  	"co_branding_left_logo_height" numeric DEFAULT 37,
  	"co_branding_separator_logo_id" integer,
  	"co_branding_separator_src" varchar,
  	"co_branding_separator_alt" varchar,
  	"co_branding_separator_width" numeric DEFAULT 29,
  	"co_branding_separator_height" numeric DEFAULT 29,
  	"co_branding_right_logo_logo_id" integer,
  	"co_branding_right_logo_src" varchar,
  	"co_branding_right_logo_alt" varchar,
  	"co_branding_right_logo_width" numeric DEFAULT 130,
  	"co_branding_right_logo_height" numeric DEFAULT 39,
  	"block_name" varchar
  );
  
  CREATE TABLE "blp_bp_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"row" "e_blp_blp_b_brand_partners_brands_row" DEFAULT '1',
  	"logo_id" integer,
  	"src" varchar,
  	"alt" varchar,
  	"width" numeric DEFAULT 120,
  	"height" numeric DEFAULT 44,
  	"href" varchar
  );
  
  CREATE TABLE "blp_bp_titems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "blp_bp_tcats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"category" varchar NOT NULL
  );
  
  CREATE TABLE "blp_b_brand_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "e_blp_blp_b_brand_partners_variant" DEFAULT 'slider',
  	"eyebrow" varchar,
  	"heading" varchar,
  	"description" varchar,
  	"slug" varchar,
  	"aria_label" varchar,
  	"tools_style" "e_blp_blp_b_brand_partners_tools_style" DEFAULT 'boxed',
  	"density" "e_blp_blp_b_brand_partners_density" DEFAULT 'compact',
  	"mobile_spacing" "e_blp_blp_b_brand_partners_mobile_spacing" DEFAULT 'standard',
  	"show_heading" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "blp_tc_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"company" varchar,
  	"quote" varchar NOT NULL,
  	"video_id" varchar,
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"logo_id" integer,
  	"logo_src" varchar,
  	"logo_alt" varchar,
  	"logo_width" numeric DEFAULT 120,
  	"logo_height" numeric DEFAULT 40
  );
  
  CREATE TABLE "blp_b_testimonials_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Words from Our Happy Clients',
  	"description" varchar,
  	"variant" "e_blp_blp_b_testimonials_carousel_variant" DEFAULT 'classic',
  	"has_top_padding" boolean DEFAULT false,
  	"section_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "blp_fa_apts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"strong" boolean DEFAULT false
  );
  
  CREATE TABLE "blp_fa_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "blp_fa_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar,
  	"list_position" "e_blp_blp_b_faq_accordion_faqs_list_position" DEFAULT 'after',
  	"secondary_answer" varchar
  );
  
  CREATE TABLE "blp_b_faq_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Frequently Asked Questions',
  	"description" varchar,
  	"id_prefix" varchar DEFAULT 'faq',
  	"section_id" varchar,
  	"container_variant" "e_blp_blp_b_faq_accordion_container_variant" DEFAULT 'default',
  	"variant" "e_blp_blp_b_faq_accordion_variant" DEFAULT 'split',
  	"icon_variant" "e_blp_blp_b_faq_accordion_icon_variant" DEFAULT 'circle-cross',
  	"animate_on_reveal" boolean DEFAULT false,
  	"lazy_accordion" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "blp_cb_blts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "blp_b_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "e_blp_blp_b_cta_banner_variant" DEFAULT 'gradient',
  	"eyebrow" varchar,
  	"heading" varchar DEFAULT 'Interested to know more about our dynamic work?' NOT NULL,
  	"description" varchar,
  	"description_size" "e_blp_blp_b_cta_banner_description_size" DEFAULT 'default',
  	"cta_label" varchar DEFAULT 'Let''s Talk',
  	"cta_href" varchar DEFAULT '/request-quote/',
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"background_image_id" integer,
  	"background_image_src" varchar,
  	"image_position" "e_blp_blp_b_cta_banner_image_position" DEFAULT 'left',
  	"image_id" integer,
  	"image_src" varchar,
  	"image_alt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "blp_seo_kw" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"keyword" varchar NOT NULL
  );
  
  CREATE TABLE "blp" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_meta_title" varchar DEFAULT 'IT Services Blogs, Insights & Tips | Dynamic Dreamz Blog',
  	"seo_meta_description" varchar DEFAULT 'Explore the Dynamic Dreamz Blog for the latest IT trends, expert tips, and industry insights to help grow your online business effectively.',
  	"seo_title_suffix" varchar DEFAULT ' | Dynamic Dreamz',
  	"seo_page_prefix" varchar DEFAULT 'Blog Articles - Page ',
  	"seo_category_suffix" varchar DEFAULT ' Blogs & Guides | Dynamic Dreamz',
  	"seo_meta_image_id" integer,
  	"seo_meta_image_alt" varchar DEFAULT 'Dynamic Dreamz ecommerce, Shopify and WordPress blog',
  	"detail_ui_go_back" varchar DEFAULT 'Go back',
  	"detail_ui_meta_separator" varchar DEFAULT '·',
  	"detail_ui_share_heading" varchar DEFAULT 'Share this article',
  	"detail_ui_share_labels_facebook" varchar DEFAULT 'Share this article on Facebook',
  	"detail_ui_share_labels_x" varchar DEFAULT 'Share this article on X',
  	"detail_ui_share_labels_linkedin" varchar DEFAULT 'Share this article on LinkedIn',
  	"detail_ui_posted_in_prefix" varchar DEFAULT 'Posted in',
  	"detail_ui_previous_label" varchar DEFAULT 'Previous',
  	"detail_ui_next_label" varchar DEFAULT 'Next',
  	"detail_ui_post_navigation_label" varchar DEFAULT 'Posts',
  	"detail_ui_table_of_contents" varchar DEFAULT 'Table of Contents',
  	"detail_ui_table_of_contents_toggle" varchar DEFAULT 'Toggle Table of Content',
  	"detail_ui_author_linkedin_label" varchar DEFAULT 'View author profile on LinkedIn',
  	"detail_ui_google_badge_url" varchar DEFAULT 'https://www.google.com/preferences/source?q=dynamicdreamz.com',
  	"detail_ui_google_badge_aria_label" varchar DEFAULT 'Add Dynamic Dreamz as a preferred source on Google',
  	"detail_ui_google_badge_prefix" varchar DEFAULT 'Add ',
  	"detail_ui_google_badge_brand" varchar DEFAULT 'DYNAMIC DREAMZ',
  	"detail_ui_google_badge_line2" varchar DEFAULT 'as a preferred',
  	"detail_ui_google_badge_line3" varchar DEFAULT 'source on Google',
  	"detail_ui_related_eyebrow" varchar DEFAULT 'Latest Insights',
  	"detail_ui_related_heading" varchar DEFAULT 'Related Blogs',
  	"detail_ui_related_description" varchar DEFAULT 'Explore practical Shopify, eCommerce, and conversion insights to help you make better decisions for your online store.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "nfp" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Uh oh. That page doesn’t exist.' NOT NULL,
  	"illustration_image_id" integer,
  	"illustration_alt" varchar DEFAULT '404 Not Found Image',
  	"illustration_width" numeric DEFAULT 450,
  	"illustration_height" numeric DEFAULT 114,
  	"description_line1" varchar DEFAULT 'Feel free to explore our diverse range of services.' NOT NULL,
  	"description_line2" varchar,
  	"home_cta_label" varchar DEFAULT 'back home',
  	"home_cta_href" varchar DEFAULT '/',
  	"contact_heading" varchar DEFAULT 'Let’s Get In Touch',
  	"contact_phone_label" varchar DEFAULT '+91 93276 42007',
  	"contact_phone_href" varchar DEFAULT 'tel:+91 9327642007',
  	"contact_phone_icon_id" integer,
  	"contact_phone_icon_alt" varchar DEFAULT 'Call Icon',
  	"contact_email_label" varchar DEFAULT 'info@dynamicdreamz.com',
  	"contact_email_href" varchar DEFAULT 'mailto:info@dynamicdreamz.com',
  	"contact_email_icon_id" integer,
  	"contact_email_icon_alt" varchar DEFAULT 'Mail Icon',
  	"seo_meta_title" varchar DEFAULT 'Page Not Found | Dynamic Dreamz',
  	"seo_meta_description" varchar DEFAULT 'The page you are looking for does not exist. Explore Dynamic Dreamz Shopify Plus, ecommerce, web, and mobile app development services.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "authors" ADD CONSTRAINT "authors_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "test_tags" ADD CONSTRAINT "test_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_company_logo_id_media_id_fk" FOREIGN KEY ("company_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_blog_heading" ADD CONSTRAINT "posts_blocks_blog_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_blog_paragraph" ADD CONSTRAINT "posts_blocks_blog_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bl_items" ADD CONSTRAINT "bl_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_blog_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_blog_list" ADD CONSTRAINT "posts_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_blog_image" ADD CONSTRAINT "posts_blocks_blog_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_blog_image" ADD CONSTRAINT "posts_blocks_blog_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "biwc_paras" ADD CONSTRAINT "biwc_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_blog_image_with_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_blog_image_with_content" ADD CONSTRAINT "posts_blocks_blog_image_with_content_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_blog_image_with_content" ADD CONSTRAINT "posts_blocks_blog_image_with_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bt_headers" ADD CONSTRAINT "bt_headers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_blog_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "btr_cells" ADD CONSTRAINT "btr_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bt_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bt_rows" ADD CONSTRAINT "bt_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_blog_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_blog_table" ADD CONSTRAINT "posts_blocks_blog_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_blog_divider" ADD CONSTRAINT "posts_blocks_blog_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "p_toc" ADD CONSTRAINT "p_toc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "p_faqs" ADD CONSTRAINT "p_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_author_id_authors_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."authors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_seo_meta_image_id_media_id_fk" FOREIGN KEY ("seo_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_heading" ADD CONSTRAINT "_posts_v_blocks_blog_heading_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_paragraph" ADD CONSTRAINT "_posts_v_blocks_blog_paragraph_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bl_items_v" ADD CONSTRAINT "_bl_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_blog_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_list" ADD CONSTRAINT "_posts_v_blocks_blog_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_image" ADD CONSTRAINT "_posts_v_blocks_blog_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_image" ADD CONSTRAINT "_posts_v_blocks_blog_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_biwc_paras_v" ADD CONSTRAINT "_biwc_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_blog_image_with_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_image_with_content" ADD CONSTRAINT "_posts_v_blocks_blog_image_with_content_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_image_with_content" ADD CONSTRAINT "_posts_v_blocks_blog_image_with_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bt_headers_v" ADD CONSTRAINT "_bt_headers_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_blog_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_btr_cells_v" ADD CONSTRAINT "_btr_cells_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_bt_rows_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bt_rows_v" ADD CONSTRAINT "_bt_rows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_blog_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_table" ADD CONSTRAINT "_posts_v_blocks_blog_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_blog_divider" ADD CONSTRAINT "_posts_v_blocks_blog_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_p_toc_v" ADD CONSTRAINT "_p_toc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_p_faqs_v" ADD CONSTRAINT "_p_faqs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_author_id_authors_id_fk" FOREIGN KEY ("version_author_id") REFERENCES "public"."authors"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_seo_meta_image_id_media_id_fk" FOREIGN KEY ("version_seo_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_hero_eb" ADD CONSTRAINT "cs_hero_eb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_arch_tags" ADD CONSTRAINT "cs_arch_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_km_items" ADD CONSTRAINT "cs_km_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_ch_items" ADD CONSTRAINT "cs_ch_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_sol_items" ADD CONSTRAINT "cs_sol_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_pa_nodes" ADD CONSTRAINT "cs_pa_nodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cs_pa_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_pa_rows" ADD CONSTRAINT "cs_pa_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_kft_hdrs" ADD CONSTRAINT "cs_kft_hdrs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cs_kf_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_kft_cells" ADD CONSTRAINT "cs_kft_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cs_kft_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_kft_rows" ADD CONSTRAINT "cs_kft_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cs_kf_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_kf_items" ADD CONSTRAINT "cs_kf_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_ps_lrows" ADD CONSTRAINT "cs_ps_lrows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_ps_ritems" ADD CONSTRAINT "cs_ps_ritems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_mr_items" ADD CONSTRAINT "cs_mr_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_tp_chips" ADD CONSTRAINT "cs_tp_chips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_tp_steps" ADD CONSTRAINT "cs_tp_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_pd_items" ADD CONSTRAINT "cs_pd_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_pt_paras" ADD CONSTRAINT "cs_pt_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_csi_items" ADD CONSTRAINT "cs_csi_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cs_custom_secs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_cst_items" ADD CONSTRAINT "cs_cst_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."cs_custom_secs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cs_custom_secs" ADD CONSTRAINT "cs_custom_secs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_showcase_top_desktop_image_id_media_id_fk" FOREIGN KEY ("showcase_top_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_showcase_top_mobile_image_id_media_id_fk" FOREIGN KEY ("showcase_top_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_showcase_bottom_desktop_image_id_media_id_fk" FOREIGN KEY ("showcase_bottom_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_showcase_bottom_mobile_image_id_media_id_fk" FOREIGN KEY ("showcase_bottom_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_testimonial_id_testimonials_id_fk" FOREIGN KEY ("testimonial_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies" ADD CONSTRAINT "case_studies_seo_meta_image_id_media_id_fk" FOREIGN KEY ("seo_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_hero_eb_v" ADD CONSTRAINT "_cs_hero_eb_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_arch_tags_v" ADD CONSTRAINT "_cs_arch_tags_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_km_items_v" ADD CONSTRAINT "_cs_km_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_ch_items_v" ADD CONSTRAINT "_cs_ch_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_sol_items_v" ADD CONSTRAINT "_cs_sol_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_pa_nodes_v" ADD CONSTRAINT "_cs_pa_nodes_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cs_pa_rows_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_pa_rows_v" ADD CONSTRAINT "_cs_pa_rows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_kft_hdrs_v" ADD CONSTRAINT "_cs_kft_hdrs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cs_kf_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_kft_cells_v" ADD CONSTRAINT "_cs_kft_cells_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cs_kft_rows_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_kft_rows_v" ADD CONSTRAINT "_cs_kft_rows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cs_kf_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_kf_items_v" ADD CONSTRAINT "_cs_kf_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_ps_lrows_v" ADD CONSTRAINT "_cs_ps_lrows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_ps_ritems_v" ADD CONSTRAINT "_cs_ps_ritems_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_mr_items_v" ADD CONSTRAINT "_cs_mr_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_tp_chips_v" ADD CONSTRAINT "_cs_tp_chips_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_tp_steps_v" ADD CONSTRAINT "_cs_tp_steps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_pd_items_v" ADD CONSTRAINT "_cs_pd_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_pt_paras_v" ADD CONSTRAINT "_cs_pt_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_csi_items_v" ADD CONSTRAINT "_cs_csi_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cs_custom_secs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_cst_items_v" ADD CONSTRAINT "_cs_cst_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_cs_custom_secs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cs_custom_secs_v" ADD CONSTRAINT "_cs_custom_secs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_parent_id_case_studies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."case_studies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_showcase_top_desktop_image_id_media_id_fk" FOREIGN KEY ("version_showcase_top_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_showcase_top_mobile_image_id_media_id_fk" FOREIGN KEY ("version_showcase_top_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_showcase_bottom_desktop_image_id_media_id_fk" FOREIGN KEY ("version_showcase_bottom_desktop_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_showcase_bottom_mobile_image_id_media_id_fk" FOREIGN KEY ("version_showcase_bottom_mobile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_testimonial_id_testimonials_id_fk" FOREIGN KEY ("version_testimonial_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v" ADD CONSTRAINT "_case_studies_v_version_seo_meta_image_id_media_id_fk" FOREIGN KEY ("version_seo_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_case_studies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_eb" ADD CONSTRAINT "sh_eb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_paras" ADD CONSTRAINT "sh_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_hl" ADD CONSTRAINT "sh_hl_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_pkgs" ADD CONSTRAINT "sh_pkgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_stats" ADD CONSTRAINT "sh_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_ts_s" ADD CONSTRAINT "sh_ts_s_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sh_ts_s" ADD CONSTRAINT "sh_ts_s_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_scrls" ADD CONSTRAINT "sh_scrls_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sh_scrls" ADD CONSTRAINT "sh_scrls_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_shwcs" ADD CONSTRAINT "sh_shwcs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sh_shwcs" ADD CONSTRAINT "sh_shwcs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sh_bdgs" ADD CONSTRAINT "sh_bdgs_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sh_bdgs" ADD CONSTRAINT "sh_bdgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_video_poster_id_media_id_fk" FOREIGN KEY ("video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_video_logo_logo_id_media_id_fk" FOREIGN KEY ("video_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_top_badge_image_id_media_id_fk" FOREIGN KEY ("top_badge_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_bottom_badge_image_id_media_id_fk" FOREIGN KEY ("bottom_badge_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_bg_shape_id_media_id_fk" FOREIGN KEY ("bg_shape_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_co_branding_left_logo_logo_id_media_id_fk" FOREIGN KEY ("co_branding_left_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_co_branding_separator_logo_id_media_id_fk" FOREIGN KEY ("co_branding_separator_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_co_branding_right_logo_logo_id_media_id_fk" FOREIGN KEY ("co_branding_right_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_service_hero" ADD CONSTRAINT "pages_blocks_service_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bp_items" ADD CONSTRAINT "bp_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "bp_items" ADD CONSTRAINT "bp_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_brand_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bp_titems" ADD CONSTRAINT "bp_titems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bp_tcats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bp_tcats" ADD CONSTRAINT "bp_tcats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_brand_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_brand_partners" ADD CONSTRAINT "pages_blocks_brand_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fa_apts" ADD CONSTRAINT "fa_apts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fa_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fa_list" ADD CONSTRAINT "fa_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fa_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fa_items" ADD CONSTRAINT "fa_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_accordion" ADD CONSTRAINT "pages_blocks_faq_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cb_blts" ADD CONSTRAINT "cb_blts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner" ADD CONSTRAINT "pages_blocks_cta_banner_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner" ADD CONSTRAINT "pages_blocks_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner" ADD CONSTRAINT "pages_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tc_items" ADD CONSTRAINT "tc_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tc_items" ADD CONSTRAINT "tc_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tc_items" ADD CONSTRAINT "tc_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonials_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_carousel" ADD CONSTRAINT "pages_blocks_testimonials_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sg_pills" ADD CONSTRAINT "sg_pills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sg_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sg_blts" ADD CONSTRAINT "sg_blts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sg_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sg_items" ADD CONSTRAINT "sg_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sg_items" ADD CONSTRAINT "sg_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_services_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_grid" ADD CONSTRAINT "pages_blocks_services_grid_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_grid" ADD CONSTRAINT "pages_blocks_services_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ps_items" ADD CONSTRAINT "ps_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ps_items" ADD CONSTRAINT "ps_items_platform_mark_image_id_media_id_fk" FOREIGN KEY ("platform_mark_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ps_items" ADD CONSTRAINT "ps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_portfolio_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_portfolio_showcase" ADD CONSTRAINT "pages_blocks_portfolio_showcase_platform_mark_image_id_media_id_fk" FOREIGN KEY ("platform_mark_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_portfolio_showcase" ADD CONSTRAINT "pages_blocks_portfolio_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pr_paras" ADD CONSTRAINT "pr_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_proof_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pr_cntrs" ADD CONSTRAINT "pr_cntrs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_proof_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pr_boxes" ADD CONSTRAINT "pr_boxes_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pr_boxes" ADD CONSTRAINT "pr_boxes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_proof_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_proof_stats" ADD CONSTRAINT "pages_blocks_proof_stats_partner_logo_id_media_id_fk" FOREIGN KEY ("partner_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_proof_stats" ADD CONSTRAINT "pages_blocks_proof_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pt_blts" ADD CONSTRAINT "pt_blts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pt_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pt_steps" ADD CONSTRAINT "pt_steps_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pt_steps" ADD CONSTRAINT "pt_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_process_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_process_timeline" ADD CONSTRAINT "pages_blocks_process_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pr_pln_b" ADD CONSTRAINT "pr_pln_b_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pr_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pr_plans" ADD CONSTRAINT "pr_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_table" ADD CONSTRAINT "pages_blocks_pricing_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tb_paras" ADD CONSTRAINT "tb_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_box"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tb_items" ADD CONSTRAINT "tb_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_box"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_box" ADD CONSTRAINT "pages_blocks_text_box_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cnt_ql" ADD CONSTRAINT "cnt_ql_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_hero" ADD CONSTRAINT "pages_blocks_contact_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cnt_offices" ADD CONSTRAINT "cnt_offices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_offices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_offices" ADD CONSTRAINT "pages_blocks_contact_offices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cd_soc" ADD CONSTRAINT "cd_soc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_details" ADD CONSTRAINT "pages_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rq_cnts" ADD CONSTRAINT "rq_cnts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_request_quote_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rq_bdgs" ADD CONSTRAINT "rq_bdgs_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "rq_bdgs" ADD CONSTRAINT "rq_bdgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_request_quote_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rq_tests" ADD CONSTRAINT "rq_tests_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "rq_tests" ADD CONSTRAINT "rq_tests_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_request_quote_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rq_bopts" ADD CONSTRAINT "rq_bopts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_request_quote_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_request_quote_hero" ADD CONSTRAINT "pages_blocks_request_quote_hero_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_request_quote_hero" ADD CONSTRAINT "pages_blocks_request_quote_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_career_apply" ADD CONSTRAINT "pages_blocks_career_apply_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_career_apply" ADD CONSTRAINT "pages_blocks_career_apply_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "at_miles" ADD CONSTRAINT "at_miles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "at_miles" ADD CONSTRAINT "at_miles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_timeline" ADD CONSTRAINT "pages_blocks_about_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "af_items" ADD CONSTRAINT "af_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "af_items" ADD CONSTRAINT "af_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_founders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_founders" ADD CONSTRAINT "pages_blocks_about_founders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lg_imgs" ADD CONSTRAINT "lg_imgs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lg_imgs" ADD CONSTRAINT "lg_imgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_life_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_life_gallery" ADD CONSTRAINT "pages_blocks_life_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "owp_flts" ADD CONSTRAINT "owp_flts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_our_work_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "owp_alinks" ADD CONSTRAINT "owp_alinks_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "owp_alinks" ADD CONSTRAINT "owp_alinks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."owp_projs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "owp_projs" ADD CONSTRAINT "owp_projs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "owp_projs" ADD CONSTRAINT "owp_projs_platform_mark_image_id_media_id_fk" FOREIGN KEY ("platform_mark_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "owp_projs" ADD CONSTRAINT "owp_projs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_our_work_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_our_work_projects" ADD CONSTRAINT "pages_blocks_our_work_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hc_pts" ADD CONSTRAINT "hc_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hc_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hc_items" ADD CONSTRAINT "hc_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hours_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hours_comparison" ADD CONSTRAINT "pages_blocks_hours_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cb_items" ADD CONSTRAINT "cb_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cb_items" ADD CONSTRAINT "cb_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cro_barriers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cro_barriers" ADD CONSTRAINT "pages_blocks_cro_barriers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ef_items" ADD CONSTRAINT "ef_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_evaluation_framework"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_evaluation_framework" ADD CONSTRAINT "pages_blocks_evaluation_framework_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wld_cols" ADD CONSTRAINT "wld_cols_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_white_label_delivery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wld_rows" ADD CONSTRAINT "wld_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_white_label_delivery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_white_label_delivery" ADD CONSTRAINT "pages_blocks_white_label_delivery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ba_pts" ADD CONSTRAINT "ba_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ba_apps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ba_apps" ADD CONSTRAINT "ba_apps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_b2b_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ba_prfs" ADD CONSTRAINT "ba_prfs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_b2b_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_b2b_architecture" ADD CONSTRAINT "pages_blocks_b2b_architecture_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rh_pts" ADD CONSTRAINT "rh_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_resources_hub"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rh_clnks" ADD CONSTRAINT "rh_clnks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rh_cats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rh_cats" ADD CONSTRAINT "rh_cats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_resources_hub"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_resources_hub" ADD CONSTRAINT "pages_blocks_resources_hub_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tfb_items" ADD CONSTRAINT "tfb_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_theme_features_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_theme_features_banner" ADD CONSTRAINT "pages_blocks_theme_features_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "aed_tools" ADD CONSTRAINT "aed_tools_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_ai_empowered_delivery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_ai_empowered_delivery" ADD CONSTRAINT "pages_blocks_ai_empowered_delivery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hspa_paras" ADD CONSTRAINT "hspa_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_shopify_plus_agency"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hspa_cntrs" ADD CONSTRAINT "hspa_cntrs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_shopify_plus_agency"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_shopify_plus_agency" ADD CONSTRAINT "pages_blocks_home_shopify_plus_agency_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_shopify_plus_agency" ADD CONSTRAINT "pages_blocks_home_shopify_plus_agency_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_shopify_plus_agency" ADD CONSTRAINT "pages_blocks_home_shopify_plus_agency_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hcs_items" ADD CONSTRAINT "hcs_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_commerce_solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_commerce_solutions" ADD CONSTRAINT "pages_blocks_home_commerce_solutions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hsw_projs" ADD CONSTRAINT "hsw_projs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hsw_projs" ADD CONSTRAINT "hsw_projs_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hsw_projs" ADD CONSTRAINT "hsw_projs_video_poster_id_media_id_fk" FOREIGN KEY ("video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hsw_projs" ADD CONSTRAINT "hsw_projs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_selected_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_selected_work" ADD CONSTRAINT "pages_blocks_home_selected_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hi_items" ADD CONSTRAINT "hi_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hi_items" ADD CONSTRAINT "hi_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_insights" ADD CONSTRAINT "pages_blocks_home_insights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ct_dtls" ADD CONSTRAINT "ct_dtls_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ct_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ct_items" ADD CONSTRAINT "ct_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_credential_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_credential_tabs" ADD CONSTRAINT "pages_blocks_credential_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pdp_items" ADD CONSTRAINT "pdp_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pdp_items" ADD CONSTRAINT "pdp_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_directory_proof"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_directory_proof" ADD CONSTRAINT "pages_blocks_partner_directory_proof_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ca_points" ADD CONSTRAINT "ca_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cro_assessment"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cro_assessment" ADD CONSTRAINT "pages_blocks_cro_assessment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_ftrs" ADD CONSTRAINT "ss_ftrs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ss_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_items" ADD CONSTRAINT "ss_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_support_scenarios"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_support_scenarios" ADD CONSTRAINT "pages_blocks_support_scenarios_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_story" ADD CONSTRAINT "pages_blocks_about_story_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_story" ADD CONSTRAINT "pages_blocks_about_story_overlay_id_media_id_fk" FOREIGN KEY ("overlay_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_story" ADD CONSTRAINT "pages_blocks_about_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "av_vals" ADD CONSTRAINT "av_vals_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "av_vals" ADD CONSTRAINT "av_vals_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_values" ADD CONSTRAINT "pages_blocks_about_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lch_vals" ADD CONSTRAINT "lch_vals_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lch_vals" ADD CONSTRAINT "lch_vals_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_life_culture_hiring"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_life_culture_hiring" ADD CONSTRAINT "pages_blocks_life_culture_hiring_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_life_culture_hiring" ADD CONSTRAINT "pages_blocks_life_culture_hiring_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "co_locs" ADD CONSTRAINT "co_locs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_career_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "co_jlocs" ADD CONSTRAINT "co_jlocs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."co_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "co_jobs" ADD CONSTRAINT "co_jobs_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "co_jobs" ADD CONSTRAINT "co_jobs_job_description_pdf_id_documents_id_fk" FOREIGN KEY ("job_description_pdf_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "co_jobs" ADD CONSTRAINT "co_jobs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_career_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_career_opportunities" ADD CONSTRAINT "pages_blocks_career_opportunities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ht_items" ADD CONSTRAINT "ht_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hours_tasks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hours_tasks" ADD CONSTRAINT "pages_blocks_hours_tasks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mac_hdrs" ADD CONSTRAINT "mac_hdrs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mobile_app_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mac_rows" ADD CONSTRAINT "mac_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mobile_app_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mobile_app_comparison" ADD CONSTRAINT "pages_blocks_mobile_app_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ssm_tags" ADD CONSTRAINT "ssm_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_seo_safe_migration"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ssm_urls" ADD CONSTRAINT "ssm_urls_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_seo_safe_migration"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ssm_chks" ADD CONSTRAINT "ssm_chks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_seo_safe_migration"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_seo_safe_migration" ADD CONSTRAINT "pages_blocks_seo_safe_migration_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tca_pts" ADD CONSTRAINT "tca_pts_rating_image_id_media_id_fk" FOREIGN KEY ("rating_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tca_pts" ADD CONSTRAINT "tca_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tca_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tca_cards" ADD CONSTRAINT "tca_cards_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tca_cards" ADD CONSTRAINT "tca_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_theme_customization_approach"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_theme_customization_approach" ADD CONSTRAINT "pages_blocks_theme_customization_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mp_sbitems" ADD CONSTRAINT "mp_sbitems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."mp_sboxes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mp_sboxes" ADD CONSTRAINT "mp_sboxes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."mp_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mp_catitems" ADD CONSTRAINT "mp_catitems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."mp_cats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mp_cats" ADD CONSTRAINT "mp_cats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."mp_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mp_steps" ADD CONSTRAINT "mp_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_migration_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_migration_process" ADD CONSTRAINT "pages_blocks_migration_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "icd_items" ADD CONSTRAINT "icd_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_industry_custom_dev"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_industry_custom_dev" ADD CONSTRAINT "pages_blocks_industry_custom_dev_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sab_items" ADD CONSTRAINT "sab_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sab_items" ADD CONSTRAINT "sab_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_shopify_app_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_shopify_app_benefits" ADD CONSTRAINT "pages_blocks_shopify_app_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "smd_badges" ADD CONSTRAINT "smd_badges_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "smd_badges" ADD CONSTRAINT "smd_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."smd_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "smd_cards" ADD CONSTRAINT "smd_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_shopify_mobile_app_dtc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_shopify_mobile_app_dtc" ADD CONSTRAINT "pages_blocks_shopify_mobile_app_dtc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sme_pts" ADD CONSTRAINT "sme_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sme_moments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sme_moments" ADD CONSTRAINT "sme_moments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_shopify_mobile_app_experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_shopify_mobile_app_experience" ADD CONSTRAINT "pages_blocks_shopify_mobile_app_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "maw_items" ADD CONSTRAINT "maw_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "maw_items" ADD CONSTRAINT "maw_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mobile_app_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mobile_app_work" ADD CONSTRAINT "pages_blocks_mobile_app_work_android_icon_id_media_id_fk" FOREIGN KEY ("android_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_mobile_app_work" ADD CONSTRAINT "pages_blocks_mobile_app_work_ios_icon_id_media_id_fk" FOREIGN KEY ("ios_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_mobile_app_work" ADD CONSTRAINT "pages_blocks_mobile_app_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ap_items" ADD CONSTRAINT "ap_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_architecture_patterns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_architecture_patterns" ADD CONSTRAINT "pages_blocks_architecture_patterns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_tech_keywords" ADD CONSTRAINT "pages_blocks_tech_keywords_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sa_items" ADD CONSTRAINT "sa_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sa_items" ADD CONSTRAINT "sa_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_shopify_apps_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_shopify_apps_directory" ADD CONSTRAINT "pages_blocks_shopify_apps_directory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rst_intro" ADD CONSTRAINT "rst_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rst_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rst_paras" ADD CONSTRAINT "rst_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rst_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rst_blts" ADD CONSTRAINT "rst_blts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rst_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rst_close" ADD CONSTRAINT "rst_close_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rst_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rst_items" ADD CONSTRAINT "rst_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_risks_shopify_topics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_risks_shopify_topics" ADD CONSTRAINT "pages_blocks_risks_shopify_topics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "dr_items" ADD CONSTRAINT "dr_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_design_reasons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_design_reasons" ADD CONSTRAINT "pages_blocks_design_reasons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wls_items" ADD CONSTRAINT "wls_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "wls_items" ADD CONSTRAINT "wls_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_white_label_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_white_label_services" ADD CONSTRAINT "pages_blocks_white_label_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wlst_items" ADD CONSTRAINT "wlst_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_white_label_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_white_label_stats" ADD CONSTRAINT "pages_blocks_white_label_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "wlw_items" ADD CONSTRAINT "wlw_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_white_label_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_white_label_why" ADD CONSTRAINT "pages_blocks_white_label_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sb2b_paras" ADD CONSTRAINT "sb2b_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_b2b_smart_b2b"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sb2b_ftrs" ADD CONSTRAINT "sb2b_ftrs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_b2b_smart_b2b"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sb2b_btns" ADD CONSTRAINT "sb2b_btns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_b2b_smart_b2b"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sb2b_meta" ADD CONSTRAINT "sb2b_meta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_b2b_smart_b2b"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_b2b_smart_b2b" ADD CONSTRAINT "pages_blocks_b2b_smart_b2b_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_b2b_smart_b2b" ADD CONSTRAINT "pages_blocks_b2b_smart_b2b_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vk_items" ADD CONSTRAINT "vk_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vk_items" ADD CONSTRAINT "vk_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_verified_knowledge"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_verified_knowledge" ADD CONSTRAINT "pages_blocks_verified_knowledge_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cas_paras" ADD CONSTRAINT "cas_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_certified_agency_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cas_items" ADD CONSTRAINT "cas_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_certified_agency_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certified_agency_support" ADD CONSTRAINT "pages_blocks_certified_agency_support_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csrv_items" ADD CONSTRAINT "csrv_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_certified_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_certified_services" ADD CONSTRAINT "pages_blocks_certified_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cri_bmet" ADD CONSTRAINT "cri_bmet_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cri_bmet" ADD CONSTRAINT "cri_bmet_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cro_revenue_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cri_amet" ADD CONSTRAINT "cri_amet_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cri_amet" ADD CONSTRAINT "cri_amet_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cro_revenue_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cro_revenue_impact" ADD CONSTRAINT "pages_blocks_cro_revenue_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "cros_items" ADD CONSTRAINT "cros_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "cros_items" ADD CONSTRAINT "cros_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cro_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cro_services" ADD CONSTRAINT "pages_blocks_cro_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "crop_steps" ADD CONSTRAINT "crop_steps_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "crop_steps" ADD CONSTRAINT "crop_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cro_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cro_process" ADD CONSTRAINT "pages_blocks_cro_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "crow_paras" ADD CONSTRAINT "crow_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cro_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "crow_pts" ADD CONSTRAINT "crow_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cro_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cro_why" ADD CONSTRAINT "pages_blocks_cro_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "croe_ftrs" ADD CONSTRAINT "croe_ftrs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."croe_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "croe_items" ADD CONSTRAINT "croe_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "croe_items" ADD CONSTRAINT "croe_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cro_engagement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cro_engagement" ADD CONSTRAINT "pages_blocks_cro_engagement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tbi_cards" ADD CONSTRAINT "tbi_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_behind_it"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_behind_it" ADD CONSTRAINT "pages_blocks_team_behind_it_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hau_cards" ADD CONSTRAINT "hau_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_how_agencies_use"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_how_agencies_use" ADD CONSTRAINT "pages_blocks_how_agencies_use_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "at_km" ADD CONSTRAINT "at_km_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "at_km" ADD CONSTRAINT "at_km_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "at_dl" ADD CONSTRAINT "at_dl_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "at_dl" ADD CONSTRAINT "at_dl_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_team" ADD CONSTRAINT "pages_blocks_about_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "owcs_chps" ADD CONSTRAINT "owcs_chps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."owcs_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "owcs_items" ADD CONSTRAINT "owcs_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "owcs_items" ADD CONSTRAINT "owcs_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_our_work_case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_our_work_case_studies" ADD CONSTRAINT "pages_blocks_our_work_case_studies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rb_arts" ADD CONSTRAINT "rb_arts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "rb_arts" ADD CONSTRAINT "rb_arts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_resources_blog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_resources_blog" ADD CONSTRAINT "pages_blocks_resources_blog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rs_paras" ADD CONSTRAINT "rs_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_resources_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rs_revs" ADD CONSTRAINT "rs_revs_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "rs_revs" ADD CONSTRAINT "rs_revs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_resources_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_resources_story" ADD CONSTRAINT "pages_blocks_resources_story_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_resources_story" ADD CONSTRAINT "pages_blocks_resources_story_overlay_id_media_id_fk" FOREIGN KEY ("overlay_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_resources_story" ADD CONSTRAINT "pages_blocks_resources_story_star_icon_id_media_id_fk" FOREIGN KEY ("star_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_resources_story" ADD CONSTRAINT "pages_blocks_resources_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rt_stats" ADD CONSTRAINT "rt_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_resources_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_resources_trust" ADD CONSTRAINT "pages_blocks_resources_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bdc_bens" ADD CONSTRAINT "bdc_bens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_book_discovery_call"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_book_discovery_call" ADD CONSTRAINT "pages_blocks_book_discovery_call_host_image_id_media_id_fk" FOREIGN KEY ("host_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_book_discovery_call" ADD CONSTRAINT "pages_blocks_book_discovery_call_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sm_chld" ADD CONSTRAINT "sm_chld_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sm_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sm_links" ADD CONSTRAINT "sm_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_site_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_site_map" ADD CONSTRAINT "pages_blocks_site_map_check_icon_id_media_id_fk" FOREIGN KEY ("check_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_site_map" ADD CONSTRAINT "pages_blocks_site_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pp_pr" ADD CONSTRAINT "pp_pr_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pp_secs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pp_pts" ADD CONSTRAINT "pp_pts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pp_its"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pp_its" ADD CONSTRAINT "pp_its_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pp_secs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pp_secs" ADD CONSTRAINT "pp_secs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_privacy_policy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_privacy_policy" ADD CONSTRAINT "pages_blocks_privacy_policy_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tos_pr" ADD CONSTRAINT "tos_pr_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tos_secs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tos_it" ADD CONSTRAINT "tos_it_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tos_secs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tos_cp" ADD CONSTRAINT "tos_cp_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tos_secs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tos_secs" ADD CONSTRAINT "tos_secs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_terms_of_service"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_terms_of_service" ADD CONSTRAINT "pages_blocks_terms_of_service_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_thank_you" ADD CONSTRAINT "pages_blocks_thank_you_contact_phone_icon_id_media_id_fk" FOREIGN KEY ("contact_phone_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_thank_you" ADD CONSTRAINT "pages_blocks_thank_you_contact_email_icon_id_media_id_fk" FOREIGN KEY ("contact_email_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_thank_you" ADD CONSTRAINT "pages_blocks_thank_you_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nl_locs" ADD CONSTRAINT "nl_locs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_national_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_national_locations" ADD CONSTRAINT "pages_blocks_national_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_seo_meta_image_id_media_id_fk" FOREIGN KEY ("seo_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_seo_parent_page_id_pages_id_fk" FOREIGN KEY ("seo_parent_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sh_eb_v" ADD CONSTRAINT "_sh_eb_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_paras_v" ADD CONSTRAINT "_sh_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_hl_v" ADD CONSTRAINT "_sh_hl_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_pkgs_v" ADD CONSTRAINT "_sh_pkgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_stats_v" ADD CONSTRAINT "_sh_stats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_ts_s_v" ADD CONSTRAINT "_sh_ts_s_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sh_ts_s_v" ADD CONSTRAINT "_sh_ts_s_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_scrls_v" ADD CONSTRAINT "_sh_scrls_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sh_scrls_v" ADD CONSTRAINT "_sh_scrls_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_shwcs_v" ADD CONSTRAINT "_sh_shwcs_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sh_shwcs_v" ADD CONSTRAINT "_sh_shwcs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sh_bdgs_v" ADD CONSTRAINT "_sh_bdgs_v_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sh_bdgs_v" ADD CONSTRAINT "_sh_bdgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_video_poster_id_media_id_fk" FOREIGN KEY ("video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_video_logo_logo_id_media_id_fk" FOREIGN KEY ("video_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_top_badge_image_id_media_id_fk" FOREIGN KEY ("top_badge_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_bottom_badge_image_id_media_id_fk" FOREIGN KEY ("bottom_badge_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_bg_shape_id_media_id_fk" FOREIGN KEY ("bg_shape_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_co_branding_left_logo_logo_id_media_id_fk" FOREIGN KEY ("co_branding_left_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_co_branding_separator_logo_id_media_id_fk" FOREIGN KEY ("co_branding_separator_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_co_branding_right_logo_logo_id_media_id_fk" FOREIGN KEY ("co_branding_right_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_service_hero" ADD CONSTRAINT "_pages_v_blocks_service_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bp_items_v" ADD CONSTRAINT "_bp_items_v_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_bp_items_v" ADD CONSTRAINT "_bp_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_brand_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bp_titems_v" ADD CONSTRAINT "_bp_titems_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_bp_tcats_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bp_tcats_v" ADD CONSTRAINT "_bp_tcats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_brand_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_brand_partners" ADD CONSTRAINT "_pages_v_blocks_brand_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fa_apts_v" ADD CONSTRAINT "_fa_apts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fa_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fa_list_v" ADD CONSTRAINT "_fa_list_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_fa_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fa_items_v" ADD CONSTRAINT "_fa_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_accordion" ADD CONSTRAINT "_pages_v_blocks_faq_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cb_blts_v" ADD CONSTRAINT "_cb_blts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner" ADD CONSTRAINT "_pages_v_blocks_cta_banner_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner" ADD CONSTRAINT "_pages_v_blocks_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner" ADD CONSTRAINT "_pages_v_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tc_items_v" ADD CONSTRAINT "_tc_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tc_items_v" ADD CONSTRAINT "_tc_items_v_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tc_items_v" ADD CONSTRAINT "_tc_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_testimonials_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials_carousel" ADD CONSTRAINT "_pages_v_blocks_testimonials_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sg_pills_v" ADD CONSTRAINT "_sg_pills_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sg_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sg_blts_v" ADD CONSTRAINT "_sg_blts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sg_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sg_items_v" ADD CONSTRAINT "_sg_items_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sg_items_v" ADD CONSTRAINT "_sg_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_services_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_grid" ADD CONSTRAINT "_pages_v_blocks_services_grid_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_grid" ADD CONSTRAINT "_pages_v_blocks_services_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ps_items_v" ADD CONSTRAINT "_ps_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ps_items_v" ADD CONSTRAINT "_ps_items_v_platform_mark_image_id_media_id_fk" FOREIGN KEY ("platform_mark_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ps_items_v" ADD CONSTRAINT "_ps_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_portfolio_showcase"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_portfolio_showcase" ADD CONSTRAINT "_pages_v_blocks_portfolio_showcase_platform_mark_image_id_media_id_fk" FOREIGN KEY ("platform_mark_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_portfolio_showcase" ADD CONSTRAINT "_pages_v_blocks_portfolio_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pr_paras_v" ADD CONSTRAINT "_pr_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_proof_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pr_cntrs_v" ADD CONSTRAINT "_pr_cntrs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_proof_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pr_boxes_v" ADD CONSTRAINT "_pr_boxes_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pr_boxes_v" ADD CONSTRAINT "_pr_boxes_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_proof_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_proof_stats" ADD CONSTRAINT "_pages_v_blocks_proof_stats_partner_logo_id_media_id_fk" FOREIGN KEY ("partner_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_proof_stats" ADD CONSTRAINT "_pages_v_blocks_proof_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pt_blts_v" ADD CONSTRAINT "_pt_blts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pt_steps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pt_steps_v" ADD CONSTRAINT "_pt_steps_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pt_steps_v" ADD CONSTRAINT "_pt_steps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_process_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_process_timeline" ADD CONSTRAINT "_pages_v_blocks_process_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pr_pln_b_v" ADD CONSTRAINT "_pr_pln_b_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pr_plans_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pr_plans_v" ADD CONSTRAINT "_pr_plans_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_table" ADD CONSTRAINT "_pages_v_blocks_pricing_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tb_paras_v" ADD CONSTRAINT "_tb_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_box"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tb_items_v" ADD CONSTRAINT "_tb_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_box"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_box" ADD CONSTRAINT "_pages_v_blocks_text_box_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cnt_ql_v" ADD CONSTRAINT "_cnt_ql_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_hero" ADD CONSTRAINT "_pages_v_blocks_contact_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD CONSTRAINT "_pages_v_blocks_contact_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_form" ADD CONSTRAINT "_pages_v_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cnt_offices_v" ADD CONSTRAINT "_cnt_offices_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_offices"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_offices" ADD CONSTRAINT "_pages_v_blocks_contact_offices_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cd_soc_v" ADD CONSTRAINT "_cd_soc_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_contact_details"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_details" ADD CONSTRAINT "_pages_v_blocks_contact_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rq_cnts_v" ADD CONSTRAINT "_rq_cnts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_request_quote_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rq_bdgs_v" ADD CONSTRAINT "_rq_bdgs_v_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_rq_bdgs_v" ADD CONSTRAINT "_rq_bdgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_request_quote_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rq_tests_v" ADD CONSTRAINT "_rq_tests_v_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_rq_tests_v" ADD CONSTRAINT "_rq_tests_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_request_quote_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rq_bopts_v" ADD CONSTRAINT "_rq_bopts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_request_quote_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_request_quote_hero" ADD CONSTRAINT "_pages_v_blocks_request_quote_hero_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_request_quote_hero" ADD CONSTRAINT "_pages_v_blocks_request_quote_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_career_apply" ADD CONSTRAINT "_pages_v_blocks_career_apply_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_career_apply" ADD CONSTRAINT "_pages_v_blocks_career_apply_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_at_miles_v" ADD CONSTRAINT "_at_miles_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_at_miles_v" ADD CONSTRAINT "_at_miles_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_timeline" ADD CONSTRAINT "_pages_v_blocks_about_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_af_items_v" ADD CONSTRAINT "_af_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_af_items_v" ADD CONSTRAINT "_af_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_founders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_founders" ADD CONSTRAINT "_pages_v_blocks_about_founders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lg_imgs_v" ADD CONSTRAINT "_lg_imgs_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lg_imgs_v" ADD CONSTRAINT "_lg_imgs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_life_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_life_gallery" ADD CONSTRAINT "_pages_v_blocks_life_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_owp_flts_v" ADD CONSTRAINT "_owp_flts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_our_work_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_owp_alinks_v" ADD CONSTRAINT "_owp_alinks_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_owp_alinks_v" ADD CONSTRAINT "_owp_alinks_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_owp_projs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_owp_projs_v" ADD CONSTRAINT "_owp_projs_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_owp_projs_v" ADD CONSTRAINT "_owp_projs_v_platform_mark_image_id_media_id_fk" FOREIGN KEY ("platform_mark_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_owp_projs_v" ADD CONSTRAINT "_owp_projs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_our_work_projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_our_work_projects" ADD CONSTRAINT "_pages_v_blocks_our_work_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hc_pts_v" ADD CONSTRAINT "_hc_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_hc_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hc_items_v" ADD CONSTRAINT "_hc_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hours_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hours_comparison" ADD CONSTRAINT "_pages_v_blocks_hours_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cb_items_v" ADD CONSTRAINT "_cb_items_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cb_items_v" ADD CONSTRAINT "_cb_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cro_barriers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cro_barriers" ADD CONSTRAINT "_pages_v_blocks_cro_barriers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ef_items_v" ADD CONSTRAINT "_ef_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_evaluation_framework"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_evaluation_framework" ADD CONSTRAINT "_pages_v_blocks_evaluation_framework_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_wld_cols_v" ADD CONSTRAINT "_wld_cols_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_white_label_delivery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_wld_rows_v" ADD CONSTRAINT "_wld_rows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_white_label_delivery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_white_label_delivery" ADD CONSTRAINT "_pages_v_blocks_white_label_delivery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ba_pts_v" ADD CONSTRAINT "_ba_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ba_apps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ba_apps_v" ADD CONSTRAINT "_ba_apps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_b2b_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ba_prfs_v" ADD CONSTRAINT "_ba_prfs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_b2b_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_b2b_architecture" ADD CONSTRAINT "_pages_v_blocks_b2b_architecture_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rh_pts_v" ADD CONSTRAINT "_rh_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_resources_hub"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rh_clnks_v" ADD CONSTRAINT "_rh_clnks_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rh_cats_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rh_cats_v" ADD CONSTRAINT "_rh_cats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_resources_hub"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resources_hub" ADD CONSTRAINT "_pages_v_blocks_resources_hub_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tfb_items_v" ADD CONSTRAINT "_tfb_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_theme_features_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_theme_features_banner" ADD CONSTRAINT "_pages_v_blocks_theme_features_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_aed_tools_v" ADD CONSTRAINT "_aed_tools_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_ai_empowered_delivery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_ai_empowered_delivery" ADD CONSTRAINT "_pages_v_blocks_ai_empowered_delivery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hspa_paras_v" ADD CONSTRAINT "_hspa_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_shopify_plus_agency"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hspa_cntrs_v" ADD CONSTRAINT "_hspa_cntrs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_shopify_plus_agency"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_shopify_plus_agency" ADD CONSTRAINT "_pages_v_blocks_home_shopify_plus_agency_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_shopify_plus_agency" ADD CONSTRAINT "_pages_v_blocks_home_shopify_plus_agency_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_shopify_plus_agency" ADD CONSTRAINT "_pages_v_blocks_home_shopify_plus_agency_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hcs_items_v" ADD CONSTRAINT "_hcs_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_commerce_solutions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_commerce_solutions" ADD CONSTRAINT "_pages_v_blocks_home_commerce_solutions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hsw_projs_v" ADD CONSTRAINT "_hsw_projs_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hsw_projs_v" ADD CONSTRAINT "_hsw_projs_v_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hsw_projs_v" ADD CONSTRAINT "_hsw_projs_v_video_poster_id_media_id_fk" FOREIGN KEY ("video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hsw_projs_v" ADD CONSTRAINT "_hsw_projs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_selected_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_selected_work" ADD CONSTRAINT "_pages_v_blocks_home_selected_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hi_items_v" ADD CONSTRAINT "_hi_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_hi_items_v" ADD CONSTRAINT "_hi_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_insights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_insights" ADD CONSTRAINT "_pages_v_blocks_home_insights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ct_dtls_v" ADD CONSTRAINT "_ct_dtls_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ct_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ct_items_v" ADD CONSTRAINT "_ct_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_credential_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_credential_tabs" ADD CONSTRAINT "_pages_v_blocks_credential_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pdp_items_v" ADD CONSTRAINT "_pdp_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pdp_items_v" ADD CONSTRAINT "_pdp_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_directory_proof"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_directory_proof" ADD CONSTRAINT "_pages_v_blocks_partner_directory_proof_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ca_points_v" ADD CONSTRAINT "_ca_points_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cro_assessment"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cro_assessment" ADD CONSTRAINT "_pages_v_blocks_cro_assessment_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ss_ftrs_v" ADD CONSTRAINT "_ss_ftrs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_ss_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ss_items_v" ADD CONSTRAINT "_ss_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_support_scenarios"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_support_scenarios" ADD CONSTRAINT "_pages_v_blocks_support_scenarios_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_story" ADD CONSTRAINT "_pages_v_blocks_about_story_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_story" ADD CONSTRAINT "_pages_v_blocks_about_story_overlay_id_media_id_fk" FOREIGN KEY ("overlay_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_story" ADD CONSTRAINT "_pages_v_blocks_about_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_av_vals_v" ADD CONSTRAINT "_av_vals_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_av_vals_v" ADD CONSTRAINT "_av_vals_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_values"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_values" ADD CONSTRAINT "_pages_v_blocks_about_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lch_vals_v" ADD CONSTRAINT "_lch_vals_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_lch_vals_v" ADD CONSTRAINT "_lch_vals_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_life_culture_hiring"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_life_culture_hiring" ADD CONSTRAINT "_pages_v_blocks_life_culture_hiring_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_life_culture_hiring" ADD CONSTRAINT "_pages_v_blocks_life_culture_hiring_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_co_locs_v" ADD CONSTRAINT "_co_locs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_career_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_co_jlocs_v" ADD CONSTRAINT "_co_jlocs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_co_jobs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_co_jobs_v" ADD CONSTRAINT "_co_jobs_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_co_jobs_v" ADD CONSTRAINT "_co_jobs_v_job_description_pdf_id_documents_id_fk" FOREIGN KEY ("job_description_pdf_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_co_jobs_v" ADD CONSTRAINT "_co_jobs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_career_opportunities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_career_opportunities" ADD CONSTRAINT "_pages_v_blocks_career_opportunities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ht_items_v" ADD CONSTRAINT "_ht_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hours_tasks"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hours_tasks" ADD CONSTRAINT "_pages_v_blocks_hours_tasks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mac_hdrs_v" ADD CONSTRAINT "_mac_hdrs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mobile_app_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mac_rows_v" ADD CONSTRAINT "_mac_rows_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mobile_app_comparison"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mobile_app_comparison" ADD CONSTRAINT "_pages_v_blocks_mobile_app_comparison_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ssm_tags_v" ADD CONSTRAINT "_ssm_tags_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_seo_safe_migration"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ssm_urls_v" ADD CONSTRAINT "_ssm_urls_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_seo_safe_migration"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ssm_chks_v" ADD CONSTRAINT "_ssm_chks_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_seo_safe_migration"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_seo_safe_migration" ADD CONSTRAINT "_pages_v_blocks_seo_safe_migration_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tca_pts_v" ADD CONSTRAINT "_tca_pts_v_rating_image_id_media_id_fk" FOREIGN KEY ("rating_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tca_pts_v" ADD CONSTRAINT "_tca_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tca_cards_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tca_cards_v" ADD CONSTRAINT "_tca_cards_v_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tca_cards_v" ADD CONSTRAINT "_tca_cards_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_theme_customization_approach"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_theme_customization_approach" ADD CONSTRAINT "_pages_v_blocks_theme_customization_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mp_sbitems_v" ADD CONSTRAINT "_mp_sbitems_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_mp_sboxes_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mp_sboxes_v" ADD CONSTRAINT "_mp_sboxes_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_mp_steps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mp_catitems_v" ADD CONSTRAINT "_mp_catitems_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_mp_cats_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mp_cats_v" ADD CONSTRAINT "_mp_cats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_mp_steps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_mp_steps_v" ADD CONSTRAINT "_mp_steps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_migration_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_migration_process" ADD CONSTRAINT "_pages_v_blocks_migration_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_icd_items_v" ADD CONSTRAINT "_icd_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_industry_custom_dev"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_industry_custom_dev" ADD CONSTRAINT "_pages_v_blocks_industry_custom_dev_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sab_items_v" ADD CONSTRAINT "_sab_items_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sab_items_v" ADD CONSTRAINT "_sab_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_shopify_app_benefits"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_shopify_app_benefits" ADD CONSTRAINT "_pages_v_blocks_shopify_app_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_smd_badges_v" ADD CONSTRAINT "_smd_badges_v_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_smd_badges_v" ADD CONSTRAINT "_smd_badges_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_smd_cards_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_smd_cards_v" ADD CONSTRAINT "_smd_cards_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_shopify_mobile_app_dtc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_shopify_mobile_app_dtc" ADD CONSTRAINT "_pages_v_blocks_shopify_mobile_app_dtc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sme_pts_v" ADD CONSTRAINT "_sme_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sme_moments_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sme_moments_v" ADD CONSTRAINT "_sme_moments_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_shopify_mobile_app_experience"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_shopify_mobile_app_experience" ADD CONSTRAINT "_pages_v_blocks_shopify_mobile_app_experience_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_maw_items_v" ADD CONSTRAINT "_maw_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_maw_items_v" ADD CONSTRAINT "_maw_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mobile_app_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mobile_app_work" ADD CONSTRAINT "_pages_v_blocks_mobile_app_work_android_icon_id_media_id_fk" FOREIGN KEY ("android_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mobile_app_work" ADD CONSTRAINT "_pages_v_blocks_mobile_app_work_ios_icon_id_media_id_fk" FOREIGN KEY ("ios_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mobile_app_work" ADD CONSTRAINT "_pages_v_blocks_mobile_app_work_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_ap_items_v" ADD CONSTRAINT "_ap_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_architecture_patterns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_architecture_patterns" ADD CONSTRAINT "_pages_v_blocks_architecture_patterns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tech_keywords" ADD CONSTRAINT "_pages_v_blocks_tech_keywords_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sa_items_v" ADD CONSTRAINT "_sa_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sa_items_v" ADD CONSTRAINT "_sa_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_shopify_apps_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_shopify_apps_directory" ADD CONSTRAINT "_pages_v_blocks_shopify_apps_directory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rst_intro_v" ADD CONSTRAINT "_rst_intro_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rst_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rst_paras_v" ADD CONSTRAINT "_rst_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rst_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rst_blts_v" ADD CONSTRAINT "_rst_blts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rst_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rst_close_v" ADD CONSTRAINT "_rst_close_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rst_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rst_items_v" ADD CONSTRAINT "_rst_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_risks_shopify_topics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_risks_shopify_topics" ADD CONSTRAINT "_pages_v_blocks_risks_shopify_topics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_dr_items_v" ADD CONSTRAINT "_dr_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_design_reasons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_design_reasons" ADD CONSTRAINT "_pages_v_blocks_design_reasons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_wls_items_v" ADD CONSTRAINT "_wls_items_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_wls_items_v" ADD CONSTRAINT "_wls_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_white_label_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_white_label_services" ADD CONSTRAINT "_pages_v_blocks_white_label_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_wlst_items_v" ADD CONSTRAINT "_wlst_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_white_label_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_white_label_stats" ADD CONSTRAINT "_pages_v_blocks_white_label_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_wlw_items_v" ADD CONSTRAINT "_wlw_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_white_label_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_white_label_why" ADD CONSTRAINT "_pages_v_blocks_white_label_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sb2b_paras_v" ADD CONSTRAINT "_sb2b_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_b2b_smart_b2b"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sb2b_ftrs_v" ADD CONSTRAINT "_sb2b_ftrs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_b2b_smart_b2b"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sb2b_btns_v" ADD CONSTRAINT "_sb2b_btns_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_b2b_smart_b2b"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sb2b_meta_v" ADD CONSTRAINT "_sb2b_meta_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_b2b_smart_b2b"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_b2b_smart_b2b" ADD CONSTRAINT "_pages_v_blocks_b2b_smart_b2b_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_b2b_smart_b2b" ADD CONSTRAINT "_pages_v_blocks_b2b_smart_b2b_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vk_items_v" ADD CONSTRAINT "_vk_items_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vk_items_v" ADD CONSTRAINT "_vk_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_verified_knowledge"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_verified_knowledge" ADD CONSTRAINT "_pages_v_blocks_verified_knowledge_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cas_paras_v" ADD CONSTRAINT "_cas_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_certified_agency_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cas_items_v" ADD CONSTRAINT "_cas_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_certified_agency_support"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certified_agency_support" ADD CONSTRAINT "_pages_v_blocks_certified_agency_support_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_csrv_items_v" ADD CONSTRAINT "_csrv_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_certified_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_certified_services" ADD CONSTRAINT "_pages_v_blocks_certified_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cri_bmet_v" ADD CONSTRAINT "_cri_bmet_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cri_bmet_v" ADD CONSTRAINT "_cri_bmet_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cro_revenue_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cri_amet_v" ADD CONSTRAINT "_cri_amet_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cri_amet_v" ADD CONSTRAINT "_cri_amet_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cro_revenue_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cro_revenue_impact" ADD CONSTRAINT "_pages_v_blocks_cro_revenue_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_cros_items_v" ADD CONSTRAINT "_cros_items_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_cros_items_v" ADD CONSTRAINT "_cros_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cro_services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cro_services" ADD CONSTRAINT "_pages_v_blocks_cro_services_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_crop_steps_v" ADD CONSTRAINT "_crop_steps_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_crop_steps_v" ADD CONSTRAINT "_crop_steps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cro_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cro_process" ADD CONSTRAINT "_pages_v_blocks_cro_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_crow_paras_v" ADD CONSTRAINT "_crow_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cro_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_crow_pts_v" ADD CONSTRAINT "_crow_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cro_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cro_why" ADD CONSTRAINT "_pages_v_blocks_cro_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_croe_ftrs_v" ADD CONSTRAINT "_croe_ftrs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_croe_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_croe_items_v" ADD CONSTRAINT "_croe_items_v_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_croe_items_v" ADD CONSTRAINT "_croe_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cro_engagement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cro_engagement" ADD CONSTRAINT "_pages_v_blocks_cro_engagement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tbi_cards_v" ADD CONSTRAINT "_tbi_cards_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_behind_it"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_behind_it" ADD CONSTRAINT "_pages_v_blocks_team_behind_it_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_hau_cards_v" ADD CONSTRAINT "_hau_cards_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_how_agencies_use"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_how_agencies_use" ADD CONSTRAINT "_pages_v_blocks_how_agencies_use_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_at_km_v" ADD CONSTRAINT "_at_km_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_at_km_v" ADD CONSTRAINT "_at_km_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_at_dl_v" ADD CONSTRAINT "_at_dl_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_at_dl_v" ADD CONSTRAINT "_at_dl_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_team" ADD CONSTRAINT "_pages_v_blocks_about_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_owcs_chps_v" ADD CONSTRAINT "_owcs_chps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_owcs_items_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_owcs_items_v" ADD CONSTRAINT "_owcs_items_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_owcs_items_v" ADD CONSTRAINT "_owcs_items_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_our_work_case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_our_work_case_studies" ADD CONSTRAINT "_pages_v_blocks_our_work_case_studies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rb_arts_v" ADD CONSTRAINT "_rb_arts_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_rb_arts_v" ADD CONSTRAINT "_rb_arts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_resources_blog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resources_blog" ADD CONSTRAINT "_pages_v_blocks_resources_blog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rs_paras_v" ADD CONSTRAINT "_rs_paras_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_resources_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rs_revs_v" ADD CONSTRAINT "_rs_revs_v_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_rs_revs_v" ADD CONSTRAINT "_rs_revs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_resources_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resources_story" ADD CONSTRAINT "_pages_v_blocks_resources_story_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resources_story" ADD CONSTRAINT "_pages_v_blocks_resources_story_overlay_id_media_id_fk" FOREIGN KEY ("overlay_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resources_story" ADD CONSTRAINT "_pages_v_blocks_resources_story_star_icon_id_media_id_fk" FOREIGN KEY ("star_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resources_story" ADD CONSTRAINT "_pages_v_blocks_resources_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rt_stats_v" ADD CONSTRAINT "_rt_stats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_resources_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_resources_trust" ADD CONSTRAINT "_pages_v_blocks_resources_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_bdc_bens_v" ADD CONSTRAINT "_bdc_bens_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_book_discovery_call"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_book_discovery_call" ADD CONSTRAINT "_pages_v_blocks_book_discovery_call_host_image_id_media_id_fk" FOREIGN KEY ("host_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_book_discovery_call" ADD CONSTRAINT "_pages_v_blocks_book_discovery_call_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sm_chld_v" ADD CONSTRAINT "_sm_chld_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sm_links_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sm_links_v" ADD CONSTRAINT "_sm_links_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_site_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_site_map" ADD CONSTRAINT "_pages_v_blocks_site_map_check_icon_id_media_id_fk" FOREIGN KEY ("check_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_site_map" ADD CONSTRAINT "_pages_v_blocks_site_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pp_pr_v" ADD CONSTRAINT "_pp_pr_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pp_secs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pp_pts_v" ADD CONSTRAINT "_pp_pts_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pp_its_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pp_its_v" ADD CONSTRAINT "_pp_its_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pp_secs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pp_secs_v" ADD CONSTRAINT "_pp_secs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_privacy_policy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_privacy_policy" ADD CONSTRAINT "_pages_v_blocks_privacy_policy_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tos_pr_v" ADD CONSTRAINT "_tos_pr_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tos_secs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tos_it_v" ADD CONSTRAINT "_tos_it_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tos_secs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tos_cp_v" ADD CONSTRAINT "_tos_cp_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tos_secs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tos_secs_v" ADD CONSTRAINT "_tos_secs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_terms_of_service"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_terms_of_service" ADD CONSTRAINT "_pages_v_blocks_terms_of_service_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_thank_you" ADD CONSTRAINT "_pages_v_blocks_thank_you_contact_phone_icon_id_media_id_fk" FOREIGN KEY ("contact_phone_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_thank_you" ADD CONSTRAINT "_pages_v_blocks_thank_you_contact_email_icon_id_media_id_fk" FOREIGN KEY ("contact_email_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_thank_you" ADD CONSTRAINT "_pages_v_blocks_thank_you_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_nl_locs_v" ADD CONSTRAINT "_nl_locs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_national_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_national_locations" ADD CONSTRAINT "_pages_v_blocks_national_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_seo_meta_image_id_media_id_fk" FOREIGN KEY ("version_seo_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_seo_parent_page_id_pages_id_fk" FOREIGN KEY ("version_seo_parent_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox" ADD CONSTRAINT "forms_blocks_checkbox_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_country" ADD CONSTRAINT "forms_blocks_country_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email" ADD CONSTRAINT "forms_blocks_email_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message" ADD CONSTRAINT "forms_blocks_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number" ADD CONSTRAINT "forms_blocks_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options" ADD CONSTRAINT "forms_blocks_select_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select" ADD CONSTRAINT "forms_blocks_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_state" ADD CONSTRAINT "forms_blocks_state_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text" ADD CONSTRAINT "forms_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea" ADD CONSTRAINT "forms_blocks_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_upload_mime_types" ADD CONSTRAINT "forms_blocks_upload_mime_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_upload"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_upload" ADD CONSTRAINT "forms_blocks_upload_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails" ADD CONSTRAINT "forms_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_rels" ADD CONSTRAINT "forms_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_rels" ADD CONSTRAINT "forms_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_data" ADD CONSTRAINT "form_submissions_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_uploads" ADD CONSTRAINT "form_submissions_submission_uploads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_submissions_rels" ADD CONSTRAINT "form_submissions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_rels" ADD CONSTRAINT "form_submissions_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_authors_fk" FOREIGN KEY ("authors_id") REFERENCES "public"."authors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_nav_sub_items" ADD CONSTRAINT "navigation_header_nav_sub_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_header_nav_sub_items" ADD CONSTRAINT "navigation_header_nav_sub_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_header_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header_nav" ADD CONSTRAINT "navigation_header_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns_links" ADD CONSTRAINT "navigation_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_columns" ADD CONSTRAINT "navigation_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "nav_ft_awards" ADD CONSTRAINT "nav_ft_awards_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nav_ft_awards" ADD CONSTRAINT "nav_ft_awards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_footer_bottom_links" ADD CONSTRAINT "navigation_footer_bottom_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation" ADD CONSTRAINT "navigation_header_logo_id_media_id_fk" FOREIGN KEY ("header_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_social_links" ADD CONSTRAINT "site_settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_llms_met" ADD CONSTRAINT "ss_llms_met_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_llms_srv" ADD CONSTRAINT "ss_llms_srv_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_llms_mig" ADD CONSTRAINT "ss_llms_mig_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_llms_cap" ADD CONSTRAINT "ss_llms_cap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_llms_cs" ADD CONSTRAINT "ss_llms_cs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_llms_det" ADD CONSTRAINT "ss_llms_det_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_llms_tech" ADD CONSTRAINT "ss_llms_tech_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ss_llms_geo" ADD CONSTRAINT "ss_llms_geo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_arch_techs" ADD CONSTRAINT "csp_arch_techs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_cs_archive"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_arch_inds" ADD CONSTRAINT "csp_arch_inds_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_cs_archive"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_b_cs_archive" ADD CONSTRAINT "csp_b_cs_archive_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_sh_eb" ADD CONSTRAINT "csp_sh_eb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_sh_paras" ADD CONSTRAINT "csp_sh_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_sh_hl" ADD CONSTRAINT "csp_sh_hl_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_sh_pkgs" ADD CONSTRAINT "csp_sh_pkgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_sh_stats" ADD CONSTRAINT "csp_sh_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_sh_ts_s" ADD CONSTRAINT "csp_sh_ts_s_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_sh_ts_s" ADD CONSTRAINT "csp_sh_ts_s_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_sh_scrls" ADD CONSTRAINT "csp_sh_scrls_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_sh_scrls" ADD CONSTRAINT "csp_sh_scrls_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_sh_shwcs" ADD CONSTRAINT "csp_sh_shwcs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_sh_shwcs" ADD CONSTRAINT "csp_sh_shwcs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_sh_bdgs" ADD CONSTRAINT "csp_sh_bdgs_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_sh_bdgs" ADD CONSTRAINT "csp_sh_bdgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_video_poster_id_media_id_fk" FOREIGN KEY ("video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_video_logo_logo_id_media_id_fk" FOREIGN KEY ("video_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_top_badge_image_id_media_id_fk" FOREIGN KEY ("top_badge_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_bottom_badge_image_id_media_id_fk" FOREIGN KEY ("bottom_badge_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_bg_shape_id_media_id_fk" FOREIGN KEY ("bg_shape_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_co_branding_left_logo_logo_id_media_id_fk" FOREIGN KEY ("co_branding_left_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_co_branding_separator_logo_id_media_id_fk" FOREIGN KEY ("co_branding_separator_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_co_branding_right_logo_logo_id_media_id_fk" FOREIGN KEY ("co_branding_right_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_service_hero" ADD CONSTRAINT "csp_b_service_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_bp_items" ADD CONSTRAINT "csp_bp_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_bp_items" ADD CONSTRAINT "csp_bp_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_brand_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_bp_titems" ADD CONSTRAINT "csp_bp_titems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_bp_tcats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_bp_tcats" ADD CONSTRAINT "csp_bp_tcats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_brand_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_b_brand_partners" ADD CONSTRAINT "csp_b_brand_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_tc_items" ADD CONSTRAINT "csp_tc_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_tc_items" ADD CONSTRAINT "csp_tc_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_tc_items" ADD CONSTRAINT "csp_tc_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_testimonials_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_b_testimonials_carousel" ADD CONSTRAINT "csp_b_testimonials_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_fa_apts" ADD CONSTRAINT "csp_fa_apts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_fa_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_fa_list" ADD CONSTRAINT "csp_fa_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_fa_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_fa_items" ADD CONSTRAINT "csp_fa_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_faq_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_b_faq_accordion" ADD CONSTRAINT "csp_b_faq_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_cb_blts" ADD CONSTRAINT "csp_cb_blts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp_b_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_b_cta_banner" ADD CONSTRAINT "csp_b_cta_banner_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_cta_banner" ADD CONSTRAINT "csp_b_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp_b_cta_banner" ADD CONSTRAINT "csp_b_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp_seo_kw" ADD CONSTRAINT "csp_seo_kw_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."csp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "csp" ADD CONSTRAINT "csp_seo_meta_image_id_media_id_fk" FOREIGN KEY ("seo_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp" ADD CONSTRAINT "csp_detail_ui_app_store_badge_id_media_id_fk" FOREIGN KEY ("detail_ui_app_store_badge_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "csp" ADD CONSTRAINT "csp_detail_ui_play_store_badge_id_media_id_fk" FOREIGN KEY ("detail_ui_play_store_badge_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_arch_cats" ADD CONSTRAINT "blp_arch_cats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_blogs_archive"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_b_blogs_archive" ADD CONSTRAINT "blp_b_blogs_archive_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_sh_eb" ADD CONSTRAINT "blp_sh_eb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_sh_paras" ADD CONSTRAINT "blp_sh_paras_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_sh_hl" ADD CONSTRAINT "blp_sh_hl_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_sh_pkgs" ADD CONSTRAINT "blp_sh_pkgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_sh_stats" ADD CONSTRAINT "blp_sh_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_sh_ts_s" ADD CONSTRAINT "blp_sh_ts_s_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_sh_ts_s" ADD CONSTRAINT "blp_sh_ts_s_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_sh_scrls" ADD CONSTRAINT "blp_sh_scrls_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_sh_scrls" ADD CONSTRAINT "blp_sh_scrls_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_sh_shwcs" ADD CONSTRAINT "blp_sh_shwcs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_sh_shwcs" ADD CONSTRAINT "blp_sh_shwcs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_sh_bdgs" ADD CONSTRAINT "blp_sh_bdgs_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_sh_bdgs" ADD CONSTRAINT "blp_sh_bdgs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_service_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_video_poster_id_media_id_fk" FOREIGN KEY ("video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_video_logo_logo_id_media_id_fk" FOREIGN KEY ("video_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_top_badge_image_id_media_id_fk" FOREIGN KEY ("top_badge_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_bottom_badge_image_id_media_id_fk" FOREIGN KEY ("bottom_badge_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_bg_shape_id_media_id_fk" FOREIGN KEY ("bg_shape_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_co_branding_left_logo_logo_id_media_id_fk" FOREIGN KEY ("co_branding_left_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_co_branding_separator_logo_id_media_id_fk" FOREIGN KEY ("co_branding_separator_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_co_branding_right_logo_logo_id_media_id_fk" FOREIGN KEY ("co_branding_right_logo_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_service_hero" ADD CONSTRAINT "blp_b_service_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_bp_items" ADD CONSTRAINT "blp_bp_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_bp_items" ADD CONSTRAINT "blp_bp_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_brand_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_bp_titems" ADD CONSTRAINT "blp_bp_titems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_bp_tcats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_bp_tcats" ADD CONSTRAINT "blp_bp_tcats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_brand_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_b_brand_partners" ADD CONSTRAINT "blp_b_brand_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_tc_items" ADD CONSTRAINT "blp_tc_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_tc_items" ADD CONSTRAINT "blp_tc_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_tc_items" ADD CONSTRAINT "blp_tc_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_testimonials_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_b_testimonials_carousel" ADD CONSTRAINT "blp_b_testimonials_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_fa_apts" ADD CONSTRAINT "blp_fa_apts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_fa_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_fa_list" ADD CONSTRAINT "blp_fa_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_fa_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_fa_items" ADD CONSTRAINT "blp_fa_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_faq_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_b_faq_accordion" ADD CONSTRAINT "blp_b_faq_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_cb_blts" ADD CONSTRAINT "blp_cb_blts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp_b_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_b_cta_banner" ADD CONSTRAINT "blp_b_cta_banner_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_cta_banner" ADD CONSTRAINT "blp_b_cta_banner_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blp_b_cta_banner" ADD CONSTRAINT "blp_b_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp_seo_kw" ADD CONSTRAINT "blp_seo_kw_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blp"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blp" ADD CONSTRAINT "blp_seo_meta_image_id_media_id_fk" FOREIGN KEY ("seo_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nfp" ADD CONSTRAINT "nfp_illustration_image_id_media_id_fk" FOREIGN KEY ("illustration_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nfp" ADD CONSTRAINT "nfp_contact_phone_icon_id_media_id_fk" FOREIGN KEY ("contact_phone_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "nfp" ADD CONSTRAINT "nfp_contact_email_icon_id_media_id_fk" FOREIGN KEY ("contact_email_icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "documents_updated_at_idx" ON "documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "documents_filename_idx" ON "documents" USING btree ("filename");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "authors_avatar_idx" ON "authors" USING btree ("avatar_id");
  CREATE INDEX "authors_updated_at_idx" ON "authors" USING btree ("updated_at");
  CREATE INDEX "authors_created_at_idx" ON "authors" USING btree ("created_at");
  CREATE INDEX "test_tags_order_idx" ON "test_tags" USING btree ("_order");
  CREATE INDEX "test_tags_parent_id_idx" ON "test_tags" USING btree ("_parent_id");
  CREATE INDEX "testimonials_avatar_idx" ON "testimonials" USING btree ("avatar_id");
  CREATE INDEX "testimonials_portrait_idx" ON "testimonials" USING btree ("portrait_id");
  CREATE INDEX "testimonials_company_logo_idx" ON "testimonials" USING btree ("company_logo_id");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "posts_blocks_blog_heading_order_idx" ON "posts_blocks_blog_heading" USING btree ("_order");
  CREATE INDEX "posts_blocks_blog_heading_parent_id_idx" ON "posts_blocks_blog_heading" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_heading_path_idx" ON "posts_blocks_blog_heading" USING btree ("_path");
  CREATE INDEX "posts_blocks_blog_paragraph_order_idx" ON "posts_blocks_blog_paragraph" USING btree ("_order");
  CREATE INDEX "posts_blocks_blog_paragraph_parent_id_idx" ON "posts_blocks_blog_paragraph" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_paragraph_path_idx" ON "posts_blocks_blog_paragraph" USING btree ("_path");
  CREATE INDEX "bl_items_order_idx" ON "bl_items" USING btree ("_order");
  CREATE INDEX "bl_items_parent_id_idx" ON "bl_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_list_order_idx" ON "posts_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "posts_blocks_blog_list_parent_id_idx" ON "posts_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_list_path_idx" ON "posts_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "posts_blocks_blog_image_order_idx" ON "posts_blocks_blog_image" USING btree ("_order");
  CREATE INDEX "posts_blocks_blog_image_parent_id_idx" ON "posts_blocks_blog_image" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_image_path_idx" ON "posts_blocks_blog_image" USING btree ("_path");
  CREATE INDEX "posts_blocks_blog_image_image_idx" ON "posts_blocks_blog_image" USING btree ("image_id");
  CREATE INDEX "biwc_paras_order_idx" ON "biwc_paras" USING btree ("_order");
  CREATE INDEX "biwc_paras_parent_id_idx" ON "biwc_paras" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_image_with_content_order_idx" ON "posts_blocks_blog_image_with_content" USING btree ("_order");
  CREATE INDEX "posts_blocks_blog_image_with_content_parent_id_idx" ON "posts_blocks_blog_image_with_content" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_image_with_content_path_idx" ON "posts_blocks_blog_image_with_content" USING btree ("_path");
  CREATE INDEX "posts_blocks_blog_image_with_content_image_idx" ON "posts_blocks_blog_image_with_content" USING btree ("image_id");
  CREATE INDEX "bt_headers_order_idx" ON "bt_headers" USING btree ("_order");
  CREATE INDEX "bt_headers_parent_id_idx" ON "bt_headers" USING btree ("_parent_id");
  CREATE INDEX "btr_cells_order_idx" ON "btr_cells" USING btree ("_order");
  CREATE INDEX "btr_cells_parent_id_idx" ON "btr_cells" USING btree ("_parent_id");
  CREATE INDEX "bt_rows_order_idx" ON "bt_rows" USING btree ("_order");
  CREATE INDEX "bt_rows_parent_id_idx" ON "bt_rows" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_table_order_idx" ON "posts_blocks_blog_table" USING btree ("_order");
  CREATE INDEX "posts_blocks_blog_table_parent_id_idx" ON "posts_blocks_blog_table" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_table_path_idx" ON "posts_blocks_blog_table" USING btree ("_path");
  CREATE INDEX "posts_blocks_blog_divider_order_idx" ON "posts_blocks_blog_divider" USING btree ("_order");
  CREATE INDEX "posts_blocks_blog_divider_parent_id_idx" ON "posts_blocks_blog_divider" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_blog_divider_path_idx" ON "posts_blocks_blog_divider" USING btree ("_path");
  CREATE INDEX "p_toc_order_idx" ON "p_toc" USING btree ("_order");
  CREATE INDEX "p_toc_parent_id_idx" ON "p_toc" USING btree ("_parent_id");
  CREATE INDEX "p_faqs_order_idx" ON "p_faqs" USING btree ("_order");
  CREATE INDEX "p_faqs_parent_id_idx" ON "p_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_date_idx" ON "posts" USING btree ("date");
  CREATE INDEX "posts_featured_image_idx" ON "posts" USING btree ("featured_image_id");
  CREATE INDEX "posts_author_idx" ON "posts" USING btree ("author_id");
  CREATE INDEX "posts_seo_seo_meta_image_idx" ON "posts" USING btree ("seo_meta_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_categories_id_idx" ON "posts_rels" USING btree ("categories_id");
  CREATE INDEX "_posts_v_blocks_blog_heading_order_idx" ON "_posts_v_blocks_blog_heading" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_blog_heading_parent_id_idx" ON "_posts_v_blocks_blog_heading" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_heading_path_idx" ON "_posts_v_blocks_blog_heading" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_blog_paragraph_order_idx" ON "_posts_v_blocks_blog_paragraph" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_blog_paragraph_parent_id_idx" ON "_posts_v_blocks_blog_paragraph" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_paragraph_path_idx" ON "_posts_v_blocks_blog_paragraph" USING btree ("_path");
  CREATE INDEX "_bl_items_v_order_idx" ON "_bl_items_v" USING btree ("_order");
  CREATE INDEX "_bl_items_v_parent_id_idx" ON "_bl_items_v" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_list_order_idx" ON "_posts_v_blocks_blog_list" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_blog_list_parent_id_idx" ON "_posts_v_blocks_blog_list" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_list_path_idx" ON "_posts_v_blocks_blog_list" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_blog_image_order_idx" ON "_posts_v_blocks_blog_image" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_blog_image_parent_id_idx" ON "_posts_v_blocks_blog_image" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_image_path_idx" ON "_posts_v_blocks_blog_image" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_blog_image_image_idx" ON "_posts_v_blocks_blog_image" USING btree ("image_id");
  CREATE INDEX "_biwc_paras_v_order_idx" ON "_biwc_paras_v" USING btree ("_order");
  CREATE INDEX "_biwc_paras_v_parent_id_idx" ON "_biwc_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_image_with_content_order_idx" ON "_posts_v_blocks_blog_image_with_content" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_blog_image_with_content_parent_id_idx" ON "_posts_v_blocks_blog_image_with_content" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_image_with_content_path_idx" ON "_posts_v_blocks_blog_image_with_content" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_blog_image_with_content_image_idx" ON "_posts_v_blocks_blog_image_with_content" USING btree ("image_id");
  CREATE INDEX "_bt_headers_v_order_idx" ON "_bt_headers_v" USING btree ("_order");
  CREATE INDEX "_bt_headers_v_parent_id_idx" ON "_bt_headers_v" USING btree ("_parent_id");
  CREATE INDEX "_btr_cells_v_order_idx" ON "_btr_cells_v" USING btree ("_order");
  CREATE INDEX "_btr_cells_v_parent_id_idx" ON "_btr_cells_v" USING btree ("_parent_id");
  CREATE INDEX "_bt_rows_v_order_idx" ON "_bt_rows_v" USING btree ("_order");
  CREATE INDEX "_bt_rows_v_parent_id_idx" ON "_bt_rows_v" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_table_order_idx" ON "_posts_v_blocks_blog_table" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_blog_table_parent_id_idx" ON "_posts_v_blocks_blog_table" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_table_path_idx" ON "_posts_v_blocks_blog_table" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_blog_divider_order_idx" ON "_posts_v_blocks_blog_divider" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_blog_divider_parent_id_idx" ON "_posts_v_blocks_blog_divider" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_blog_divider_path_idx" ON "_posts_v_blocks_blog_divider" USING btree ("_path");
  CREATE INDEX "_p_toc_v_order_idx" ON "_p_toc_v" USING btree ("_order");
  CREATE INDEX "_p_toc_v_parent_id_idx" ON "_p_toc_v" USING btree ("_parent_id");
  CREATE INDEX "_p_faqs_v_order_idx" ON "_p_faqs_v" USING btree ("_order");
  CREATE INDEX "_p_faqs_v_parent_id_idx" ON "_p_faqs_v" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_date_idx" ON "_posts_v" USING btree ("version_date");
  CREATE INDEX "_posts_v_version_version_featured_image_idx" ON "_posts_v" USING btree ("version_featured_image_id");
  CREATE INDEX "_posts_v_version_version_author_idx" ON "_posts_v" USING btree ("version_author_id");
  CREATE INDEX "_posts_v_version_seo_version_seo_meta_image_idx" ON "_posts_v" USING btree ("version_seo_meta_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_categories_id_idx" ON "_posts_v_rels" USING btree ("categories_id");
  CREATE INDEX "cs_hero_eb_order_idx" ON "cs_hero_eb" USING btree ("_order");
  CREATE INDEX "cs_hero_eb_parent_id_idx" ON "cs_hero_eb" USING btree ("_parent_id");
  CREATE INDEX "cs_arch_tags_order_idx" ON "cs_arch_tags" USING btree ("_order");
  CREATE INDEX "cs_arch_tags_parent_id_idx" ON "cs_arch_tags" USING btree ("_parent_id");
  CREATE INDEX "cs_km_items_order_idx" ON "cs_km_items" USING btree ("_order");
  CREATE INDEX "cs_km_items_parent_id_idx" ON "cs_km_items" USING btree ("_parent_id");
  CREATE INDEX "cs_ch_items_order_idx" ON "cs_ch_items" USING btree ("_order");
  CREATE INDEX "cs_ch_items_parent_id_idx" ON "cs_ch_items" USING btree ("_parent_id");
  CREATE INDEX "cs_sol_items_order_idx" ON "cs_sol_items" USING btree ("_order");
  CREATE INDEX "cs_sol_items_parent_id_idx" ON "cs_sol_items" USING btree ("_parent_id");
  CREATE INDEX "cs_pa_nodes_order_idx" ON "cs_pa_nodes" USING btree ("_order");
  CREATE INDEX "cs_pa_nodes_parent_id_idx" ON "cs_pa_nodes" USING btree ("_parent_id");
  CREATE INDEX "cs_pa_rows_order_idx" ON "cs_pa_rows" USING btree ("_order");
  CREATE INDEX "cs_pa_rows_parent_id_idx" ON "cs_pa_rows" USING btree ("_parent_id");
  CREATE INDEX "cs_kft_hdrs_order_idx" ON "cs_kft_hdrs" USING btree ("_order");
  CREATE INDEX "cs_kft_hdrs_parent_id_idx" ON "cs_kft_hdrs" USING btree ("_parent_id");
  CREATE INDEX "cs_kft_cells_order_idx" ON "cs_kft_cells" USING btree ("_order");
  CREATE INDEX "cs_kft_cells_parent_id_idx" ON "cs_kft_cells" USING btree ("_parent_id");
  CREATE INDEX "cs_kft_rows_order_idx" ON "cs_kft_rows" USING btree ("_order");
  CREATE INDEX "cs_kft_rows_parent_id_idx" ON "cs_kft_rows" USING btree ("_parent_id");
  CREATE INDEX "cs_kf_items_order_idx" ON "cs_kf_items" USING btree ("_order");
  CREATE INDEX "cs_kf_items_parent_id_idx" ON "cs_kf_items" USING btree ("_parent_id");
  CREATE INDEX "cs_ps_lrows_order_idx" ON "cs_ps_lrows" USING btree ("_order");
  CREATE INDEX "cs_ps_lrows_parent_id_idx" ON "cs_ps_lrows" USING btree ("_parent_id");
  CREATE INDEX "cs_ps_ritems_order_idx" ON "cs_ps_ritems" USING btree ("_order");
  CREATE INDEX "cs_ps_ritems_parent_id_idx" ON "cs_ps_ritems" USING btree ("_parent_id");
  CREATE INDEX "cs_mr_items_order_idx" ON "cs_mr_items" USING btree ("_order");
  CREATE INDEX "cs_mr_items_parent_id_idx" ON "cs_mr_items" USING btree ("_parent_id");
  CREATE INDEX "cs_tp_chips_order_idx" ON "cs_tp_chips" USING btree ("_order");
  CREATE INDEX "cs_tp_chips_parent_id_idx" ON "cs_tp_chips" USING btree ("_parent_id");
  CREATE INDEX "cs_tp_steps_order_idx" ON "cs_tp_steps" USING btree ("_order");
  CREATE INDEX "cs_tp_steps_parent_id_idx" ON "cs_tp_steps" USING btree ("_parent_id");
  CREATE INDEX "cs_pd_items_order_idx" ON "cs_pd_items" USING btree ("_order");
  CREATE INDEX "cs_pd_items_parent_id_idx" ON "cs_pd_items" USING btree ("_parent_id");
  CREATE INDEX "cs_pt_paras_order_idx" ON "cs_pt_paras" USING btree ("_order");
  CREATE INDEX "cs_pt_paras_parent_id_idx" ON "cs_pt_paras" USING btree ("_parent_id");
  CREATE INDEX "cs_csi_items_order_idx" ON "cs_csi_items" USING btree ("_order");
  CREATE INDEX "cs_csi_items_parent_id_idx" ON "cs_csi_items" USING btree ("_parent_id");
  CREATE INDEX "cs_cst_items_order_idx" ON "cs_cst_items" USING btree ("_order");
  CREATE INDEX "cs_cst_items_parent_id_idx" ON "cs_cst_items" USING btree ("_parent_id");
  CREATE INDEX "cs_custom_secs_order_idx" ON "cs_custom_secs" USING btree ("_order");
  CREATE INDEX "cs_custom_secs_parent_id_idx" ON "cs_custom_secs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "case_studies_slug_idx" ON "case_studies" USING btree ("slug");
  CREATE INDEX "case_studies_hero_image_idx" ON "case_studies" USING btree ("hero_image_id");
  CREATE INDEX "case_studies_showcase_top_showcase_top_desktop_image_idx" ON "case_studies" USING btree ("showcase_top_desktop_image_id");
  CREATE INDEX "case_studies_showcase_top_showcase_top_mobile_image_idx" ON "case_studies" USING btree ("showcase_top_mobile_image_id");
  CREATE INDEX "case_studies_showcase_bottom_showcase_bottom_desktop_ima_idx" ON "case_studies" USING btree ("showcase_bottom_desktop_image_id");
  CREATE INDEX "case_studies_showcase_bottom_showcase_bottom_mobile_imag_idx" ON "case_studies" USING btree ("showcase_bottom_mobile_image_id");
  CREATE INDEX "case_studies_testimonial_idx" ON "case_studies" USING btree ("testimonial_id");
  CREATE INDEX "case_studies_seo_seo_meta_image_idx" ON "case_studies" USING btree ("seo_meta_image_id");
  CREATE INDEX "case_studies_updated_at_idx" ON "case_studies" USING btree ("updated_at");
  CREATE INDEX "case_studies_created_at_idx" ON "case_studies" USING btree ("created_at");
  CREATE INDEX "case_studies__status_idx" ON "case_studies" USING btree ("_status");
  CREATE INDEX "case_studies_rels_order_idx" ON "case_studies_rels" USING btree ("order");
  CREATE INDEX "case_studies_rels_parent_idx" ON "case_studies_rels" USING btree ("parent_id");
  CREATE INDEX "case_studies_rels_path_idx" ON "case_studies_rels" USING btree ("path");
  CREATE INDEX "case_studies_rels_case_studies_id_idx" ON "case_studies_rels" USING btree ("case_studies_id");
  CREATE INDEX "_cs_hero_eb_v_order_idx" ON "_cs_hero_eb_v" USING btree ("_order");
  CREATE INDEX "_cs_hero_eb_v_parent_id_idx" ON "_cs_hero_eb_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_arch_tags_v_order_idx" ON "_cs_arch_tags_v" USING btree ("_order");
  CREATE INDEX "_cs_arch_tags_v_parent_id_idx" ON "_cs_arch_tags_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_km_items_v_order_idx" ON "_cs_km_items_v" USING btree ("_order");
  CREATE INDEX "_cs_km_items_v_parent_id_idx" ON "_cs_km_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_ch_items_v_order_idx" ON "_cs_ch_items_v" USING btree ("_order");
  CREATE INDEX "_cs_ch_items_v_parent_id_idx" ON "_cs_ch_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_sol_items_v_order_idx" ON "_cs_sol_items_v" USING btree ("_order");
  CREATE INDEX "_cs_sol_items_v_parent_id_idx" ON "_cs_sol_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_pa_nodes_v_order_idx" ON "_cs_pa_nodes_v" USING btree ("_order");
  CREATE INDEX "_cs_pa_nodes_v_parent_id_idx" ON "_cs_pa_nodes_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_pa_rows_v_order_idx" ON "_cs_pa_rows_v" USING btree ("_order");
  CREATE INDEX "_cs_pa_rows_v_parent_id_idx" ON "_cs_pa_rows_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_kft_hdrs_v_order_idx" ON "_cs_kft_hdrs_v" USING btree ("_order");
  CREATE INDEX "_cs_kft_hdrs_v_parent_id_idx" ON "_cs_kft_hdrs_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_kft_cells_v_order_idx" ON "_cs_kft_cells_v" USING btree ("_order");
  CREATE INDEX "_cs_kft_cells_v_parent_id_idx" ON "_cs_kft_cells_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_kft_rows_v_order_idx" ON "_cs_kft_rows_v" USING btree ("_order");
  CREATE INDEX "_cs_kft_rows_v_parent_id_idx" ON "_cs_kft_rows_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_kf_items_v_order_idx" ON "_cs_kf_items_v" USING btree ("_order");
  CREATE INDEX "_cs_kf_items_v_parent_id_idx" ON "_cs_kf_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_ps_lrows_v_order_idx" ON "_cs_ps_lrows_v" USING btree ("_order");
  CREATE INDEX "_cs_ps_lrows_v_parent_id_idx" ON "_cs_ps_lrows_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_ps_ritems_v_order_idx" ON "_cs_ps_ritems_v" USING btree ("_order");
  CREATE INDEX "_cs_ps_ritems_v_parent_id_idx" ON "_cs_ps_ritems_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_mr_items_v_order_idx" ON "_cs_mr_items_v" USING btree ("_order");
  CREATE INDEX "_cs_mr_items_v_parent_id_idx" ON "_cs_mr_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_tp_chips_v_order_idx" ON "_cs_tp_chips_v" USING btree ("_order");
  CREATE INDEX "_cs_tp_chips_v_parent_id_idx" ON "_cs_tp_chips_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_tp_steps_v_order_idx" ON "_cs_tp_steps_v" USING btree ("_order");
  CREATE INDEX "_cs_tp_steps_v_parent_id_idx" ON "_cs_tp_steps_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_pd_items_v_order_idx" ON "_cs_pd_items_v" USING btree ("_order");
  CREATE INDEX "_cs_pd_items_v_parent_id_idx" ON "_cs_pd_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_pt_paras_v_order_idx" ON "_cs_pt_paras_v" USING btree ("_order");
  CREATE INDEX "_cs_pt_paras_v_parent_id_idx" ON "_cs_pt_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_csi_items_v_order_idx" ON "_cs_csi_items_v" USING btree ("_order");
  CREATE INDEX "_cs_csi_items_v_parent_id_idx" ON "_cs_csi_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_cst_items_v_order_idx" ON "_cs_cst_items_v" USING btree ("_order");
  CREATE INDEX "_cs_cst_items_v_parent_id_idx" ON "_cs_cst_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cs_custom_secs_v_order_idx" ON "_cs_custom_secs_v" USING btree ("_order");
  CREATE INDEX "_cs_custom_secs_v_parent_id_idx" ON "_cs_custom_secs_v" USING btree ("_parent_id");
  CREATE INDEX "_case_studies_v_parent_idx" ON "_case_studies_v" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_version_version_slug_idx" ON "_case_studies_v" USING btree ("version_slug");
  CREATE INDEX "_case_studies_v_version_version_hero_image_idx" ON "_case_studies_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_case_studies_v_version_showcase_top_version_showcase_to_idx" ON "_case_studies_v" USING btree ("version_showcase_top_desktop_image_id");
  CREATE INDEX "_case_studies_v_version_showcase_top_version_showcase__1_idx" ON "_case_studies_v" USING btree ("version_showcase_top_mobile_image_id");
  CREATE INDEX "_case_studies_v_version_showcase_bottom_version_showcase_idx" ON "_case_studies_v" USING btree ("version_showcase_bottom_desktop_image_id");
  CREATE INDEX "_case_studies_v_version_showcase_bottom_version_showca_1_idx" ON "_case_studies_v" USING btree ("version_showcase_bottom_mobile_image_id");
  CREATE INDEX "_case_studies_v_version_version_testimonial_idx" ON "_case_studies_v" USING btree ("version_testimonial_id");
  CREATE INDEX "_case_studies_v_version_seo_version_seo_meta_image_idx" ON "_case_studies_v" USING btree ("version_seo_meta_image_id");
  CREATE INDEX "_case_studies_v_version_version_updated_at_idx" ON "_case_studies_v" USING btree ("version_updated_at");
  CREATE INDEX "_case_studies_v_version_version_created_at_idx" ON "_case_studies_v" USING btree ("version_created_at");
  CREATE INDEX "_case_studies_v_version_version__status_idx" ON "_case_studies_v" USING btree ("version__status");
  CREATE INDEX "_case_studies_v_created_at_idx" ON "_case_studies_v" USING btree ("created_at");
  CREATE INDEX "_case_studies_v_updated_at_idx" ON "_case_studies_v" USING btree ("updated_at");
  CREATE INDEX "_case_studies_v_latest_idx" ON "_case_studies_v" USING btree ("latest");
  CREATE INDEX "_case_studies_v_rels_order_idx" ON "_case_studies_v_rels" USING btree ("order");
  CREATE INDEX "_case_studies_v_rels_parent_idx" ON "_case_studies_v_rels" USING btree ("parent_id");
  CREATE INDEX "_case_studies_v_rels_path_idx" ON "_case_studies_v_rels" USING btree ("path");
  CREATE INDEX "_case_studies_v_rels_case_studies_id_idx" ON "_case_studies_v_rels" USING btree ("case_studies_id");
  CREATE INDEX "sh_eb_order_idx" ON "sh_eb" USING btree ("_order");
  CREATE INDEX "sh_eb_parent_id_idx" ON "sh_eb" USING btree ("_parent_id");
  CREATE INDEX "sh_paras_order_idx" ON "sh_paras" USING btree ("_order");
  CREATE INDEX "sh_paras_parent_id_idx" ON "sh_paras" USING btree ("_parent_id");
  CREATE INDEX "sh_hl_order_idx" ON "sh_hl" USING btree ("_order");
  CREATE INDEX "sh_hl_parent_id_idx" ON "sh_hl" USING btree ("_parent_id");
  CREATE INDEX "sh_pkgs_order_idx" ON "sh_pkgs" USING btree ("_order");
  CREATE INDEX "sh_pkgs_parent_id_idx" ON "sh_pkgs" USING btree ("_parent_id");
  CREATE INDEX "sh_stats_order_idx" ON "sh_stats" USING btree ("_order");
  CREATE INDEX "sh_stats_parent_id_idx" ON "sh_stats" USING btree ("_parent_id");
  CREATE INDEX "sh_ts_s_order_idx" ON "sh_ts_s" USING btree ("_order");
  CREATE INDEX "sh_ts_s_parent_id_idx" ON "sh_ts_s" USING btree ("_parent_id");
  CREATE INDEX "sh_ts_s_image_idx" ON "sh_ts_s" USING btree ("image_id");
  CREATE INDEX "sh_scrls_order_idx" ON "sh_scrls" USING btree ("_order");
  CREATE INDEX "sh_scrls_parent_id_idx" ON "sh_scrls" USING btree ("_parent_id");
  CREATE INDEX "sh_scrls_image_idx" ON "sh_scrls" USING btree ("image_id");
  CREATE INDEX "sh_shwcs_order_idx" ON "sh_shwcs" USING btree ("_order");
  CREATE INDEX "sh_shwcs_parent_id_idx" ON "sh_shwcs" USING btree ("_parent_id");
  CREATE INDEX "sh_shwcs_image_idx" ON "sh_shwcs" USING btree ("image_id");
  CREATE INDEX "sh_bdgs_order_idx" ON "sh_bdgs" USING btree ("_order");
  CREATE INDEX "sh_bdgs_parent_id_idx" ON "sh_bdgs" USING btree ("_parent_id");
  CREATE INDEX "sh_bdgs_logo_idx" ON "sh_bdgs" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_service_hero_order_idx" ON "pages_blocks_service_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_service_hero_parent_id_idx" ON "pages_blocks_service_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_service_hero_path_idx" ON "pages_blocks_service_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_service_hero_video_idx" ON "pages_blocks_service_hero" USING btree ("video_id");
  CREATE INDEX "pages_blocks_service_hero_video_poster_idx" ON "pages_blocks_service_hero" USING btree ("video_poster_id");
  CREATE INDEX "pages_blocks_service_hero_video_logo_video_logo_logo_idx" ON "pages_blocks_service_hero" USING btree ("video_logo_logo_id");
  CREATE INDEX "pages_blocks_service_hero_image_idx" ON "pages_blocks_service_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_service_hero_top_badge_top_badge_image_idx" ON "pages_blocks_service_hero" USING btree ("top_badge_image_id");
  CREATE INDEX "pages_blocks_service_hero_bottom_badge_bottom_badge_imag_idx" ON "pages_blocks_service_hero" USING btree ("bottom_badge_image_id");
  CREATE INDEX "pages_blocks_service_hero_bg_shape_idx" ON "pages_blocks_service_hero" USING btree ("bg_shape_id");
  CREATE INDEX "pages_blocks_service_hero_co_branding_left_logo_co_brand_idx" ON "pages_blocks_service_hero" USING btree ("co_branding_left_logo_logo_id");
  CREATE INDEX "pages_blocks_service_hero_co_branding_separator_co_brand_idx" ON "pages_blocks_service_hero" USING btree ("co_branding_separator_logo_id");
  CREATE INDEX "pages_blocks_service_hero_co_branding_right_logo_co_bran_idx" ON "pages_blocks_service_hero" USING btree ("co_branding_right_logo_logo_id");
  CREATE INDEX "bp_items_order_idx" ON "bp_items" USING btree ("_order");
  CREATE INDEX "bp_items_parent_id_idx" ON "bp_items" USING btree ("_parent_id");
  CREATE INDEX "bp_items_logo_idx" ON "bp_items" USING btree ("logo_id");
  CREATE INDEX "bp_titems_order_idx" ON "bp_titems" USING btree ("_order");
  CREATE INDEX "bp_titems_parent_id_idx" ON "bp_titems" USING btree ("_parent_id");
  CREATE INDEX "bp_tcats_order_idx" ON "bp_tcats" USING btree ("_order");
  CREATE INDEX "bp_tcats_parent_id_idx" ON "bp_tcats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_brand_partners_order_idx" ON "pages_blocks_brand_partners" USING btree ("_order");
  CREATE INDEX "pages_blocks_brand_partners_parent_id_idx" ON "pages_blocks_brand_partners" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_brand_partners_path_idx" ON "pages_blocks_brand_partners" USING btree ("_path");
  CREATE INDEX "fa_apts_order_idx" ON "fa_apts" USING btree ("_order");
  CREATE INDEX "fa_apts_parent_id_idx" ON "fa_apts" USING btree ("_parent_id");
  CREATE INDEX "fa_list_order_idx" ON "fa_list" USING btree ("_order");
  CREATE INDEX "fa_list_parent_id_idx" ON "fa_list" USING btree ("_parent_id");
  CREATE INDEX "fa_items_order_idx" ON "fa_items" USING btree ("_order");
  CREATE INDEX "fa_items_parent_id_idx" ON "fa_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_accordion_order_idx" ON "pages_blocks_faq_accordion" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_accordion_parent_id_idx" ON "pages_blocks_faq_accordion" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_accordion_path_idx" ON "pages_blocks_faq_accordion" USING btree ("_path");
  CREATE INDEX "cb_blts_order_idx" ON "cb_blts" USING btree ("_order");
  CREATE INDEX "cb_blts_parent_id_idx" ON "cb_blts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_order_idx" ON "pages_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_banner_parent_id_idx" ON "pages_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_path_idx" ON "pages_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_banner_background_image_idx" ON "pages_blocks_cta_banner" USING btree ("background_image_id");
  CREATE INDEX "pages_blocks_cta_banner_image_idx" ON "pages_blocks_cta_banner" USING btree ("image_id");
  CREATE INDEX "tc_items_order_idx" ON "tc_items" USING btree ("_order");
  CREATE INDEX "tc_items_parent_id_idx" ON "tc_items" USING btree ("_parent_id");
  CREATE INDEX "tc_items_image_idx" ON "tc_items" USING btree ("image_id");
  CREATE INDEX "tc_items_logo_idx" ON "tc_items" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_testimonials_carousel_order_idx" ON "pages_blocks_testimonials_carousel" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_carousel_parent_id_idx" ON "pages_blocks_testimonials_carousel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_carousel_path_idx" ON "pages_blocks_testimonials_carousel" USING btree ("_path");
  CREATE INDEX "sg_pills_order_idx" ON "sg_pills" USING btree ("_order");
  CREATE INDEX "sg_pills_parent_id_idx" ON "sg_pills" USING btree ("_parent_id");
  CREATE INDEX "sg_blts_order_idx" ON "sg_blts" USING btree ("_order");
  CREATE INDEX "sg_blts_parent_id_idx" ON "sg_blts" USING btree ("_parent_id");
  CREATE INDEX "sg_items_order_idx" ON "sg_items" USING btree ("_order");
  CREATE INDEX "sg_items_parent_id_idx" ON "sg_items" USING btree ("_parent_id");
  CREATE INDEX "sg_items_icon_idx" ON "sg_items" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_services_grid_order_idx" ON "pages_blocks_services_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_grid_parent_id_idx" ON "pages_blocks_services_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_grid_path_idx" ON "pages_blocks_services_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_services_grid_image_idx" ON "pages_blocks_services_grid" USING btree ("image_id");
  CREATE INDEX "ps_items_order_idx" ON "ps_items" USING btree ("_order");
  CREATE INDEX "ps_items_parent_id_idx" ON "ps_items" USING btree ("_parent_id");
  CREATE INDEX "ps_items_image_idx" ON "ps_items" USING btree ("image_id");
  CREATE INDEX "ps_items_platform_mark_platform_mark_image_idx" ON "ps_items" USING btree ("platform_mark_image_id");
  CREATE INDEX "pages_blocks_portfolio_showcase_order_idx" ON "pages_blocks_portfolio_showcase" USING btree ("_order");
  CREATE INDEX "pages_blocks_portfolio_showcase_parent_id_idx" ON "pages_blocks_portfolio_showcase" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_portfolio_showcase_path_idx" ON "pages_blocks_portfolio_showcase" USING btree ("_path");
  CREATE INDEX "pages_blocks_portfolio_showcase_platform_mark_platform_m_idx" ON "pages_blocks_portfolio_showcase" USING btree ("platform_mark_image_id");
  CREATE INDEX "pr_paras_order_idx" ON "pr_paras" USING btree ("_order");
  CREATE INDEX "pr_paras_parent_id_idx" ON "pr_paras" USING btree ("_parent_id");
  CREATE INDEX "pr_cntrs_order_idx" ON "pr_cntrs" USING btree ("_order");
  CREATE INDEX "pr_cntrs_parent_id_idx" ON "pr_cntrs" USING btree ("_parent_id");
  CREATE INDEX "pr_boxes_order_idx" ON "pr_boxes" USING btree ("_order");
  CREATE INDEX "pr_boxes_parent_id_idx" ON "pr_boxes" USING btree ("_parent_id");
  CREATE INDEX "pr_boxes_icon_idx" ON "pr_boxes" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_proof_stats_order_idx" ON "pages_blocks_proof_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_proof_stats_parent_id_idx" ON "pages_blocks_proof_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_proof_stats_path_idx" ON "pages_blocks_proof_stats" USING btree ("_path");
  CREATE INDEX "pages_blocks_proof_stats_partner_logo_idx" ON "pages_blocks_proof_stats" USING btree ("partner_logo_id");
  CREATE INDEX "pt_blts_order_idx" ON "pt_blts" USING btree ("_order");
  CREATE INDEX "pt_blts_parent_id_idx" ON "pt_blts" USING btree ("_parent_id");
  CREATE INDEX "pt_steps_order_idx" ON "pt_steps" USING btree ("_order");
  CREATE INDEX "pt_steps_parent_id_idx" ON "pt_steps" USING btree ("_parent_id");
  CREATE INDEX "pt_steps_icon_idx" ON "pt_steps" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_process_timeline_order_idx" ON "pages_blocks_process_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_process_timeline_parent_id_idx" ON "pages_blocks_process_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_process_timeline_path_idx" ON "pages_blocks_process_timeline" USING btree ("_path");
  CREATE INDEX "pr_pln_b_order_idx" ON "pr_pln_b" USING btree ("_order");
  CREATE INDEX "pr_pln_b_parent_id_idx" ON "pr_pln_b" USING btree ("_parent_id");
  CREATE INDEX "pr_plans_order_idx" ON "pr_plans" USING btree ("_order");
  CREATE INDEX "pr_plans_parent_id_idx" ON "pr_plans" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_table_order_idx" ON "pages_blocks_pricing_table" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_table_parent_id_idx" ON "pages_blocks_pricing_table" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_table_path_idx" ON "pages_blocks_pricing_table" USING btree ("_path");
  CREATE INDEX "tb_paras_order_idx" ON "tb_paras" USING btree ("_order");
  CREATE INDEX "tb_paras_parent_id_idx" ON "tb_paras" USING btree ("_parent_id");
  CREATE INDEX "tb_items_order_idx" ON "tb_items" USING btree ("_order");
  CREATE INDEX "tb_items_parent_id_idx" ON "tb_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_box_order_idx" ON "pages_blocks_text_box" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_box_parent_id_idx" ON "pages_blocks_text_box" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_box_path_idx" ON "pages_blocks_text_box" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_order_idx" ON "pages_blocks_form_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_block_parent_id_idx" ON "pages_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_block_path_idx" ON "pages_blocks_form_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_form_idx" ON "pages_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "cnt_ql_order_idx" ON "cnt_ql" USING btree ("_order");
  CREATE INDEX "cnt_ql_parent_id_idx" ON "cnt_ql" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_hero_order_idx" ON "pages_blocks_contact_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_hero_parent_id_idx" ON "pages_blocks_contact_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_hero_path_idx" ON "pages_blocks_contact_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_form_order_idx" ON "pages_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_parent_id_idx" ON "pages_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_path_idx" ON "pages_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_form_form_idx" ON "pages_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "cnt_offices_order_idx" ON "cnt_offices" USING btree ("_order");
  CREATE INDEX "cnt_offices_parent_id_idx" ON "cnt_offices" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_offices_order_idx" ON "pages_blocks_contact_offices" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_offices_parent_id_idx" ON "pages_blocks_contact_offices" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_offices_path_idx" ON "pages_blocks_contact_offices" USING btree ("_path");
  CREATE INDEX "cd_soc_order_idx" ON "cd_soc" USING btree ("_order");
  CREATE INDEX "cd_soc_parent_id_idx" ON "cd_soc" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_details_order_idx" ON "pages_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_details_parent_id_idx" ON "pages_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_details_path_idx" ON "pages_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "rq_cnts_order_idx" ON "rq_cnts" USING btree ("_order");
  CREATE INDEX "rq_cnts_parent_id_idx" ON "rq_cnts" USING btree ("_parent_id");
  CREATE INDEX "rq_bdgs_order_idx" ON "rq_bdgs" USING btree ("_order");
  CREATE INDEX "rq_bdgs_parent_id_idx" ON "rq_bdgs" USING btree ("_parent_id");
  CREATE INDEX "rq_bdgs_logo_idx" ON "rq_bdgs" USING btree ("logo_id");
  CREATE INDEX "rq_tests_order_idx" ON "rq_tests" USING btree ("_order");
  CREATE INDEX "rq_tests_parent_id_idx" ON "rq_tests" USING btree ("_parent_id");
  CREATE INDEX "rq_tests_avatar_idx" ON "rq_tests" USING btree ("avatar_id");
  CREATE INDEX "rq_bopts_order_idx" ON "rq_bopts" USING btree ("_order");
  CREATE INDEX "rq_bopts_parent_id_idx" ON "rq_bopts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_request_quote_hero_order_idx" ON "pages_blocks_request_quote_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_request_quote_hero_parent_id_idx" ON "pages_blocks_request_quote_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_request_quote_hero_path_idx" ON "pages_blocks_request_quote_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_request_quote_hero_form_idx" ON "pages_blocks_request_quote_hero" USING btree ("form_id");
  CREATE INDEX "pages_blocks_career_apply_order_idx" ON "pages_blocks_career_apply" USING btree ("_order");
  CREATE INDEX "pages_blocks_career_apply_parent_id_idx" ON "pages_blocks_career_apply" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_career_apply_path_idx" ON "pages_blocks_career_apply" USING btree ("_path");
  CREATE INDEX "pages_blocks_career_apply_form_idx" ON "pages_blocks_career_apply" USING btree ("form_id");
  CREATE INDEX "at_miles_order_idx" ON "at_miles" USING btree ("_order");
  CREATE INDEX "at_miles_parent_id_idx" ON "at_miles" USING btree ("_parent_id");
  CREATE INDEX "at_miles_image_idx" ON "at_miles" USING btree ("image_id");
  CREATE INDEX "pages_blocks_about_timeline_order_idx" ON "pages_blocks_about_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_timeline_parent_id_idx" ON "pages_blocks_about_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_timeline_path_idx" ON "pages_blocks_about_timeline" USING btree ("_path");
  CREATE INDEX "af_items_order_idx" ON "af_items" USING btree ("_order");
  CREATE INDEX "af_items_parent_id_idx" ON "af_items" USING btree ("_parent_id");
  CREATE INDEX "af_items_image_idx" ON "af_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_about_founders_order_idx" ON "pages_blocks_about_founders" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_founders_parent_id_idx" ON "pages_blocks_about_founders" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_founders_path_idx" ON "pages_blocks_about_founders" USING btree ("_path");
  CREATE INDEX "lg_imgs_order_idx" ON "lg_imgs" USING btree ("_order");
  CREATE INDEX "lg_imgs_parent_id_idx" ON "lg_imgs" USING btree ("_parent_id");
  CREATE INDEX "lg_imgs_image_idx" ON "lg_imgs" USING btree ("image_id");
  CREATE INDEX "pages_blocks_life_gallery_order_idx" ON "pages_blocks_life_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_life_gallery_parent_id_idx" ON "pages_blocks_life_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_life_gallery_path_idx" ON "pages_blocks_life_gallery" USING btree ("_path");
  CREATE INDEX "owp_flts_order_idx" ON "owp_flts" USING btree ("_order");
  CREATE INDEX "owp_flts_parent_id_idx" ON "owp_flts" USING btree ("_parent_id");
  CREATE INDEX "owp_alinks_order_idx" ON "owp_alinks" USING btree ("_order");
  CREATE INDEX "owp_alinks_parent_id_idx" ON "owp_alinks" USING btree ("_parent_id");
  CREATE INDEX "owp_alinks_icon_idx" ON "owp_alinks" USING btree ("icon_id");
  CREATE INDEX "owp_projs_order_idx" ON "owp_projs" USING btree ("_order");
  CREATE INDEX "owp_projs_parent_id_idx" ON "owp_projs" USING btree ("_parent_id");
  CREATE INDEX "owp_projs_image_idx" ON "owp_projs" USING btree ("image_id");
  CREATE INDEX "owp_projs_platform_mark_platform_mark_image_idx" ON "owp_projs" USING btree ("platform_mark_image_id");
  CREATE INDEX "pages_blocks_our_work_projects_order_idx" ON "pages_blocks_our_work_projects" USING btree ("_order");
  CREATE INDEX "pages_blocks_our_work_projects_parent_id_idx" ON "pages_blocks_our_work_projects" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_our_work_projects_path_idx" ON "pages_blocks_our_work_projects" USING btree ("_path");
  CREATE INDEX "hc_pts_order_idx" ON "hc_pts" USING btree ("_order");
  CREATE INDEX "hc_pts_parent_id_idx" ON "hc_pts" USING btree ("_parent_id");
  CREATE INDEX "hc_items_order_idx" ON "hc_items" USING btree ("_order");
  CREATE INDEX "hc_items_parent_id_idx" ON "hc_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hours_comparison_order_idx" ON "pages_blocks_hours_comparison" USING btree ("_order");
  CREATE INDEX "pages_blocks_hours_comparison_parent_id_idx" ON "pages_blocks_hours_comparison" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hours_comparison_path_idx" ON "pages_blocks_hours_comparison" USING btree ("_path");
  CREATE INDEX "cb_items_order_idx" ON "cb_items" USING btree ("_order");
  CREATE INDEX "cb_items_parent_id_idx" ON "cb_items" USING btree ("_parent_id");
  CREATE INDEX "cb_items_icon_idx" ON "cb_items" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_cro_barriers_order_idx" ON "pages_blocks_cro_barriers" USING btree ("_order");
  CREATE INDEX "pages_blocks_cro_barriers_parent_id_idx" ON "pages_blocks_cro_barriers" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cro_barriers_path_idx" ON "pages_blocks_cro_barriers" USING btree ("_path");
  CREATE INDEX "ef_items_order_idx" ON "ef_items" USING btree ("_order");
  CREATE INDEX "ef_items_parent_id_idx" ON "ef_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_evaluation_framework_order_idx" ON "pages_blocks_evaluation_framework" USING btree ("_order");
  CREATE INDEX "pages_blocks_evaluation_framework_parent_id_idx" ON "pages_blocks_evaluation_framework" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_evaluation_framework_path_idx" ON "pages_blocks_evaluation_framework" USING btree ("_path");
  CREATE INDEX "wld_cols_order_idx" ON "wld_cols" USING btree ("_order");
  CREATE INDEX "wld_cols_parent_id_idx" ON "wld_cols" USING btree ("_parent_id");
  CREATE INDEX "wld_rows_order_idx" ON "wld_rows" USING btree ("_order");
  CREATE INDEX "wld_rows_parent_id_idx" ON "wld_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_white_label_delivery_order_idx" ON "pages_blocks_white_label_delivery" USING btree ("_order");
  CREATE INDEX "pages_blocks_white_label_delivery_parent_id_idx" ON "pages_blocks_white_label_delivery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_white_label_delivery_path_idx" ON "pages_blocks_white_label_delivery" USING btree ("_path");
  CREATE INDEX "ba_pts_order_idx" ON "ba_pts" USING btree ("_order");
  CREATE INDEX "ba_pts_parent_id_idx" ON "ba_pts" USING btree ("_parent_id");
  CREATE INDEX "ba_apps_order_idx" ON "ba_apps" USING btree ("_order");
  CREATE INDEX "ba_apps_parent_id_idx" ON "ba_apps" USING btree ("_parent_id");
  CREATE INDEX "ba_prfs_order_idx" ON "ba_prfs" USING btree ("_order");
  CREATE INDEX "ba_prfs_parent_id_idx" ON "ba_prfs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_b2b_architecture_order_idx" ON "pages_blocks_b2b_architecture" USING btree ("_order");
  CREATE INDEX "pages_blocks_b2b_architecture_parent_id_idx" ON "pages_blocks_b2b_architecture" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_b2b_architecture_path_idx" ON "pages_blocks_b2b_architecture" USING btree ("_path");
  CREATE INDEX "rh_pts_order_idx" ON "rh_pts" USING btree ("_order");
  CREATE INDEX "rh_pts_parent_id_idx" ON "rh_pts" USING btree ("_parent_id");
  CREATE INDEX "rh_clnks_order_idx" ON "rh_clnks" USING btree ("_order");
  CREATE INDEX "rh_clnks_parent_id_idx" ON "rh_clnks" USING btree ("_parent_id");
  CREATE INDEX "rh_cats_order_idx" ON "rh_cats" USING btree ("_order");
  CREATE INDEX "rh_cats_parent_id_idx" ON "rh_cats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_resources_hub_order_idx" ON "pages_blocks_resources_hub" USING btree ("_order");
  CREATE INDEX "pages_blocks_resources_hub_parent_id_idx" ON "pages_blocks_resources_hub" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_resources_hub_path_idx" ON "pages_blocks_resources_hub" USING btree ("_path");
  CREATE INDEX "tfb_items_order_idx" ON "tfb_items" USING btree ("_order");
  CREATE INDEX "tfb_items_parent_id_idx" ON "tfb_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_theme_features_banner_order_idx" ON "pages_blocks_theme_features_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_theme_features_banner_parent_id_idx" ON "pages_blocks_theme_features_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_theme_features_banner_path_idx" ON "pages_blocks_theme_features_banner" USING btree ("_path");
  CREATE INDEX "aed_tools_order_idx" ON "aed_tools" USING btree ("_order");
  CREATE INDEX "aed_tools_parent_id_idx" ON "aed_tools" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_ai_empowered_delivery_order_idx" ON "pages_blocks_ai_empowered_delivery" USING btree ("_order");
  CREATE INDEX "pages_blocks_ai_empowered_delivery_parent_id_idx" ON "pages_blocks_ai_empowered_delivery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_ai_empowered_delivery_path_idx" ON "pages_blocks_ai_empowered_delivery" USING btree ("_path");
  CREATE INDEX "hspa_paras_order_idx" ON "hspa_paras" USING btree ("_order");
  CREATE INDEX "hspa_paras_parent_id_idx" ON "hspa_paras" USING btree ("_parent_id");
  CREATE INDEX "hspa_cntrs_order_idx" ON "hspa_cntrs" USING btree ("_order");
  CREATE INDEX "hspa_cntrs_parent_id_idx" ON "hspa_cntrs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_shopify_plus_agency_order_idx" ON "pages_blocks_home_shopify_plus_agency" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_shopify_plus_agency_parent_id_idx" ON "pages_blocks_home_shopify_plus_agency" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_shopify_plus_agency_path_idx" ON "pages_blocks_home_shopify_plus_agency" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_shopify_plus_agency_video_idx" ON "pages_blocks_home_shopify_plus_agency" USING btree ("video_id");
  CREATE INDEX "pages_blocks_home_shopify_plus_agency_poster_idx" ON "pages_blocks_home_shopify_plus_agency" USING btree ("poster_id");
  CREATE INDEX "hcs_items_order_idx" ON "hcs_items" USING btree ("_order");
  CREATE INDEX "hcs_items_parent_id_idx" ON "hcs_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_commerce_solutions_order_idx" ON "pages_blocks_home_commerce_solutions" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_commerce_solutions_parent_id_idx" ON "pages_blocks_home_commerce_solutions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_commerce_solutions_path_idx" ON "pages_blocks_home_commerce_solutions" USING btree ("_path");
  CREATE INDEX "hsw_projs_order_idx" ON "hsw_projs" USING btree ("_order");
  CREATE INDEX "hsw_projs_parent_id_idx" ON "hsw_projs" USING btree ("_parent_id");
  CREATE INDEX "hsw_projs_image_idx" ON "hsw_projs" USING btree ("image_id");
  CREATE INDEX "hsw_projs_video_idx" ON "hsw_projs" USING btree ("video_id");
  CREATE INDEX "hsw_projs_video_poster_idx" ON "hsw_projs" USING btree ("video_poster_id");
  CREATE INDEX "pages_blocks_home_selected_work_order_idx" ON "pages_blocks_home_selected_work" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_selected_work_parent_id_idx" ON "pages_blocks_home_selected_work" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_selected_work_path_idx" ON "pages_blocks_home_selected_work" USING btree ("_path");
  CREATE INDEX "hi_items_order_idx" ON "hi_items" USING btree ("_order");
  CREATE INDEX "hi_items_parent_id_idx" ON "hi_items" USING btree ("_parent_id");
  CREATE INDEX "hi_items_image_idx" ON "hi_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_home_insights_order_idx" ON "pages_blocks_home_insights" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_insights_parent_id_idx" ON "pages_blocks_home_insights" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_insights_path_idx" ON "pages_blocks_home_insights" USING btree ("_path");
  CREATE INDEX "ct_dtls_order_idx" ON "ct_dtls" USING btree ("_order");
  CREATE INDEX "ct_dtls_parent_id_idx" ON "ct_dtls" USING btree ("_parent_id");
  CREATE INDEX "ct_items_order_idx" ON "ct_items" USING btree ("_order");
  CREATE INDEX "ct_items_parent_id_idx" ON "ct_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_credential_tabs_order_idx" ON "pages_blocks_credential_tabs" USING btree ("_order");
  CREATE INDEX "pages_blocks_credential_tabs_parent_id_idx" ON "pages_blocks_credential_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_credential_tabs_path_idx" ON "pages_blocks_credential_tabs" USING btree ("_path");
  CREATE INDEX "pdp_items_order_idx" ON "pdp_items" USING btree ("_order");
  CREATE INDEX "pdp_items_parent_id_idx" ON "pdp_items" USING btree ("_parent_id");
  CREATE INDEX "pdp_items_image_idx" ON "pdp_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_partner_directory_proof_order_idx" ON "pages_blocks_partner_directory_proof" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_directory_proof_parent_id_idx" ON "pages_blocks_partner_directory_proof" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_directory_proof_path_idx" ON "pages_blocks_partner_directory_proof" USING btree ("_path");
  CREATE INDEX "ca_points_order_idx" ON "ca_points" USING btree ("_order");
  CREATE INDEX "ca_points_parent_id_idx" ON "ca_points" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cro_assessment_order_idx" ON "pages_blocks_cro_assessment" USING btree ("_order");
  CREATE INDEX "pages_blocks_cro_assessment_parent_id_idx" ON "pages_blocks_cro_assessment" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cro_assessment_path_idx" ON "pages_blocks_cro_assessment" USING btree ("_path");
  CREATE INDEX "ss_ftrs_order_idx" ON "ss_ftrs" USING btree ("_order");
  CREATE INDEX "ss_ftrs_parent_id_idx" ON "ss_ftrs" USING btree ("_parent_id");
  CREATE INDEX "ss_items_order_idx" ON "ss_items" USING btree ("_order");
  CREATE INDEX "ss_items_parent_id_idx" ON "ss_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_support_scenarios_order_idx" ON "pages_blocks_support_scenarios" USING btree ("_order");
  CREATE INDEX "pages_blocks_support_scenarios_parent_id_idx" ON "pages_blocks_support_scenarios" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_support_scenarios_path_idx" ON "pages_blocks_support_scenarios" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_story_order_idx" ON "pages_blocks_about_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_story_parent_id_idx" ON "pages_blocks_about_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_story_path_idx" ON "pages_blocks_about_story" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_story_poster_idx" ON "pages_blocks_about_story" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_about_story_overlay_idx" ON "pages_blocks_about_story" USING btree ("overlay_id");
  CREATE INDEX "av_vals_order_idx" ON "av_vals" USING btree ("_order");
  CREATE INDEX "av_vals_parent_id_idx" ON "av_vals" USING btree ("_parent_id");
  CREATE INDEX "av_vals_icon_idx" ON "av_vals" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_about_values_order_idx" ON "pages_blocks_about_values" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_values_parent_id_idx" ON "pages_blocks_about_values" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_values_path_idx" ON "pages_blocks_about_values" USING btree ("_path");
  CREATE INDEX "lch_vals_order_idx" ON "lch_vals" USING btree ("_order");
  CREATE INDEX "lch_vals_parent_id_idx" ON "lch_vals" USING btree ("_parent_id");
  CREATE INDEX "lch_vals_icon_idx" ON "lch_vals" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_life_culture_hiring_order_idx" ON "pages_blocks_life_culture_hiring" USING btree ("_order");
  CREATE INDEX "pages_blocks_life_culture_hiring_parent_id_idx" ON "pages_blocks_life_culture_hiring" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_life_culture_hiring_path_idx" ON "pages_blocks_life_culture_hiring" USING btree ("_path");
  CREATE INDEX "pages_blocks_life_culture_hiring_image_idx" ON "pages_blocks_life_culture_hiring" USING btree ("image_id");
  CREATE INDEX "co_locs_order_idx" ON "co_locs" USING btree ("_order");
  CREATE INDEX "co_locs_parent_id_idx" ON "co_locs" USING btree ("_parent_id");
  CREATE INDEX "co_jlocs_order_idx" ON "co_jlocs" USING btree ("_order");
  CREATE INDEX "co_jlocs_parent_id_idx" ON "co_jlocs" USING btree ("_parent_id");
  CREATE INDEX "co_jobs_order_idx" ON "co_jobs" USING btree ("_order");
  CREATE INDEX "co_jobs_parent_id_idx" ON "co_jobs" USING btree ("_parent_id");
  CREATE INDEX "co_jobs_icon_idx" ON "co_jobs" USING btree ("icon_id");
  CREATE INDEX "co_jobs_job_description_pdf_idx" ON "co_jobs" USING btree ("job_description_pdf_id");
  CREATE INDEX "pages_blocks_career_opportunities_order_idx" ON "pages_blocks_career_opportunities" USING btree ("_order");
  CREATE INDEX "pages_blocks_career_opportunities_parent_id_idx" ON "pages_blocks_career_opportunities" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_career_opportunities_path_idx" ON "pages_blocks_career_opportunities" USING btree ("_path");
  CREATE INDEX "ht_items_order_idx" ON "ht_items" USING btree ("_order");
  CREATE INDEX "ht_items_parent_id_idx" ON "ht_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hours_tasks_order_idx" ON "pages_blocks_hours_tasks" USING btree ("_order");
  CREATE INDEX "pages_blocks_hours_tasks_parent_id_idx" ON "pages_blocks_hours_tasks" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hours_tasks_path_idx" ON "pages_blocks_hours_tasks" USING btree ("_path");
  CREATE INDEX "mac_hdrs_order_idx" ON "mac_hdrs" USING btree ("_order");
  CREATE INDEX "mac_hdrs_parent_id_idx" ON "mac_hdrs" USING btree ("_parent_id");
  CREATE INDEX "mac_rows_order_idx" ON "mac_rows" USING btree ("_order");
  CREATE INDEX "mac_rows_parent_id_idx" ON "mac_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mobile_app_comparison_order_idx" ON "pages_blocks_mobile_app_comparison" USING btree ("_order");
  CREATE INDEX "pages_blocks_mobile_app_comparison_parent_id_idx" ON "pages_blocks_mobile_app_comparison" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mobile_app_comparison_path_idx" ON "pages_blocks_mobile_app_comparison" USING btree ("_path");
  CREATE INDEX "ssm_tags_order_idx" ON "ssm_tags" USING btree ("_order");
  CREATE INDEX "ssm_tags_parent_id_idx" ON "ssm_tags" USING btree ("_parent_id");
  CREATE INDEX "ssm_urls_order_idx" ON "ssm_urls" USING btree ("_order");
  CREATE INDEX "ssm_urls_parent_id_idx" ON "ssm_urls" USING btree ("_parent_id");
  CREATE INDEX "ssm_chks_order_idx" ON "ssm_chks" USING btree ("_order");
  CREATE INDEX "ssm_chks_parent_id_idx" ON "ssm_chks" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_seo_safe_migration_order_idx" ON "pages_blocks_seo_safe_migration" USING btree ("_order");
  CREATE INDEX "pages_blocks_seo_safe_migration_parent_id_idx" ON "pages_blocks_seo_safe_migration" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_seo_safe_migration_path_idx" ON "pages_blocks_seo_safe_migration" USING btree ("_path");
  CREATE INDEX "tca_pts_order_idx" ON "tca_pts" USING btree ("_order");
  CREATE INDEX "tca_pts_parent_id_idx" ON "tca_pts" USING btree ("_parent_id");
  CREATE INDEX "tca_pts_rating_image_idx" ON "tca_pts" USING btree ("rating_image_id");
  CREATE INDEX "tca_cards_order_idx" ON "tca_cards" USING btree ("_order");
  CREATE INDEX "tca_cards_parent_id_idx" ON "tca_cards" USING btree ("_parent_id");
  CREATE INDEX "tca_cards_logo_idx" ON "tca_cards" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_theme_customization_approach_order_idx" ON "pages_blocks_theme_customization_approach" USING btree ("_order");
  CREATE INDEX "pages_blocks_theme_customization_approach_parent_id_idx" ON "pages_blocks_theme_customization_approach" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_theme_customization_approach_path_idx" ON "pages_blocks_theme_customization_approach" USING btree ("_path");
  CREATE INDEX "mp_sbitems_order_idx" ON "mp_sbitems" USING btree ("_order");
  CREATE INDEX "mp_sbitems_parent_id_idx" ON "mp_sbitems" USING btree ("_parent_id");
  CREATE INDEX "mp_sboxes_order_idx" ON "mp_sboxes" USING btree ("_order");
  CREATE INDEX "mp_sboxes_parent_id_idx" ON "mp_sboxes" USING btree ("_parent_id");
  CREATE INDEX "mp_catitems_order_idx" ON "mp_catitems" USING btree ("_order");
  CREATE INDEX "mp_catitems_parent_id_idx" ON "mp_catitems" USING btree ("_parent_id");
  CREATE INDEX "mp_cats_order_idx" ON "mp_cats" USING btree ("_order");
  CREATE INDEX "mp_cats_parent_id_idx" ON "mp_cats" USING btree ("_parent_id");
  CREATE INDEX "mp_steps_order_idx" ON "mp_steps" USING btree ("_order");
  CREATE INDEX "mp_steps_parent_id_idx" ON "mp_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_migration_process_order_idx" ON "pages_blocks_migration_process" USING btree ("_order");
  CREATE INDEX "pages_blocks_migration_process_parent_id_idx" ON "pages_blocks_migration_process" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_migration_process_path_idx" ON "pages_blocks_migration_process" USING btree ("_path");
  CREATE INDEX "icd_items_order_idx" ON "icd_items" USING btree ("_order");
  CREATE INDEX "icd_items_parent_id_idx" ON "icd_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_industry_custom_dev_order_idx" ON "pages_blocks_industry_custom_dev" USING btree ("_order");
  CREATE INDEX "pages_blocks_industry_custom_dev_parent_id_idx" ON "pages_blocks_industry_custom_dev" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_industry_custom_dev_path_idx" ON "pages_blocks_industry_custom_dev" USING btree ("_path");
  CREATE INDEX "sab_items_order_idx" ON "sab_items" USING btree ("_order");
  CREATE INDEX "sab_items_parent_id_idx" ON "sab_items" USING btree ("_parent_id");
  CREATE INDEX "sab_items_icon_idx" ON "sab_items" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_shopify_app_benefits_order_idx" ON "pages_blocks_shopify_app_benefits" USING btree ("_order");
  CREATE INDEX "pages_blocks_shopify_app_benefits_parent_id_idx" ON "pages_blocks_shopify_app_benefits" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_shopify_app_benefits_path_idx" ON "pages_blocks_shopify_app_benefits" USING btree ("_path");
  CREATE INDEX "smd_badges_order_idx" ON "smd_badges" USING btree ("_order");
  CREATE INDEX "smd_badges_parent_id_idx" ON "smd_badges" USING btree ("_parent_id");
  CREATE INDEX "smd_badges_logo_idx" ON "smd_badges" USING btree ("logo_id");
  CREATE INDEX "smd_cards_order_idx" ON "smd_cards" USING btree ("_order");
  CREATE INDEX "smd_cards_parent_id_idx" ON "smd_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_shopify_mobile_app_dtc_order_idx" ON "pages_blocks_shopify_mobile_app_dtc" USING btree ("_order");
  CREATE INDEX "pages_blocks_shopify_mobile_app_dtc_parent_id_idx" ON "pages_blocks_shopify_mobile_app_dtc" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_shopify_mobile_app_dtc_path_idx" ON "pages_blocks_shopify_mobile_app_dtc" USING btree ("_path");
  CREATE INDEX "sme_pts_order_idx" ON "sme_pts" USING btree ("_order");
  CREATE INDEX "sme_pts_parent_id_idx" ON "sme_pts" USING btree ("_parent_id");
  CREATE INDEX "sme_moments_order_idx" ON "sme_moments" USING btree ("_order");
  CREATE INDEX "sme_moments_parent_id_idx" ON "sme_moments" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_shopify_mobile_app_experience_order_idx" ON "pages_blocks_shopify_mobile_app_experience" USING btree ("_order");
  CREATE INDEX "pages_blocks_shopify_mobile_app_experience_parent_id_idx" ON "pages_blocks_shopify_mobile_app_experience" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_shopify_mobile_app_experience_path_idx" ON "pages_blocks_shopify_mobile_app_experience" USING btree ("_path");
  CREATE INDEX "maw_items_order_idx" ON "maw_items" USING btree ("_order");
  CREATE INDEX "maw_items_parent_id_idx" ON "maw_items" USING btree ("_parent_id");
  CREATE INDEX "maw_items_image_idx" ON "maw_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_mobile_app_work_order_idx" ON "pages_blocks_mobile_app_work" USING btree ("_order");
  CREATE INDEX "pages_blocks_mobile_app_work_parent_id_idx" ON "pages_blocks_mobile_app_work" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mobile_app_work_path_idx" ON "pages_blocks_mobile_app_work" USING btree ("_path");
  CREATE INDEX "pages_blocks_mobile_app_work_android_icon_idx" ON "pages_blocks_mobile_app_work" USING btree ("android_icon_id");
  CREATE INDEX "pages_blocks_mobile_app_work_ios_icon_idx" ON "pages_blocks_mobile_app_work" USING btree ("ios_icon_id");
  CREATE INDEX "ap_items_order_idx" ON "ap_items" USING btree ("_order");
  CREATE INDEX "ap_items_parent_id_idx" ON "ap_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_patterns_order_idx" ON "pages_blocks_architecture_patterns" USING btree ("_order");
  CREATE INDEX "pages_blocks_architecture_patterns_parent_id_idx" ON "pages_blocks_architecture_patterns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_patterns_path_idx" ON "pages_blocks_architecture_patterns" USING btree ("_path");
  CREATE INDEX "pages_blocks_tech_keywords_order_idx" ON "pages_blocks_tech_keywords" USING btree ("_order");
  CREATE INDEX "pages_blocks_tech_keywords_parent_id_idx" ON "pages_blocks_tech_keywords" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tech_keywords_path_idx" ON "pages_blocks_tech_keywords" USING btree ("_path");
  CREATE INDEX "sa_items_order_idx" ON "sa_items" USING btree ("_order");
  CREATE INDEX "sa_items_parent_id_idx" ON "sa_items" USING btree ("_parent_id");
  CREATE INDEX "sa_items_image_idx" ON "sa_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_shopify_apps_directory_order_idx" ON "pages_blocks_shopify_apps_directory" USING btree ("_order");
  CREATE INDEX "pages_blocks_shopify_apps_directory_parent_id_idx" ON "pages_blocks_shopify_apps_directory" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_shopify_apps_directory_path_idx" ON "pages_blocks_shopify_apps_directory" USING btree ("_path");
  CREATE INDEX "rst_intro_order_idx" ON "rst_intro" USING btree ("_order");
  CREATE INDEX "rst_intro_parent_id_idx" ON "rst_intro" USING btree ("_parent_id");
  CREATE INDEX "rst_paras_order_idx" ON "rst_paras" USING btree ("_order");
  CREATE INDEX "rst_paras_parent_id_idx" ON "rst_paras" USING btree ("_parent_id");
  CREATE INDEX "rst_blts_order_idx" ON "rst_blts" USING btree ("_order");
  CREATE INDEX "rst_blts_parent_id_idx" ON "rst_blts" USING btree ("_parent_id");
  CREATE INDEX "rst_close_order_idx" ON "rst_close" USING btree ("_order");
  CREATE INDEX "rst_close_parent_id_idx" ON "rst_close" USING btree ("_parent_id");
  CREATE INDEX "rst_items_order_idx" ON "rst_items" USING btree ("_order");
  CREATE INDEX "rst_items_parent_id_idx" ON "rst_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_risks_shopify_topics_order_idx" ON "pages_blocks_risks_shopify_topics" USING btree ("_order");
  CREATE INDEX "pages_blocks_risks_shopify_topics_parent_id_idx" ON "pages_blocks_risks_shopify_topics" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_risks_shopify_topics_path_idx" ON "pages_blocks_risks_shopify_topics" USING btree ("_path");
  CREATE INDEX "dr_items_order_idx" ON "dr_items" USING btree ("_order");
  CREATE INDEX "dr_items_parent_id_idx" ON "dr_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_design_reasons_order_idx" ON "pages_blocks_design_reasons" USING btree ("_order");
  CREATE INDEX "pages_blocks_design_reasons_parent_id_idx" ON "pages_blocks_design_reasons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_design_reasons_path_idx" ON "pages_blocks_design_reasons" USING btree ("_path");
  CREATE INDEX "wls_items_order_idx" ON "wls_items" USING btree ("_order");
  CREATE INDEX "wls_items_parent_id_idx" ON "wls_items" USING btree ("_parent_id");
  CREATE INDEX "wls_items_icon_idx" ON "wls_items" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_white_label_services_order_idx" ON "pages_blocks_white_label_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_white_label_services_parent_id_idx" ON "pages_blocks_white_label_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_white_label_services_path_idx" ON "pages_blocks_white_label_services" USING btree ("_path");
  CREATE INDEX "wlst_items_order_idx" ON "wlst_items" USING btree ("_order");
  CREATE INDEX "wlst_items_parent_id_idx" ON "wlst_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_white_label_stats_order_idx" ON "pages_blocks_white_label_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_white_label_stats_parent_id_idx" ON "pages_blocks_white_label_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_white_label_stats_path_idx" ON "pages_blocks_white_label_stats" USING btree ("_path");
  CREATE INDEX "wlw_items_order_idx" ON "wlw_items" USING btree ("_order");
  CREATE INDEX "wlw_items_parent_id_idx" ON "wlw_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_white_label_why_order_idx" ON "pages_blocks_white_label_why" USING btree ("_order");
  CREATE INDEX "pages_blocks_white_label_why_parent_id_idx" ON "pages_blocks_white_label_why" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_white_label_why_path_idx" ON "pages_blocks_white_label_why" USING btree ("_path");
  CREATE INDEX "sb2b_paras_order_idx" ON "sb2b_paras" USING btree ("_order");
  CREATE INDEX "sb2b_paras_parent_id_idx" ON "sb2b_paras" USING btree ("_parent_id");
  CREATE INDEX "sb2b_ftrs_order_idx" ON "sb2b_ftrs" USING btree ("_order");
  CREATE INDEX "sb2b_ftrs_parent_id_idx" ON "sb2b_ftrs" USING btree ("_parent_id");
  CREATE INDEX "sb2b_btns_order_idx" ON "sb2b_btns" USING btree ("_order");
  CREATE INDEX "sb2b_btns_parent_id_idx" ON "sb2b_btns" USING btree ("_parent_id");
  CREATE INDEX "sb2b_meta_order_idx" ON "sb2b_meta" USING btree ("_order");
  CREATE INDEX "sb2b_meta_parent_id_idx" ON "sb2b_meta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_b2b_smart_b2b_order_idx" ON "pages_blocks_b2b_smart_b2b" USING btree ("_order");
  CREATE INDEX "pages_blocks_b2b_smart_b2b_parent_id_idx" ON "pages_blocks_b2b_smart_b2b" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_b2b_smart_b2b_path_idx" ON "pages_blocks_b2b_smart_b2b" USING btree ("_path");
  CREATE INDEX "pages_blocks_b2b_smart_b2b_image_idx" ON "pages_blocks_b2b_smart_b2b" USING btree ("image_id");
  CREATE INDEX "vk_items_order_idx" ON "vk_items" USING btree ("_order");
  CREATE INDEX "vk_items_parent_id_idx" ON "vk_items" USING btree ("_parent_id");
  CREATE INDEX "vk_items_icon_idx" ON "vk_items" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_verified_knowledge_order_idx" ON "pages_blocks_verified_knowledge" USING btree ("_order");
  CREATE INDEX "pages_blocks_verified_knowledge_parent_id_idx" ON "pages_blocks_verified_knowledge" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_verified_knowledge_path_idx" ON "pages_blocks_verified_knowledge" USING btree ("_path");
  CREATE INDEX "cas_paras_order_idx" ON "cas_paras" USING btree ("_order");
  CREATE INDEX "cas_paras_parent_id_idx" ON "cas_paras" USING btree ("_parent_id");
  CREATE INDEX "cas_items_order_idx" ON "cas_items" USING btree ("_order");
  CREATE INDEX "cas_items_parent_id_idx" ON "cas_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certified_agency_support_order_idx" ON "pages_blocks_certified_agency_support" USING btree ("_order");
  CREATE INDEX "pages_blocks_certified_agency_support_parent_id_idx" ON "pages_blocks_certified_agency_support" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certified_agency_support_path_idx" ON "pages_blocks_certified_agency_support" USING btree ("_path");
  CREATE INDEX "csrv_items_order_idx" ON "csrv_items" USING btree ("_order");
  CREATE INDEX "csrv_items_parent_id_idx" ON "csrv_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certified_services_order_idx" ON "pages_blocks_certified_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_certified_services_parent_id_idx" ON "pages_blocks_certified_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_certified_services_path_idx" ON "pages_blocks_certified_services" USING btree ("_path");
  CREATE INDEX "cri_bmet_order_idx" ON "cri_bmet" USING btree ("_order");
  CREATE INDEX "cri_bmet_parent_id_idx" ON "cri_bmet" USING btree ("_parent_id");
  CREATE INDEX "cri_bmet_icon_idx" ON "cri_bmet" USING btree ("icon_id");
  CREATE INDEX "cri_amet_order_idx" ON "cri_amet" USING btree ("_order");
  CREATE INDEX "cri_amet_parent_id_idx" ON "cri_amet" USING btree ("_parent_id");
  CREATE INDEX "cri_amet_icon_idx" ON "cri_amet" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_cro_revenue_impact_order_idx" ON "pages_blocks_cro_revenue_impact" USING btree ("_order");
  CREATE INDEX "pages_blocks_cro_revenue_impact_parent_id_idx" ON "pages_blocks_cro_revenue_impact" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cro_revenue_impact_path_idx" ON "pages_blocks_cro_revenue_impact" USING btree ("_path");
  CREATE INDEX "cros_items_order_idx" ON "cros_items" USING btree ("_order");
  CREATE INDEX "cros_items_parent_id_idx" ON "cros_items" USING btree ("_parent_id");
  CREATE INDEX "cros_items_icon_idx" ON "cros_items" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_cro_services_order_idx" ON "pages_blocks_cro_services" USING btree ("_order");
  CREATE INDEX "pages_blocks_cro_services_parent_id_idx" ON "pages_blocks_cro_services" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cro_services_path_idx" ON "pages_blocks_cro_services" USING btree ("_path");
  CREATE INDEX "crop_steps_order_idx" ON "crop_steps" USING btree ("_order");
  CREATE INDEX "crop_steps_parent_id_idx" ON "crop_steps" USING btree ("_parent_id");
  CREATE INDEX "crop_steps_icon_idx" ON "crop_steps" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_cro_process_order_idx" ON "pages_blocks_cro_process" USING btree ("_order");
  CREATE INDEX "pages_blocks_cro_process_parent_id_idx" ON "pages_blocks_cro_process" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cro_process_path_idx" ON "pages_blocks_cro_process" USING btree ("_path");
  CREATE INDEX "crow_paras_order_idx" ON "crow_paras" USING btree ("_order");
  CREATE INDEX "crow_paras_parent_id_idx" ON "crow_paras" USING btree ("_parent_id");
  CREATE INDEX "crow_pts_order_idx" ON "crow_pts" USING btree ("_order");
  CREATE INDEX "crow_pts_parent_id_idx" ON "crow_pts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cro_why_order_idx" ON "pages_blocks_cro_why" USING btree ("_order");
  CREATE INDEX "pages_blocks_cro_why_parent_id_idx" ON "pages_blocks_cro_why" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cro_why_path_idx" ON "pages_blocks_cro_why" USING btree ("_path");
  CREATE INDEX "croe_ftrs_order_idx" ON "croe_ftrs" USING btree ("_order");
  CREATE INDEX "croe_ftrs_parent_id_idx" ON "croe_ftrs" USING btree ("_parent_id");
  CREATE INDEX "croe_items_order_idx" ON "croe_items" USING btree ("_order");
  CREATE INDEX "croe_items_parent_id_idx" ON "croe_items" USING btree ("_parent_id");
  CREATE INDEX "croe_items_icon_idx" ON "croe_items" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_cro_engagement_order_idx" ON "pages_blocks_cro_engagement" USING btree ("_order");
  CREATE INDEX "pages_blocks_cro_engagement_parent_id_idx" ON "pages_blocks_cro_engagement" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cro_engagement_path_idx" ON "pages_blocks_cro_engagement" USING btree ("_path");
  CREATE INDEX "tbi_cards_order_idx" ON "tbi_cards" USING btree ("_order");
  CREATE INDEX "tbi_cards_parent_id_idx" ON "tbi_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_behind_it_order_idx" ON "pages_blocks_team_behind_it" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_behind_it_parent_id_idx" ON "pages_blocks_team_behind_it" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_behind_it_path_idx" ON "pages_blocks_team_behind_it" USING btree ("_path");
  CREATE INDEX "hau_cards_order_idx" ON "hau_cards" USING btree ("_order");
  CREATE INDEX "hau_cards_parent_id_idx" ON "hau_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_how_agencies_use_order_idx" ON "pages_blocks_how_agencies_use" USING btree ("_order");
  CREATE INDEX "pages_blocks_how_agencies_use_parent_id_idx" ON "pages_blocks_how_agencies_use" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_how_agencies_use_path_idx" ON "pages_blocks_how_agencies_use" USING btree ("_path");
  CREATE INDEX "at_km_order_idx" ON "at_km" USING btree ("_order");
  CREATE INDEX "at_km_parent_id_idx" ON "at_km" USING btree ("_parent_id");
  CREATE INDEX "at_km_image_idx" ON "at_km" USING btree ("image_id");
  CREATE INDEX "at_dl_order_idx" ON "at_dl" USING btree ("_order");
  CREATE INDEX "at_dl_parent_id_idx" ON "at_dl" USING btree ("_parent_id");
  CREATE INDEX "at_dl_image_idx" ON "at_dl" USING btree ("image_id");
  CREATE INDEX "pages_blocks_about_team_order_idx" ON "pages_blocks_about_team" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_team_parent_id_idx" ON "pages_blocks_about_team" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_team_path_idx" ON "pages_blocks_about_team" USING btree ("_path");
  CREATE INDEX "owcs_chps_order_idx" ON "owcs_chps" USING btree ("_order");
  CREATE INDEX "owcs_chps_parent_id_idx" ON "owcs_chps" USING btree ("_parent_id");
  CREATE INDEX "owcs_items_order_idx" ON "owcs_items" USING btree ("_order");
  CREATE INDEX "owcs_items_parent_id_idx" ON "owcs_items" USING btree ("_parent_id");
  CREATE INDEX "owcs_items_image_idx" ON "owcs_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_our_work_case_studies_order_idx" ON "pages_blocks_our_work_case_studies" USING btree ("_order");
  CREATE INDEX "pages_blocks_our_work_case_studies_parent_id_idx" ON "pages_blocks_our_work_case_studies" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_our_work_case_studies_path_idx" ON "pages_blocks_our_work_case_studies" USING btree ("_path");
  CREATE INDEX "rb_arts_order_idx" ON "rb_arts" USING btree ("_order");
  CREATE INDEX "rb_arts_parent_id_idx" ON "rb_arts" USING btree ("_parent_id");
  CREATE INDEX "rb_arts_image_idx" ON "rb_arts" USING btree ("image_id");
  CREATE INDEX "pages_blocks_resources_blog_order_idx" ON "pages_blocks_resources_blog" USING btree ("_order");
  CREATE INDEX "pages_blocks_resources_blog_parent_id_idx" ON "pages_blocks_resources_blog" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_resources_blog_path_idx" ON "pages_blocks_resources_blog" USING btree ("_path");
  CREATE INDEX "rs_paras_order_idx" ON "rs_paras" USING btree ("_order");
  CREATE INDEX "rs_paras_parent_id_idx" ON "rs_paras" USING btree ("_parent_id");
  CREATE INDEX "rs_revs_order_idx" ON "rs_revs" USING btree ("_order");
  CREATE INDEX "rs_revs_parent_id_idx" ON "rs_revs" USING btree ("_parent_id");
  CREATE INDEX "rs_revs_logo_idx" ON "rs_revs" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_resources_story_order_idx" ON "pages_blocks_resources_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_resources_story_parent_id_idx" ON "pages_blocks_resources_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_resources_story_path_idx" ON "pages_blocks_resources_story" USING btree ("_path");
  CREATE INDEX "pages_blocks_resources_story_poster_idx" ON "pages_blocks_resources_story" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_resources_story_overlay_idx" ON "pages_blocks_resources_story" USING btree ("overlay_id");
  CREATE INDEX "pages_blocks_resources_story_star_icon_idx" ON "pages_blocks_resources_story" USING btree ("star_icon_id");
  CREATE INDEX "rt_stats_order_idx" ON "rt_stats" USING btree ("_order");
  CREATE INDEX "rt_stats_parent_id_idx" ON "rt_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_resources_trust_order_idx" ON "pages_blocks_resources_trust" USING btree ("_order");
  CREATE INDEX "pages_blocks_resources_trust_parent_id_idx" ON "pages_blocks_resources_trust" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_resources_trust_path_idx" ON "pages_blocks_resources_trust" USING btree ("_path");
  CREATE INDEX "bdc_bens_order_idx" ON "bdc_bens" USING btree ("_order");
  CREATE INDEX "bdc_bens_parent_id_idx" ON "bdc_bens" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_book_discovery_call_order_idx" ON "pages_blocks_book_discovery_call" USING btree ("_order");
  CREATE INDEX "pages_blocks_book_discovery_call_parent_id_idx" ON "pages_blocks_book_discovery_call" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_book_discovery_call_path_idx" ON "pages_blocks_book_discovery_call" USING btree ("_path");
  CREATE INDEX "pages_blocks_book_discovery_call_host_host_image_idx" ON "pages_blocks_book_discovery_call" USING btree ("host_image_id");
  CREATE INDEX "sm_chld_order_idx" ON "sm_chld" USING btree ("_order");
  CREATE INDEX "sm_chld_parent_id_idx" ON "sm_chld" USING btree ("_parent_id");
  CREATE INDEX "sm_links_order_idx" ON "sm_links" USING btree ("_order");
  CREATE INDEX "sm_links_parent_id_idx" ON "sm_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_site_map_order_idx" ON "pages_blocks_site_map" USING btree ("_order");
  CREATE INDEX "pages_blocks_site_map_parent_id_idx" ON "pages_blocks_site_map" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_site_map_path_idx" ON "pages_blocks_site_map" USING btree ("_path");
  CREATE INDEX "pages_blocks_site_map_check_icon_idx" ON "pages_blocks_site_map" USING btree ("check_icon_id");
  CREATE INDEX "pp_pr_order_idx" ON "pp_pr" USING btree ("_order");
  CREATE INDEX "pp_pr_parent_id_idx" ON "pp_pr" USING btree ("_parent_id");
  CREATE INDEX "pp_pts_order_idx" ON "pp_pts" USING btree ("_order");
  CREATE INDEX "pp_pts_parent_id_idx" ON "pp_pts" USING btree ("_parent_id");
  CREATE INDEX "pp_its_order_idx" ON "pp_its" USING btree ("_order");
  CREATE INDEX "pp_its_parent_id_idx" ON "pp_its" USING btree ("_parent_id");
  CREATE INDEX "pp_secs_order_idx" ON "pp_secs" USING btree ("_order");
  CREATE INDEX "pp_secs_parent_id_idx" ON "pp_secs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_privacy_policy_order_idx" ON "pages_blocks_privacy_policy" USING btree ("_order");
  CREATE INDEX "pages_blocks_privacy_policy_parent_id_idx" ON "pages_blocks_privacy_policy" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_privacy_policy_path_idx" ON "pages_blocks_privacy_policy" USING btree ("_path");
  CREATE INDEX "tos_pr_order_idx" ON "tos_pr" USING btree ("_order");
  CREATE INDEX "tos_pr_parent_id_idx" ON "tos_pr" USING btree ("_parent_id");
  CREATE INDEX "tos_it_order_idx" ON "tos_it" USING btree ("_order");
  CREATE INDEX "tos_it_parent_id_idx" ON "tos_it" USING btree ("_parent_id");
  CREATE INDEX "tos_cp_order_idx" ON "tos_cp" USING btree ("_order");
  CREATE INDEX "tos_cp_parent_id_idx" ON "tos_cp" USING btree ("_parent_id");
  CREATE INDEX "tos_secs_order_idx" ON "tos_secs" USING btree ("_order");
  CREATE INDEX "tos_secs_parent_id_idx" ON "tos_secs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_terms_of_service_order_idx" ON "pages_blocks_terms_of_service" USING btree ("_order");
  CREATE INDEX "pages_blocks_terms_of_service_parent_id_idx" ON "pages_blocks_terms_of_service" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_terms_of_service_path_idx" ON "pages_blocks_terms_of_service" USING btree ("_path");
  CREATE INDEX "pages_blocks_thank_you_order_idx" ON "pages_blocks_thank_you" USING btree ("_order");
  CREATE INDEX "pages_blocks_thank_you_parent_id_idx" ON "pages_blocks_thank_you" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_thank_you_path_idx" ON "pages_blocks_thank_you" USING btree ("_path");
  CREATE INDEX "pages_blocks_thank_you_contact_phone_contact_phone_icon_idx" ON "pages_blocks_thank_you" USING btree ("contact_phone_icon_id");
  CREATE INDEX "pages_blocks_thank_you_contact_email_contact_email_icon_idx" ON "pages_blocks_thank_you" USING btree ("contact_email_icon_id");
  CREATE INDEX "nl_locs_order_idx" ON "nl_locs" USING btree ("_order");
  CREATE INDEX "nl_locs_parent_id_idx" ON "nl_locs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_national_locations_order_idx" ON "pages_blocks_national_locations" USING btree ("_order");
  CREATE INDEX "pages_blocks_national_locations_parent_id_idx" ON "pages_blocks_national_locations" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_national_locations_path_idx" ON "pages_blocks_national_locations" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_seo_seo_meta_image_idx" ON "pages" USING btree ("seo_meta_image_id");
  CREATE INDEX "pages_seo_seo_parent_page_idx" ON "pages" USING btree ("seo_parent_page_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "_sh_eb_v_order_idx" ON "_sh_eb_v" USING btree ("_order");
  CREATE INDEX "_sh_eb_v_parent_id_idx" ON "_sh_eb_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_paras_v_order_idx" ON "_sh_paras_v" USING btree ("_order");
  CREATE INDEX "_sh_paras_v_parent_id_idx" ON "_sh_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_hl_v_order_idx" ON "_sh_hl_v" USING btree ("_order");
  CREATE INDEX "_sh_hl_v_parent_id_idx" ON "_sh_hl_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_pkgs_v_order_idx" ON "_sh_pkgs_v" USING btree ("_order");
  CREATE INDEX "_sh_pkgs_v_parent_id_idx" ON "_sh_pkgs_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_stats_v_order_idx" ON "_sh_stats_v" USING btree ("_order");
  CREATE INDEX "_sh_stats_v_parent_id_idx" ON "_sh_stats_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_ts_s_v_order_idx" ON "_sh_ts_s_v" USING btree ("_order");
  CREATE INDEX "_sh_ts_s_v_parent_id_idx" ON "_sh_ts_s_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_ts_s_v_image_idx" ON "_sh_ts_s_v" USING btree ("image_id");
  CREATE INDEX "_sh_scrls_v_order_idx" ON "_sh_scrls_v" USING btree ("_order");
  CREATE INDEX "_sh_scrls_v_parent_id_idx" ON "_sh_scrls_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_scrls_v_image_idx" ON "_sh_scrls_v" USING btree ("image_id");
  CREATE INDEX "_sh_shwcs_v_order_idx" ON "_sh_shwcs_v" USING btree ("_order");
  CREATE INDEX "_sh_shwcs_v_parent_id_idx" ON "_sh_shwcs_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_shwcs_v_image_idx" ON "_sh_shwcs_v" USING btree ("image_id");
  CREATE INDEX "_sh_bdgs_v_order_idx" ON "_sh_bdgs_v" USING btree ("_order");
  CREATE INDEX "_sh_bdgs_v_parent_id_idx" ON "_sh_bdgs_v" USING btree ("_parent_id");
  CREATE INDEX "_sh_bdgs_v_logo_idx" ON "_sh_bdgs_v" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_service_hero_order_idx" ON "_pages_v_blocks_service_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_service_hero_parent_id_idx" ON "_pages_v_blocks_service_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_service_hero_path_idx" ON "_pages_v_blocks_service_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_service_hero_video_idx" ON "_pages_v_blocks_service_hero" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_service_hero_video_poster_idx" ON "_pages_v_blocks_service_hero" USING btree ("video_poster_id");
  CREATE INDEX "_pages_v_blocks_service_hero_video_logo_video_logo_logo_idx" ON "_pages_v_blocks_service_hero" USING btree ("video_logo_logo_id");
  CREATE INDEX "_pages_v_blocks_service_hero_image_idx" ON "_pages_v_blocks_service_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_service_hero_top_badge_top_badge_image_idx" ON "_pages_v_blocks_service_hero" USING btree ("top_badge_image_id");
  CREATE INDEX "_pages_v_blocks_service_hero_bottom_badge_bottom_badge_i_idx" ON "_pages_v_blocks_service_hero" USING btree ("bottom_badge_image_id");
  CREATE INDEX "_pages_v_blocks_service_hero_bg_shape_idx" ON "_pages_v_blocks_service_hero" USING btree ("bg_shape_id");
  CREATE INDEX "_pages_v_blocks_service_hero_co_branding_left_logo_co_br_idx" ON "_pages_v_blocks_service_hero" USING btree ("co_branding_left_logo_logo_id");
  CREATE INDEX "_pages_v_blocks_service_hero_co_branding_separator_co_br_idx" ON "_pages_v_blocks_service_hero" USING btree ("co_branding_separator_logo_id");
  CREATE INDEX "_pages_v_blocks_service_hero_co_branding_right_logo_co_b_idx" ON "_pages_v_blocks_service_hero" USING btree ("co_branding_right_logo_logo_id");
  CREATE INDEX "_bp_items_v_order_idx" ON "_bp_items_v" USING btree ("_order");
  CREATE INDEX "_bp_items_v_parent_id_idx" ON "_bp_items_v" USING btree ("_parent_id");
  CREATE INDEX "_bp_items_v_logo_idx" ON "_bp_items_v" USING btree ("logo_id");
  CREATE INDEX "_bp_titems_v_order_idx" ON "_bp_titems_v" USING btree ("_order");
  CREATE INDEX "_bp_titems_v_parent_id_idx" ON "_bp_titems_v" USING btree ("_parent_id");
  CREATE INDEX "_bp_tcats_v_order_idx" ON "_bp_tcats_v" USING btree ("_order");
  CREATE INDEX "_bp_tcats_v_parent_id_idx" ON "_bp_tcats_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_brand_partners_order_idx" ON "_pages_v_blocks_brand_partners" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_brand_partners_parent_id_idx" ON "_pages_v_blocks_brand_partners" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_brand_partners_path_idx" ON "_pages_v_blocks_brand_partners" USING btree ("_path");
  CREATE INDEX "_fa_apts_v_order_idx" ON "_fa_apts_v" USING btree ("_order");
  CREATE INDEX "_fa_apts_v_parent_id_idx" ON "_fa_apts_v" USING btree ("_parent_id");
  CREATE INDEX "_fa_list_v_order_idx" ON "_fa_list_v" USING btree ("_order");
  CREATE INDEX "_fa_list_v_parent_id_idx" ON "_fa_list_v" USING btree ("_parent_id");
  CREATE INDEX "_fa_items_v_order_idx" ON "_fa_items_v" USING btree ("_order");
  CREATE INDEX "_fa_items_v_parent_id_idx" ON "_fa_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_accordion_order_idx" ON "_pages_v_blocks_faq_accordion" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_accordion_parent_id_idx" ON "_pages_v_blocks_faq_accordion" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_accordion_path_idx" ON "_pages_v_blocks_faq_accordion" USING btree ("_path");
  CREATE INDEX "_cb_blts_v_order_idx" ON "_cb_blts_v" USING btree ("_order");
  CREATE INDEX "_cb_blts_v_parent_id_idx" ON "_cb_blts_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_order_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_banner_parent_id_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_path_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_banner_background_image_idx" ON "_pages_v_blocks_cta_banner" USING btree ("background_image_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_image_idx" ON "_pages_v_blocks_cta_banner" USING btree ("image_id");
  CREATE INDEX "_tc_items_v_order_idx" ON "_tc_items_v" USING btree ("_order");
  CREATE INDEX "_tc_items_v_parent_id_idx" ON "_tc_items_v" USING btree ("_parent_id");
  CREATE INDEX "_tc_items_v_image_idx" ON "_tc_items_v" USING btree ("image_id");
  CREATE INDEX "_tc_items_v_logo_idx" ON "_tc_items_v" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_testimonials_carousel_order_idx" ON "_pages_v_blocks_testimonials_carousel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonials_carousel_parent_id_idx" ON "_pages_v_blocks_testimonials_carousel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonials_carousel_path_idx" ON "_pages_v_blocks_testimonials_carousel" USING btree ("_path");
  CREATE INDEX "_sg_pills_v_order_idx" ON "_sg_pills_v" USING btree ("_order");
  CREATE INDEX "_sg_pills_v_parent_id_idx" ON "_sg_pills_v" USING btree ("_parent_id");
  CREATE INDEX "_sg_blts_v_order_idx" ON "_sg_blts_v" USING btree ("_order");
  CREATE INDEX "_sg_blts_v_parent_id_idx" ON "_sg_blts_v" USING btree ("_parent_id");
  CREATE INDEX "_sg_items_v_order_idx" ON "_sg_items_v" USING btree ("_order");
  CREATE INDEX "_sg_items_v_parent_id_idx" ON "_sg_items_v" USING btree ("_parent_id");
  CREATE INDEX "_sg_items_v_icon_idx" ON "_sg_items_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_services_grid_order_idx" ON "_pages_v_blocks_services_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_grid_parent_id_idx" ON "_pages_v_blocks_services_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_grid_path_idx" ON "_pages_v_blocks_services_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_services_grid_image_idx" ON "_pages_v_blocks_services_grid" USING btree ("image_id");
  CREATE INDEX "_ps_items_v_order_idx" ON "_ps_items_v" USING btree ("_order");
  CREATE INDEX "_ps_items_v_parent_id_idx" ON "_ps_items_v" USING btree ("_parent_id");
  CREATE INDEX "_ps_items_v_image_idx" ON "_ps_items_v" USING btree ("image_id");
  CREATE INDEX "_ps_items_v_platform_mark_platform_mark_image_idx" ON "_ps_items_v" USING btree ("platform_mark_image_id");
  CREATE INDEX "_pages_v_blocks_portfolio_showcase_order_idx" ON "_pages_v_blocks_portfolio_showcase" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_portfolio_showcase_parent_id_idx" ON "_pages_v_blocks_portfolio_showcase" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_portfolio_showcase_path_idx" ON "_pages_v_blocks_portfolio_showcase" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_portfolio_showcase_platform_mark_platfor_idx" ON "_pages_v_blocks_portfolio_showcase" USING btree ("platform_mark_image_id");
  CREATE INDEX "_pr_paras_v_order_idx" ON "_pr_paras_v" USING btree ("_order");
  CREATE INDEX "_pr_paras_v_parent_id_idx" ON "_pr_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_pr_cntrs_v_order_idx" ON "_pr_cntrs_v" USING btree ("_order");
  CREATE INDEX "_pr_cntrs_v_parent_id_idx" ON "_pr_cntrs_v" USING btree ("_parent_id");
  CREATE INDEX "_pr_boxes_v_order_idx" ON "_pr_boxes_v" USING btree ("_order");
  CREATE INDEX "_pr_boxes_v_parent_id_idx" ON "_pr_boxes_v" USING btree ("_parent_id");
  CREATE INDEX "_pr_boxes_v_icon_idx" ON "_pr_boxes_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_proof_stats_order_idx" ON "_pages_v_blocks_proof_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_proof_stats_parent_id_idx" ON "_pages_v_blocks_proof_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_proof_stats_path_idx" ON "_pages_v_blocks_proof_stats" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_proof_stats_partner_logo_idx" ON "_pages_v_blocks_proof_stats" USING btree ("partner_logo_id");
  CREATE INDEX "_pt_blts_v_order_idx" ON "_pt_blts_v" USING btree ("_order");
  CREATE INDEX "_pt_blts_v_parent_id_idx" ON "_pt_blts_v" USING btree ("_parent_id");
  CREATE INDEX "_pt_steps_v_order_idx" ON "_pt_steps_v" USING btree ("_order");
  CREATE INDEX "_pt_steps_v_parent_id_idx" ON "_pt_steps_v" USING btree ("_parent_id");
  CREATE INDEX "_pt_steps_v_icon_idx" ON "_pt_steps_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_process_timeline_order_idx" ON "_pages_v_blocks_process_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_process_timeline_parent_id_idx" ON "_pages_v_blocks_process_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_process_timeline_path_idx" ON "_pages_v_blocks_process_timeline" USING btree ("_path");
  CREATE INDEX "_pr_pln_b_v_order_idx" ON "_pr_pln_b_v" USING btree ("_order");
  CREATE INDEX "_pr_pln_b_v_parent_id_idx" ON "_pr_pln_b_v" USING btree ("_parent_id");
  CREATE INDEX "_pr_plans_v_order_idx" ON "_pr_plans_v" USING btree ("_order");
  CREATE INDEX "_pr_plans_v_parent_id_idx" ON "_pr_plans_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_table_order_idx" ON "_pages_v_blocks_pricing_table" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_table_parent_id_idx" ON "_pages_v_blocks_pricing_table" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_table_path_idx" ON "_pages_v_blocks_pricing_table" USING btree ("_path");
  CREATE INDEX "_tb_paras_v_order_idx" ON "_tb_paras_v" USING btree ("_order");
  CREATE INDEX "_tb_paras_v_parent_id_idx" ON "_tb_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_tb_items_v_order_idx" ON "_tb_items_v" USING btree ("_order");
  CREATE INDEX "_tb_items_v_parent_id_idx" ON "_tb_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_box_order_idx" ON "_pages_v_blocks_text_box" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_box_parent_id_idx" ON "_pages_v_blocks_text_box" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_box_path_idx" ON "_pages_v_blocks_text_box" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_order_idx" ON "_pages_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_block_parent_id_idx" ON "_pages_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_block_path_idx" ON "_pages_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_form_idx" ON "_pages_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_cnt_ql_v_order_idx" ON "_cnt_ql_v" USING btree ("_order");
  CREATE INDEX "_cnt_ql_v_parent_id_idx" ON "_cnt_ql_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_hero_order_idx" ON "_pages_v_blocks_contact_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_hero_parent_id_idx" ON "_pages_v_blocks_contact_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_hero_path_idx" ON "_pages_v_blocks_contact_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_form_order_idx" ON "_pages_v_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_form_parent_id_idx" ON "_pages_v_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_form_path_idx" ON "_pages_v_blocks_contact_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_form_form_idx" ON "_pages_v_blocks_contact_form" USING btree ("form_id");
  CREATE INDEX "_cnt_offices_v_order_idx" ON "_cnt_offices_v" USING btree ("_order");
  CREATE INDEX "_cnt_offices_v_parent_id_idx" ON "_cnt_offices_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_offices_order_idx" ON "_pages_v_blocks_contact_offices" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_offices_parent_id_idx" ON "_pages_v_blocks_contact_offices" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_offices_path_idx" ON "_pages_v_blocks_contact_offices" USING btree ("_path");
  CREATE INDEX "_cd_soc_v_order_idx" ON "_cd_soc_v" USING btree ("_order");
  CREATE INDEX "_cd_soc_v_parent_id_idx" ON "_cd_soc_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_details_order_idx" ON "_pages_v_blocks_contact_details" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_details_parent_id_idx" ON "_pages_v_blocks_contact_details" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_details_path_idx" ON "_pages_v_blocks_contact_details" USING btree ("_path");
  CREATE INDEX "_rq_cnts_v_order_idx" ON "_rq_cnts_v" USING btree ("_order");
  CREATE INDEX "_rq_cnts_v_parent_id_idx" ON "_rq_cnts_v" USING btree ("_parent_id");
  CREATE INDEX "_rq_bdgs_v_order_idx" ON "_rq_bdgs_v" USING btree ("_order");
  CREATE INDEX "_rq_bdgs_v_parent_id_idx" ON "_rq_bdgs_v" USING btree ("_parent_id");
  CREATE INDEX "_rq_bdgs_v_logo_idx" ON "_rq_bdgs_v" USING btree ("logo_id");
  CREATE INDEX "_rq_tests_v_order_idx" ON "_rq_tests_v" USING btree ("_order");
  CREATE INDEX "_rq_tests_v_parent_id_idx" ON "_rq_tests_v" USING btree ("_parent_id");
  CREATE INDEX "_rq_tests_v_avatar_idx" ON "_rq_tests_v" USING btree ("avatar_id");
  CREATE INDEX "_rq_bopts_v_order_idx" ON "_rq_bopts_v" USING btree ("_order");
  CREATE INDEX "_rq_bopts_v_parent_id_idx" ON "_rq_bopts_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_request_quote_hero_order_idx" ON "_pages_v_blocks_request_quote_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_request_quote_hero_parent_id_idx" ON "_pages_v_blocks_request_quote_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_request_quote_hero_path_idx" ON "_pages_v_blocks_request_quote_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_request_quote_hero_form_idx" ON "_pages_v_blocks_request_quote_hero" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_career_apply_order_idx" ON "_pages_v_blocks_career_apply" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_career_apply_parent_id_idx" ON "_pages_v_blocks_career_apply" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_career_apply_path_idx" ON "_pages_v_blocks_career_apply" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_career_apply_form_idx" ON "_pages_v_blocks_career_apply" USING btree ("form_id");
  CREATE INDEX "_at_miles_v_order_idx" ON "_at_miles_v" USING btree ("_order");
  CREATE INDEX "_at_miles_v_parent_id_idx" ON "_at_miles_v" USING btree ("_parent_id");
  CREATE INDEX "_at_miles_v_image_idx" ON "_at_miles_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_about_timeline_order_idx" ON "_pages_v_blocks_about_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_timeline_parent_id_idx" ON "_pages_v_blocks_about_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_timeline_path_idx" ON "_pages_v_blocks_about_timeline" USING btree ("_path");
  CREATE INDEX "_af_items_v_order_idx" ON "_af_items_v" USING btree ("_order");
  CREATE INDEX "_af_items_v_parent_id_idx" ON "_af_items_v" USING btree ("_parent_id");
  CREATE INDEX "_af_items_v_image_idx" ON "_af_items_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_about_founders_order_idx" ON "_pages_v_blocks_about_founders" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_founders_parent_id_idx" ON "_pages_v_blocks_about_founders" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_founders_path_idx" ON "_pages_v_blocks_about_founders" USING btree ("_path");
  CREATE INDEX "_lg_imgs_v_order_idx" ON "_lg_imgs_v" USING btree ("_order");
  CREATE INDEX "_lg_imgs_v_parent_id_idx" ON "_lg_imgs_v" USING btree ("_parent_id");
  CREATE INDEX "_lg_imgs_v_image_idx" ON "_lg_imgs_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_life_gallery_order_idx" ON "_pages_v_blocks_life_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_life_gallery_parent_id_idx" ON "_pages_v_blocks_life_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_life_gallery_path_idx" ON "_pages_v_blocks_life_gallery" USING btree ("_path");
  CREATE INDEX "_owp_flts_v_order_idx" ON "_owp_flts_v" USING btree ("_order");
  CREATE INDEX "_owp_flts_v_parent_id_idx" ON "_owp_flts_v" USING btree ("_parent_id");
  CREATE INDEX "_owp_alinks_v_order_idx" ON "_owp_alinks_v" USING btree ("_order");
  CREATE INDEX "_owp_alinks_v_parent_id_idx" ON "_owp_alinks_v" USING btree ("_parent_id");
  CREATE INDEX "_owp_alinks_v_icon_idx" ON "_owp_alinks_v" USING btree ("icon_id");
  CREATE INDEX "_owp_projs_v_order_idx" ON "_owp_projs_v" USING btree ("_order");
  CREATE INDEX "_owp_projs_v_parent_id_idx" ON "_owp_projs_v" USING btree ("_parent_id");
  CREATE INDEX "_owp_projs_v_image_idx" ON "_owp_projs_v" USING btree ("image_id");
  CREATE INDEX "_owp_projs_v_platform_mark_platform_mark_image_idx" ON "_owp_projs_v" USING btree ("platform_mark_image_id");
  CREATE INDEX "_pages_v_blocks_our_work_projects_order_idx" ON "_pages_v_blocks_our_work_projects" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_our_work_projects_parent_id_idx" ON "_pages_v_blocks_our_work_projects" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_our_work_projects_path_idx" ON "_pages_v_blocks_our_work_projects" USING btree ("_path");
  CREATE INDEX "_hc_pts_v_order_idx" ON "_hc_pts_v" USING btree ("_order");
  CREATE INDEX "_hc_pts_v_parent_id_idx" ON "_hc_pts_v" USING btree ("_parent_id");
  CREATE INDEX "_hc_items_v_order_idx" ON "_hc_items_v" USING btree ("_order");
  CREATE INDEX "_hc_items_v_parent_id_idx" ON "_hc_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hours_comparison_order_idx" ON "_pages_v_blocks_hours_comparison" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hours_comparison_parent_id_idx" ON "_pages_v_blocks_hours_comparison" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hours_comparison_path_idx" ON "_pages_v_blocks_hours_comparison" USING btree ("_path");
  CREATE INDEX "_cb_items_v_order_idx" ON "_cb_items_v" USING btree ("_order");
  CREATE INDEX "_cb_items_v_parent_id_idx" ON "_cb_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cb_items_v_icon_idx" ON "_cb_items_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_cro_barriers_order_idx" ON "_pages_v_blocks_cro_barriers" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cro_barriers_parent_id_idx" ON "_pages_v_blocks_cro_barriers" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cro_barriers_path_idx" ON "_pages_v_blocks_cro_barriers" USING btree ("_path");
  CREATE INDEX "_ef_items_v_order_idx" ON "_ef_items_v" USING btree ("_order");
  CREATE INDEX "_ef_items_v_parent_id_idx" ON "_ef_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_evaluation_framework_order_idx" ON "_pages_v_blocks_evaluation_framework" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_evaluation_framework_parent_id_idx" ON "_pages_v_blocks_evaluation_framework" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_evaluation_framework_path_idx" ON "_pages_v_blocks_evaluation_framework" USING btree ("_path");
  CREATE INDEX "_wld_cols_v_order_idx" ON "_wld_cols_v" USING btree ("_order");
  CREATE INDEX "_wld_cols_v_parent_id_idx" ON "_wld_cols_v" USING btree ("_parent_id");
  CREATE INDEX "_wld_rows_v_order_idx" ON "_wld_rows_v" USING btree ("_order");
  CREATE INDEX "_wld_rows_v_parent_id_idx" ON "_wld_rows_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_white_label_delivery_order_idx" ON "_pages_v_blocks_white_label_delivery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_white_label_delivery_parent_id_idx" ON "_pages_v_blocks_white_label_delivery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_white_label_delivery_path_idx" ON "_pages_v_blocks_white_label_delivery" USING btree ("_path");
  CREATE INDEX "_ba_pts_v_order_idx" ON "_ba_pts_v" USING btree ("_order");
  CREATE INDEX "_ba_pts_v_parent_id_idx" ON "_ba_pts_v" USING btree ("_parent_id");
  CREATE INDEX "_ba_apps_v_order_idx" ON "_ba_apps_v" USING btree ("_order");
  CREATE INDEX "_ba_apps_v_parent_id_idx" ON "_ba_apps_v" USING btree ("_parent_id");
  CREATE INDEX "_ba_prfs_v_order_idx" ON "_ba_prfs_v" USING btree ("_order");
  CREATE INDEX "_ba_prfs_v_parent_id_idx" ON "_ba_prfs_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_b2b_architecture_order_idx" ON "_pages_v_blocks_b2b_architecture" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_b2b_architecture_parent_id_idx" ON "_pages_v_blocks_b2b_architecture" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_b2b_architecture_path_idx" ON "_pages_v_blocks_b2b_architecture" USING btree ("_path");
  CREATE INDEX "_rh_pts_v_order_idx" ON "_rh_pts_v" USING btree ("_order");
  CREATE INDEX "_rh_pts_v_parent_id_idx" ON "_rh_pts_v" USING btree ("_parent_id");
  CREATE INDEX "_rh_clnks_v_order_idx" ON "_rh_clnks_v" USING btree ("_order");
  CREATE INDEX "_rh_clnks_v_parent_id_idx" ON "_rh_clnks_v" USING btree ("_parent_id");
  CREATE INDEX "_rh_cats_v_order_idx" ON "_rh_cats_v" USING btree ("_order");
  CREATE INDEX "_rh_cats_v_parent_id_idx" ON "_rh_cats_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_resources_hub_order_idx" ON "_pages_v_blocks_resources_hub" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_resources_hub_parent_id_idx" ON "_pages_v_blocks_resources_hub" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_resources_hub_path_idx" ON "_pages_v_blocks_resources_hub" USING btree ("_path");
  CREATE INDEX "_tfb_items_v_order_idx" ON "_tfb_items_v" USING btree ("_order");
  CREATE INDEX "_tfb_items_v_parent_id_idx" ON "_tfb_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_theme_features_banner_order_idx" ON "_pages_v_blocks_theme_features_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_theme_features_banner_parent_id_idx" ON "_pages_v_blocks_theme_features_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_theme_features_banner_path_idx" ON "_pages_v_blocks_theme_features_banner" USING btree ("_path");
  CREATE INDEX "_aed_tools_v_order_idx" ON "_aed_tools_v" USING btree ("_order");
  CREATE INDEX "_aed_tools_v_parent_id_idx" ON "_aed_tools_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_ai_empowered_delivery_order_idx" ON "_pages_v_blocks_ai_empowered_delivery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_ai_empowered_delivery_parent_id_idx" ON "_pages_v_blocks_ai_empowered_delivery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_ai_empowered_delivery_path_idx" ON "_pages_v_blocks_ai_empowered_delivery" USING btree ("_path");
  CREATE INDEX "_hspa_paras_v_order_idx" ON "_hspa_paras_v" USING btree ("_order");
  CREATE INDEX "_hspa_paras_v_parent_id_idx" ON "_hspa_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_hspa_cntrs_v_order_idx" ON "_hspa_cntrs_v" USING btree ("_order");
  CREATE INDEX "_hspa_cntrs_v_parent_id_idx" ON "_hspa_cntrs_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_shopify_plus_agency_order_idx" ON "_pages_v_blocks_home_shopify_plus_agency" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_shopify_plus_agency_parent_id_idx" ON "_pages_v_blocks_home_shopify_plus_agency" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_shopify_plus_agency_path_idx" ON "_pages_v_blocks_home_shopify_plus_agency" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_shopify_plus_agency_video_idx" ON "_pages_v_blocks_home_shopify_plus_agency" USING btree ("video_id");
  CREATE INDEX "_pages_v_blocks_home_shopify_plus_agency_poster_idx" ON "_pages_v_blocks_home_shopify_plus_agency" USING btree ("poster_id");
  CREATE INDEX "_hcs_items_v_order_idx" ON "_hcs_items_v" USING btree ("_order");
  CREATE INDEX "_hcs_items_v_parent_id_idx" ON "_hcs_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_commerce_solutions_order_idx" ON "_pages_v_blocks_home_commerce_solutions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_commerce_solutions_parent_id_idx" ON "_pages_v_blocks_home_commerce_solutions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_commerce_solutions_path_idx" ON "_pages_v_blocks_home_commerce_solutions" USING btree ("_path");
  CREATE INDEX "_hsw_projs_v_order_idx" ON "_hsw_projs_v" USING btree ("_order");
  CREATE INDEX "_hsw_projs_v_parent_id_idx" ON "_hsw_projs_v" USING btree ("_parent_id");
  CREATE INDEX "_hsw_projs_v_image_idx" ON "_hsw_projs_v" USING btree ("image_id");
  CREATE INDEX "_hsw_projs_v_video_idx" ON "_hsw_projs_v" USING btree ("video_id");
  CREATE INDEX "_hsw_projs_v_video_poster_idx" ON "_hsw_projs_v" USING btree ("video_poster_id");
  CREATE INDEX "_pages_v_blocks_home_selected_work_order_idx" ON "_pages_v_blocks_home_selected_work" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_selected_work_parent_id_idx" ON "_pages_v_blocks_home_selected_work" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_selected_work_path_idx" ON "_pages_v_blocks_home_selected_work" USING btree ("_path");
  CREATE INDEX "_hi_items_v_order_idx" ON "_hi_items_v" USING btree ("_order");
  CREATE INDEX "_hi_items_v_parent_id_idx" ON "_hi_items_v" USING btree ("_parent_id");
  CREATE INDEX "_hi_items_v_image_idx" ON "_hi_items_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_home_insights_order_idx" ON "_pages_v_blocks_home_insights" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_insights_parent_id_idx" ON "_pages_v_blocks_home_insights" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_insights_path_idx" ON "_pages_v_blocks_home_insights" USING btree ("_path");
  CREATE INDEX "_ct_dtls_v_order_idx" ON "_ct_dtls_v" USING btree ("_order");
  CREATE INDEX "_ct_dtls_v_parent_id_idx" ON "_ct_dtls_v" USING btree ("_parent_id");
  CREATE INDEX "_ct_items_v_order_idx" ON "_ct_items_v" USING btree ("_order");
  CREATE INDEX "_ct_items_v_parent_id_idx" ON "_ct_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_credential_tabs_order_idx" ON "_pages_v_blocks_credential_tabs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_credential_tabs_parent_id_idx" ON "_pages_v_blocks_credential_tabs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_credential_tabs_path_idx" ON "_pages_v_blocks_credential_tabs" USING btree ("_path");
  CREATE INDEX "_pdp_items_v_order_idx" ON "_pdp_items_v" USING btree ("_order");
  CREATE INDEX "_pdp_items_v_parent_id_idx" ON "_pdp_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pdp_items_v_image_idx" ON "_pdp_items_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_partner_directory_proof_order_idx" ON "_pages_v_blocks_partner_directory_proof" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_directory_proof_parent_id_idx" ON "_pages_v_blocks_partner_directory_proof" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_directory_proof_path_idx" ON "_pages_v_blocks_partner_directory_proof" USING btree ("_path");
  CREATE INDEX "_ca_points_v_order_idx" ON "_ca_points_v" USING btree ("_order");
  CREATE INDEX "_ca_points_v_parent_id_idx" ON "_ca_points_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cro_assessment_order_idx" ON "_pages_v_blocks_cro_assessment" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cro_assessment_parent_id_idx" ON "_pages_v_blocks_cro_assessment" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cro_assessment_path_idx" ON "_pages_v_blocks_cro_assessment" USING btree ("_path");
  CREATE INDEX "_ss_ftrs_v_order_idx" ON "_ss_ftrs_v" USING btree ("_order");
  CREATE INDEX "_ss_ftrs_v_parent_id_idx" ON "_ss_ftrs_v" USING btree ("_parent_id");
  CREATE INDEX "_ss_items_v_order_idx" ON "_ss_items_v" USING btree ("_order");
  CREATE INDEX "_ss_items_v_parent_id_idx" ON "_ss_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_support_scenarios_order_idx" ON "_pages_v_blocks_support_scenarios" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_support_scenarios_parent_id_idx" ON "_pages_v_blocks_support_scenarios" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_support_scenarios_path_idx" ON "_pages_v_blocks_support_scenarios" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_story_order_idx" ON "_pages_v_blocks_about_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_story_parent_id_idx" ON "_pages_v_blocks_about_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_story_path_idx" ON "_pages_v_blocks_about_story" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_story_poster_idx" ON "_pages_v_blocks_about_story" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_about_story_overlay_idx" ON "_pages_v_blocks_about_story" USING btree ("overlay_id");
  CREATE INDEX "_av_vals_v_order_idx" ON "_av_vals_v" USING btree ("_order");
  CREATE INDEX "_av_vals_v_parent_id_idx" ON "_av_vals_v" USING btree ("_parent_id");
  CREATE INDEX "_av_vals_v_icon_idx" ON "_av_vals_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_about_values_order_idx" ON "_pages_v_blocks_about_values" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_values_parent_id_idx" ON "_pages_v_blocks_about_values" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_values_path_idx" ON "_pages_v_blocks_about_values" USING btree ("_path");
  CREATE INDEX "_lch_vals_v_order_idx" ON "_lch_vals_v" USING btree ("_order");
  CREATE INDEX "_lch_vals_v_parent_id_idx" ON "_lch_vals_v" USING btree ("_parent_id");
  CREATE INDEX "_lch_vals_v_icon_idx" ON "_lch_vals_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_life_culture_hiring_order_idx" ON "_pages_v_blocks_life_culture_hiring" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_life_culture_hiring_parent_id_idx" ON "_pages_v_blocks_life_culture_hiring" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_life_culture_hiring_path_idx" ON "_pages_v_blocks_life_culture_hiring" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_life_culture_hiring_image_idx" ON "_pages_v_blocks_life_culture_hiring" USING btree ("image_id");
  CREATE INDEX "_co_locs_v_order_idx" ON "_co_locs_v" USING btree ("_order");
  CREATE INDEX "_co_locs_v_parent_id_idx" ON "_co_locs_v" USING btree ("_parent_id");
  CREATE INDEX "_co_jlocs_v_order_idx" ON "_co_jlocs_v" USING btree ("_order");
  CREATE INDEX "_co_jlocs_v_parent_id_idx" ON "_co_jlocs_v" USING btree ("_parent_id");
  CREATE INDEX "_co_jobs_v_order_idx" ON "_co_jobs_v" USING btree ("_order");
  CREATE INDEX "_co_jobs_v_parent_id_idx" ON "_co_jobs_v" USING btree ("_parent_id");
  CREATE INDEX "_co_jobs_v_icon_idx" ON "_co_jobs_v" USING btree ("icon_id");
  CREATE INDEX "_co_jobs_v_job_description_pdf_idx" ON "_co_jobs_v" USING btree ("job_description_pdf_id");
  CREATE INDEX "_pages_v_blocks_career_opportunities_order_idx" ON "_pages_v_blocks_career_opportunities" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_career_opportunities_parent_id_idx" ON "_pages_v_blocks_career_opportunities" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_career_opportunities_path_idx" ON "_pages_v_blocks_career_opportunities" USING btree ("_path");
  CREATE INDEX "_ht_items_v_order_idx" ON "_ht_items_v" USING btree ("_order");
  CREATE INDEX "_ht_items_v_parent_id_idx" ON "_ht_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hours_tasks_order_idx" ON "_pages_v_blocks_hours_tasks" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hours_tasks_parent_id_idx" ON "_pages_v_blocks_hours_tasks" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hours_tasks_path_idx" ON "_pages_v_blocks_hours_tasks" USING btree ("_path");
  CREATE INDEX "_mac_hdrs_v_order_idx" ON "_mac_hdrs_v" USING btree ("_order");
  CREATE INDEX "_mac_hdrs_v_parent_id_idx" ON "_mac_hdrs_v" USING btree ("_parent_id");
  CREATE INDEX "_mac_rows_v_order_idx" ON "_mac_rows_v" USING btree ("_order");
  CREATE INDEX "_mac_rows_v_parent_id_idx" ON "_mac_rows_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mobile_app_comparison_order_idx" ON "_pages_v_blocks_mobile_app_comparison" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mobile_app_comparison_parent_id_idx" ON "_pages_v_blocks_mobile_app_comparison" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mobile_app_comparison_path_idx" ON "_pages_v_blocks_mobile_app_comparison" USING btree ("_path");
  CREATE INDEX "_ssm_tags_v_order_idx" ON "_ssm_tags_v" USING btree ("_order");
  CREATE INDEX "_ssm_tags_v_parent_id_idx" ON "_ssm_tags_v" USING btree ("_parent_id");
  CREATE INDEX "_ssm_urls_v_order_idx" ON "_ssm_urls_v" USING btree ("_order");
  CREATE INDEX "_ssm_urls_v_parent_id_idx" ON "_ssm_urls_v" USING btree ("_parent_id");
  CREATE INDEX "_ssm_chks_v_order_idx" ON "_ssm_chks_v" USING btree ("_order");
  CREATE INDEX "_ssm_chks_v_parent_id_idx" ON "_ssm_chks_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_seo_safe_migration_order_idx" ON "_pages_v_blocks_seo_safe_migration" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_seo_safe_migration_parent_id_idx" ON "_pages_v_blocks_seo_safe_migration" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_seo_safe_migration_path_idx" ON "_pages_v_blocks_seo_safe_migration" USING btree ("_path");
  CREATE INDEX "_tca_pts_v_order_idx" ON "_tca_pts_v" USING btree ("_order");
  CREATE INDEX "_tca_pts_v_parent_id_idx" ON "_tca_pts_v" USING btree ("_parent_id");
  CREATE INDEX "_tca_pts_v_rating_image_idx" ON "_tca_pts_v" USING btree ("rating_image_id");
  CREATE INDEX "_tca_cards_v_order_idx" ON "_tca_cards_v" USING btree ("_order");
  CREATE INDEX "_tca_cards_v_parent_id_idx" ON "_tca_cards_v" USING btree ("_parent_id");
  CREATE INDEX "_tca_cards_v_logo_idx" ON "_tca_cards_v" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_theme_customization_approach_order_idx" ON "_pages_v_blocks_theme_customization_approach" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_theme_customization_approach_parent_id_idx" ON "_pages_v_blocks_theme_customization_approach" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_theme_customization_approach_path_idx" ON "_pages_v_blocks_theme_customization_approach" USING btree ("_path");
  CREATE INDEX "_mp_sbitems_v_order_idx" ON "_mp_sbitems_v" USING btree ("_order");
  CREATE INDEX "_mp_sbitems_v_parent_id_idx" ON "_mp_sbitems_v" USING btree ("_parent_id");
  CREATE INDEX "_mp_sboxes_v_order_idx" ON "_mp_sboxes_v" USING btree ("_order");
  CREATE INDEX "_mp_sboxes_v_parent_id_idx" ON "_mp_sboxes_v" USING btree ("_parent_id");
  CREATE INDEX "_mp_catitems_v_order_idx" ON "_mp_catitems_v" USING btree ("_order");
  CREATE INDEX "_mp_catitems_v_parent_id_idx" ON "_mp_catitems_v" USING btree ("_parent_id");
  CREATE INDEX "_mp_cats_v_order_idx" ON "_mp_cats_v" USING btree ("_order");
  CREATE INDEX "_mp_cats_v_parent_id_idx" ON "_mp_cats_v" USING btree ("_parent_id");
  CREATE INDEX "_mp_steps_v_order_idx" ON "_mp_steps_v" USING btree ("_order");
  CREATE INDEX "_mp_steps_v_parent_id_idx" ON "_mp_steps_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_migration_process_order_idx" ON "_pages_v_blocks_migration_process" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_migration_process_parent_id_idx" ON "_pages_v_blocks_migration_process" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_migration_process_path_idx" ON "_pages_v_blocks_migration_process" USING btree ("_path");
  CREATE INDEX "_icd_items_v_order_idx" ON "_icd_items_v" USING btree ("_order");
  CREATE INDEX "_icd_items_v_parent_id_idx" ON "_icd_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_industry_custom_dev_order_idx" ON "_pages_v_blocks_industry_custom_dev" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_industry_custom_dev_parent_id_idx" ON "_pages_v_blocks_industry_custom_dev" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_industry_custom_dev_path_idx" ON "_pages_v_blocks_industry_custom_dev" USING btree ("_path");
  CREATE INDEX "_sab_items_v_order_idx" ON "_sab_items_v" USING btree ("_order");
  CREATE INDEX "_sab_items_v_parent_id_idx" ON "_sab_items_v" USING btree ("_parent_id");
  CREATE INDEX "_sab_items_v_icon_idx" ON "_sab_items_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_shopify_app_benefits_order_idx" ON "_pages_v_blocks_shopify_app_benefits" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_shopify_app_benefits_parent_id_idx" ON "_pages_v_blocks_shopify_app_benefits" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_shopify_app_benefits_path_idx" ON "_pages_v_blocks_shopify_app_benefits" USING btree ("_path");
  CREATE INDEX "_smd_badges_v_order_idx" ON "_smd_badges_v" USING btree ("_order");
  CREATE INDEX "_smd_badges_v_parent_id_idx" ON "_smd_badges_v" USING btree ("_parent_id");
  CREATE INDEX "_smd_badges_v_logo_idx" ON "_smd_badges_v" USING btree ("logo_id");
  CREATE INDEX "_smd_cards_v_order_idx" ON "_smd_cards_v" USING btree ("_order");
  CREATE INDEX "_smd_cards_v_parent_id_idx" ON "_smd_cards_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_shopify_mobile_app_dtc_order_idx" ON "_pages_v_blocks_shopify_mobile_app_dtc" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_shopify_mobile_app_dtc_parent_id_idx" ON "_pages_v_blocks_shopify_mobile_app_dtc" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_shopify_mobile_app_dtc_path_idx" ON "_pages_v_blocks_shopify_mobile_app_dtc" USING btree ("_path");
  CREATE INDEX "_sme_pts_v_order_idx" ON "_sme_pts_v" USING btree ("_order");
  CREATE INDEX "_sme_pts_v_parent_id_idx" ON "_sme_pts_v" USING btree ("_parent_id");
  CREATE INDEX "_sme_moments_v_order_idx" ON "_sme_moments_v" USING btree ("_order");
  CREATE INDEX "_sme_moments_v_parent_id_idx" ON "_sme_moments_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_shopify_mobile_app_experience_order_idx" ON "_pages_v_blocks_shopify_mobile_app_experience" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_shopify_mobile_app_experience_parent_id_idx" ON "_pages_v_blocks_shopify_mobile_app_experience" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_shopify_mobile_app_experience_path_idx" ON "_pages_v_blocks_shopify_mobile_app_experience" USING btree ("_path");
  CREATE INDEX "_maw_items_v_order_idx" ON "_maw_items_v" USING btree ("_order");
  CREATE INDEX "_maw_items_v_parent_id_idx" ON "_maw_items_v" USING btree ("_parent_id");
  CREATE INDEX "_maw_items_v_image_idx" ON "_maw_items_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_mobile_app_work_order_idx" ON "_pages_v_blocks_mobile_app_work" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mobile_app_work_parent_id_idx" ON "_pages_v_blocks_mobile_app_work" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mobile_app_work_path_idx" ON "_pages_v_blocks_mobile_app_work" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_mobile_app_work_android_icon_idx" ON "_pages_v_blocks_mobile_app_work" USING btree ("android_icon_id");
  CREATE INDEX "_pages_v_blocks_mobile_app_work_ios_icon_idx" ON "_pages_v_blocks_mobile_app_work" USING btree ("ios_icon_id");
  CREATE INDEX "_ap_items_v_order_idx" ON "_ap_items_v" USING btree ("_order");
  CREATE INDEX "_ap_items_v_parent_id_idx" ON "_ap_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_architecture_patterns_order_idx" ON "_pages_v_blocks_architecture_patterns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_architecture_patterns_parent_id_idx" ON "_pages_v_blocks_architecture_patterns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_architecture_patterns_path_idx" ON "_pages_v_blocks_architecture_patterns" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_tech_keywords_order_idx" ON "_pages_v_blocks_tech_keywords" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tech_keywords_parent_id_idx" ON "_pages_v_blocks_tech_keywords" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tech_keywords_path_idx" ON "_pages_v_blocks_tech_keywords" USING btree ("_path");
  CREATE INDEX "_sa_items_v_order_idx" ON "_sa_items_v" USING btree ("_order");
  CREATE INDEX "_sa_items_v_parent_id_idx" ON "_sa_items_v" USING btree ("_parent_id");
  CREATE INDEX "_sa_items_v_image_idx" ON "_sa_items_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_shopify_apps_directory_order_idx" ON "_pages_v_blocks_shopify_apps_directory" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_shopify_apps_directory_parent_id_idx" ON "_pages_v_blocks_shopify_apps_directory" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_shopify_apps_directory_path_idx" ON "_pages_v_blocks_shopify_apps_directory" USING btree ("_path");
  CREATE INDEX "_rst_intro_v_order_idx" ON "_rst_intro_v" USING btree ("_order");
  CREATE INDEX "_rst_intro_v_parent_id_idx" ON "_rst_intro_v" USING btree ("_parent_id");
  CREATE INDEX "_rst_paras_v_order_idx" ON "_rst_paras_v" USING btree ("_order");
  CREATE INDEX "_rst_paras_v_parent_id_idx" ON "_rst_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_rst_blts_v_order_idx" ON "_rst_blts_v" USING btree ("_order");
  CREATE INDEX "_rst_blts_v_parent_id_idx" ON "_rst_blts_v" USING btree ("_parent_id");
  CREATE INDEX "_rst_close_v_order_idx" ON "_rst_close_v" USING btree ("_order");
  CREATE INDEX "_rst_close_v_parent_id_idx" ON "_rst_close_v" USING btree ("_parent_id");
  CREATE INDEX "_rst_items_v_order_idx" ON "_rst_items_v" USING btree ("_order");
  CREATE INDEX "_rst_items_v_parent_id_idx" ON "_rst_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_risks_shopify_topics_order_idx" ON "_pages_v_blocks_risks_shopify_topics" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_risks_shopify_topics_parent_id_idx" ON "_pages_v_blocks_risks_shopify_topics" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_risks_shopify_topics_path_idx" ON "_pages_v_blocks_risks_shopify_topics" USING btree ("_path");
  CREATE INDEX "_dr_items_v_order_idx" ON "_dr_items_v" USING btree ("_order");
  CREATE INDEX "_dr_items_v_parent_id_idx" ON "_dr_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_design_reasons_order_idx" ON "_pages_v_blocks_design_reasons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_design_reasons_parent_id_idx" ON "_pages_v_blocks_design_reasons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_design_reasons_path_idx" ON "_pages_v_blocks_design_reasons" USING btree ("_path");
  CREATE INDEX "_wls_items_v_order_idx" ON "_wls_items_v" USING btree ("_order");
  CREATE INDEX "_wls_items_v_parent_id_idx" ON "_wls_items_v" USING btree ("_parent_id");
  CREATE INDEX "_wls_items_v_icon_idx" ON "_wls_items_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_white_label_services_order_idx" ON "_pages_v_blocks_white_label_services" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_white_label_services_parent_id_idx" ON "_pages_v_blocks_white_label_services" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_white_label_services_path_idx" ON "_pages_v_blocks_white_label_services" USING btree ("_path");
  CREATE INDEX "_wlst_items_v_order_idx" ON "_wlst_items_v" USING btree ("_order");
  CREATE INDEX "_wlst_items_v_parent_id_idx" ON "_wlst_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_white_label_stats_order_idx" ON "_pages_v_blocks_white_label_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_white_label_stats_parent_id_idx" ON "_pages_v_blocks_white_label_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_white_label_stats_path_idx" ON "_pages_v_blocks_white_label_stats" USING btree ("_path");
  CREATE INDEX "_wlw_items_v_order_idx" ON "_wlw_items_v" USING btree ("_order");
  CREATE INDEX "_wlw_items_v_parent_id_idx" ON "_wlw_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_white_label_why_order_idx" ON "_pages_v_blocks_white_label_why" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_white_label_why_parent_id_idx" ON "_pages_v_blocks_white_label_why" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_white_label_why_path_idx" ON "_pages_v_blocks_white_label_why" USING btree ("_path");
  CREATE INDEX "_sb2b_paras_v_order_idx" ON "_sb2b_paras_v" USING btree ("_order");
  CREATE INDEX "_sb2b_paras_v_parent_id_idx" ON "_sb2b_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_sb2b_ftrs_v_order_idx" ON "_sb2b_ftrs_v" USING btree ("_order");
  CREATE INDEX "_sb2b_ftrs_v_parent_id_idx" ON "_sb2b_ftrs_v" USING btree ("_parent_id");
  CREATE INDEX "_sb2b_btns_v_order_idx" ON "_sb2b_btns_v" USING btree ("_order");
  CREATE INDEX "_sb2b_btns_v_parent_id_idx" ON "_sb2b_btns_v" USING btree ("_parent_id");
  CREATE INDEX "_sb2b_meta_v_order_idx" ON "_sb2b_meta_v" USING btree ("_order");
  CREATE INDEX "_sb2b_meta_v_parent_id_idx" ON "_sb2b_meta_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_b2b_smart_b2b_order_idx" ON "_pages_v_blocks_b2b_smart_b2b" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_b2b_smart_b2b_parent_id_idx" ON "_pages_v_blocks_b2b_smart_b2b" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_b2b_smart_b2b_path_idx" ON "_pages_v_blocks_b2b_smart_b2b" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_b2b_smart_b2b_image_idx" ON "_pages_v_blocks_b2b_smart_b2b" USING btree ("image_id");
  CREATE INDEX "_vk_items_v_order_idx" ON "_vk_items_v" USING btree ("_order");
  CREATE INDEX "_vk_items_v_parent_id_idx" ON "_vk_items_v" USING btree ("_parent_id");
  CREATE INDEX "_vk_items_v_icon_idx" ON "_vk_items_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_verified_knowledge_order_idx" ON "_pages_v_blocks_verified_knowledge" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_verified_knowledge_parent_id_idx" ON "_pages_v_blocks_verified_knowledge" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_verified_knowledge_path_idx" ON "_pages_v_blocks_verified_knowledge" USING btree ("_path");
  CREATE INDEX "_cas_paras_v_order_idx" ON "_cas_paras_v" USING btree ("_order");
  CREATE INDEX "_cas_paras_v_parent_id_idx" ON "_cas_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_cas_items_v_order_idx" ON "_cas_items_v" USING btree ("_order");
  CREATE INDEX "_cas_items_v_parent_id_idx" ON "_cas_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certified_agency_support_order_idx" ON "_pages_v_blocks_certified_agency_support" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_certified_agency_support_parent_id_idx" ON "_pages_v_blocks_certified_agency_support" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certified_agency_support_path_idx" ON "_pages_v_blocks_certified_agency_support" USING btree ("_path");
  CREATE INDEX "_csrv_items_v_order_idx" ON "_csrv_items_v" USING btree ("_order");
  CREATE INDEX "_csrv_items_v_parent_id_idx" ON "_csrv_items_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certified_services_order_idx" ON "_pages_v_blocks_certified_services" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_certified_services_parent_id_idx" ON "_pages_v_blocks_certified_services" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_certified_services_path_idx" ON "_pages_v_blocks_certified_services" USING btree ("_path");
  CREATE INDEX "_cri_bmet_v_order_idx" ON "_cri_bmet_v" USING btree ("_order");
  CREATE INDEX "_cri_bmet_v_parent_id_idx" ON "_cri_bmet_v" USING btree ("_parent_id");
  CREATE INDEX "_cri_bmet_v_icon_idx" ON "_cri_bmet_v" USING btree ("icon_id");
  CREATE INDEX "_cri_amet_v_order_idx" ON "_cri_amet_v" USING btree ("_order");
  CREATE INDEX "_cri_amet_v_parent_id_idx" ON "_cri_amet_v" USING btree ("_parent_id");
  CREATE INDEX "_cri_amet_v_icon_idx" ON "_cri_amet_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_cro_revenue_impact_order_idx" ON "_pages_v_blocks_cro_revenue_impact" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cro_revenue_impact_parent_id_idx" ON "_pages_v_blocks_cro_revenue_impact" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cro_revenue_impact_path_idx" ON "_pages_v_blocks_cro_revenue_impact" USING btree ("_path");
  CREATE INDEX "_cros_items_v_order_idx" ON "_cros_items_v" USING btree ("_order");
  CREATE INDEX "_cros_items_v_parent_id_idx" ON "_cros_items_v" USING btree ("_parent_id");
  CREATE INDEX "_cros_items_v_icon_idx" ON "_cros_items_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_cro_services_order_idx" ON "_pages_v_blocks_cro_services" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cro_services_parent_id_idx" ON "_pages_v_blocks_cro_services" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cro_services_path_idx" ON "_pages_v_blocks_cro_services" USING btree ("_path");
  CREATE INDEX "_crop_steps_v_order_idx" ON "_crop_steps_v" USING btree ("_order");
  CREATE INDEX "_crop_steps_v_parent_id_idx" ON "_crop_steps_v" USING btree ("_parent_id");
  CREATE INDEX "_crop_steps_v_icon_idx" ON "_crop_steps_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_cro_process_order_idx" ON "_pages_v_blocks_cro_process" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cro_process_parent_id_idx" ON "_pages_v_blocks_cro_process" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cro_process_path_idx" ON "_pages_v_blocks_cro_process" USING btree ("_path");
  CREATE INDEX "_crow_paras_v_order_idx" ON "_crow_paras_v" USING btree ("_order");
  CREATE INDEX "_crow_paras_v_parent_id_idx" ON "_crow_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_crow_pts_v_order_idx" ON "_crow_pts_v" USING btree ("_order");
  CREATE INDEX "_crow_pts_v_parent_id_idx" ON "_crow_pts_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cro_why_order_idx" ON "_pages_v_blocks_cro_why" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cro_why_parent_id_idx" ON "_pages_v_blocks_cro_why" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cro_why_path_idx" ON "_pages_v_blocks_cro_why" USING btree ("_path");
  CREATE INDEX "_croe_ftrs_v_order_idx" ON "_croe_ftrs_v" USING btree ("_order");
  CREATE INDEX "_croe_ftrs_v_parent_id_idx" ON "_croe_ftrs_v" USING btree ("_parent_id");
  CREATE INDEX "_croe_items_v_order_idx" ON "_croe_items_v" USING btree ("_order");
  CREATE INDEX "_croe_items_v_parent_id_idx" ON "_croe_items_v" USING btree ("_parent_id");
  CREATE INDEX "_croe_items_v_icon_idx" ON "_croe_items_v" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_cro_engagement_order_idx" ON "_pages_v_blocks_cro_engagement" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cro_engagement_parent_id_idx" ON "_pages_v_blocks_cro_engagement" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cro_engagement_path_idx" ON "_pages_v_blocks_cro_engagement" USING btree ("_path");
  CREATE INDEX "_tbi_cards_v_order_idx" ON "_tbi_cards_v" USING btree ("_order");
  CREATE INDEX "_tbi_cards_v_parent_id_idx" ON "_tbi_cards_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_behind_it_order_idx" ON "_pages_v_blocks_team_behind_it" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_behind_it_parent_id_idx" ON "_pages_v_blocks_team_behind_it" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_behind_it_path_idx" ON "_pages_v_blocks_team_behind_it" USING btree ("_path");
  CREATE INDEX "_hau_cards_v_order_idx" ON "_hau_cards_v" USING btree ("_order");
  CREATE INDEX "_hau_cards_v_parent_id_idx" ON "_hau_cards_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_how_agencies_use_order_idx" ON "_pages_v_blocks_how_agencies_use" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_how_agencies_use_parent_id_idx" ON "_pages_v_blocks_how_agencies_use" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_how_agencies_use_path_idx" ON "_pages_v_blocks_how_agencies_use" USING btree ("_path");
  CREATE INDEX "_at_km_v_order_idx" ON "_at_km_v" USING btree ("_order");
  CREATE INDEX "_at_km_v_parent_id_idx" ON "_at_km_v" USING btree ("_parent_id");
  CREATE INDEX "_at_km_v_image_idx" ON "_at_km_v" USING btree ("image_id");
  CREATE INDEX "_at_dl_v_order_idx" ON "_at_dl_v" USING btree ("_order");
  CREATE INDEX "_at_dl_v_parent_id_idx" ON "_at_dl_v" USING btree ("_parent_id");
  CREATE INDEX "_at_dl_v_image_idx" ON "_at_dl_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_about_team_order_idx" ON "_pages_v_blocks_about_team" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_team_parent_id_idx" ON "_pages_v_blocks_about_team" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_team_path_idx" ON "_pages_v_blocks_about_team" USING btree ("_path");
  CREATE INDEX "_owcs_chps_v_order_idx" ON "_owcs_chps_v" USING btree ("_order");
  CREATE INDEX "_owcs_chps_v_parent_id_idx" ON "_owcs_chps_v" USING btree ("_parent_id");
  CREATE INDEX "_owcs_items_v_order_idx" ON "_owcs_items_v" USING btree ("_order");
  CREATE INDEX "_owcs_items_v_parent_id_idx" ON "_owcs_items_v" USING btree ("_parent_id");
  CREATE INDEX "_owcs_items_v_image_idx" ON "_owcs_items_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_our_work_case_studies_order_idx" ON "_pages_v_blocks_our_work_case_studies" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_our_work_case_studies_parent_id_idx" ON "_pages_v_blocks_our_work_case_studies" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_our_work_case_studies_path_idx" ON "_pages_v_blocks_our_work_case_studies" USING btree ("_path");
  CREATE INDEX "_rb_arts_v_order_idx" ON "_rb_arts_v" USING btree ("_order");
  CREATE INDEX "_rb_arts_v_parent_id_idx" ON "_rb_arts_v" USING btree ("_parent_id");
  CREATE INDEX "_rb_arts_v_image_idx" ON "_rb_arts_v" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_resources_blog_order_idx" ON "_pages_v_blocks_resources_blog" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_resources_blog_parent_id_idx" ON "_pages_v_blocks_resources_blog" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_resources_blog_path_idx" ON "_pages_v_blocks_resources_blog" USING btree ("_path");
  CREATE INDEX "_rs_paras_v_order_idx" ON "_rs_paras_v" USING btree ("_order");
  CREATE INDEX "_rs_paras_v_parent_id_idx" ON "_rs_paras_v" USING btree ("_parent_id");
  CREATE INDEX "_rs_revs_v_order_idx" ON "_rs_revs_v" USING btree ("_order");
  CREATE INDEX "_rs_revs_v_parent_id_idx" ON "_rs_revs_v" USING btree ("_parent_id");
  CREATE INDEX "_rs_revs_v_logo_idx" ON "_rs_revs_v" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_resources_story_order_idx" ON "_pages_v_blocks_resources_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_resources_story_parent_id_idx" ON "_pages_v_blocks_resources_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_resources_story_path_idx" ON "_pages_v_blocks_resources_story" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_resources_story_poster_idx" ON "_pages_v_blocks_resources_story" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_resources_story_overlay_idx" ON "_pages_v_blocks_resources_story" USING btree ("overlay_id");
  CREATE INDEX "_pages_v_blocks_resources_story_star_icon_idx" ON "_pages_v_blocks_resources_story" USING btree ("star_icon_id");
  CREATE INDEX "_rt_stats_v_order_idx" ON "_rt_stats_v" USING btree ("_order");
  CREATE INDEX "_rt_stats_v_parent_id_idx" ON "_rt_stats_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_resources_trust_order_idx" ON "_pages_v_blocks_resources_trust" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_resources_trust_parent_id_idx" ON "_pages_v_blocks_resources_trust" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_resources_trust_path_idx" ON "_pages_v_blocks_resources_trust" USING btree ("_path");
  CREATE INDEX "_bdc_bens_v_order_idx" ON "_bdc_bens_v" USING btree ("_order");
  CREATE INDEX "_bdc_bens_v_parent_id_idx" ON "_bdc_bens_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_book_discovery_call_order_idx" ON "_pages_v_blocks_book_discovery_call" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_book_discovery_call_parent_id_idx" ON "_pages_v_blocks_book_discovery_call" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_book_discovery_call_path_idx" ON "_pages_v_blocks_book_discovery_call" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_book_discovery_call_host_host_image_idx" ON "_pages_v_blocks_book_discovery_call" USING btree ("host_image_id");
  CREATE INDEX "_sm_chld_v_order_idx" ON "_sm_chld_v" USING btree ("_order");
  CREATE INDEX "_sm_chld_v_parent_id_idx" ON "_sm_chld_v" USING btree ("_parent_id");
  CREATE INDEX "_sm_links_v_order_idx" ON "_sm_links_v" USING btree ("_order");
  CREATE INDEX "_sm_links_v_parent_id_idx" ON "_sm_links_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_site_map_order_idx" ON "_pages_v_blocks_site_map" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_site_map_parent_id_idx" ON "_pages_v_blocks_site_map" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_site_map_path_idx" ON "_pages_v_blocks_site_map" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_site_map_check_icon_idx" ON "_pages_v_blocks_site_map" USING btree ("check_icon_id");
  CREATE INDEX "_pp_pr_v_order_idx" ON "_pp_pr_v" USING btree ("_order");
  CREATE INDEX "_pp_pr_v_parent_id_idx" ON "_pp_pr_v" USING btree ("_parent_id");
  CREATE INDEX "_pp_pts_v_order_idx" ON "_pp_pts_v" USING btree ("_order");
  CREATE INDEX "_pp_pts_v_parent_id_idx" ON "_pp_pts_v" USING btree ("_parent_id");
  CREATE INDEX "_pp_its_v_order_idx" ON "_pp_its_v" USING btree ("_order");
  CREATE INDEX "_pp_its_v_parent_id_idx" ON "_pp_its_v" USING btree ("_parent_id");
  CREATE INDEX "_pp_secs_v_order_idx" ON "_pp_secs_v" USING btree ("_order");
  CREATE INDEX "_pp_secs_v_parent_id_idx" ON "_pp_secs_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_privacy_policy_order_idx" ON "_pages_v_blocks_privacy_policy" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_privacy_policy_parent_id_idx" ON "_pages_v_blocks_privacy_policy" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_privacy_policy_path_idx" ON "_pages_v_blocks_privacy_policy" USING btree ("_path");
  CREATE INDEX "_tos_pr_v_order_idx" ON "_tos_pr_v" USING btree ("_order");
  CREATE INDEX "_tos_pr_v_parent_id_idx" ON "_tos_pr_v" USING btree ("_parent_id");
  CREATE INDEX "_tos_it_v_order_idx" ON "_tos_it_v" USING btree ("_order");
  CREATE INDEX "_tos_it_v_parent_id_idx" ON "_tos_it_v" USING btree ("_parent_id");
  CREATE INDEX "_tos_cp_v_order_idx" ON "_tos_cp_v" USING btree ("_order");
  CREATE INDEX "_tos_cp_v_parent_id_idx" ON "_tos_cp_v" USING btree ("_parent_id");
  CREATE INDEX "_tos_secs_v_order_idx" ON "_tos_secs_v" USING btree ("_order");
  CREATE INDEX "_tos_secs_v_parent_id_idx" ON "_tos_secs_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_terms_of_service_order_idx" ON "_pages_v_blocks_terms_of_service" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_terms_of_service_parent_id_idx" ON "_pages_v_blocks_terms_of_service" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_terms_of_service_path_idx" ON "_pages_v_blocks_terms_of_service" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_thank_you_order_idx" ON "_pages_v_blocks_thank_you" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_thank_you_parent_id_idx" ON "_pages_v_blocks_thank_you" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_thank_you_path_idx" ON "_pages_v_blocks_thank_you" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_thank_you_contact_phone_contact_phone_ic_idx" ON "_pages_v_blocks_thank_you" USING btree ("contact_phone_icon_id");
  CREATE INDEX "_pages_v_blocks_thank_you_contact_email_contact_email_ic_idx" ON "_pages_v_blocks_thank_you" USING btree ("contact_email_icon_id");
  CREATE INDEX "_nl_locs_v_order_idx" ON "_nl_locs_v" USING btree ("_order");
  CREATE INDEX "_nl_locs_v_parent_id_idx" ON "_nl_locs_v" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_national_locations_order_idx" ON "_pages_v_blocks_national_locations" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_national_locations_parent_id_idx" ON "_pages_v_blocks_national_locations" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_national_locations_path_idx" ON "_pages_v_blocks_national_locations" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_seo_version_seo_meta_image_idx" ON "_pages_v" USING btree ("version_seo_meta_image_id");
  CREATE INDEX "_pages_v_version_seo_version_seo_parent_page_idx" ON "_pages_v" USING btree ("version_seo_parent_page_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "forms_blocks_checkbox_order_idx" ON "forms_blocks_checkbox" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkbox_parent_id_idx" ON "forms_blocks_checkbox" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_path_idx" ON "forms_blocks_checkbox" USING btree ("_path");
  CREATE INDEX "forms_blocks_country_order_idx" ON "forms_blocks_country" USING btree ("_order");
  CREATE INDEX "forms_blocks_country_parent_id_idx" ON "forms_blocks_country" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_country_path_idx" ON "forms_blocks_country" USING btree ("_path");
  CREATE INDEX "forms_blocks_email_order_idx" ON "forms_blocks_email" USING btree ("_order");
  CREATE INDEX "forms_blocks_email_parent_id_idx" ON "forms_blocks_email" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_path_idx" ON "forms_blocks_email" USING btree ("_path");
  CREATE INDEX "forms_blocks_message_order_idx" ON "forms_blocks_message" USING btree ("_order");
  CREATE INDEX "forms_blocks_message_parent_id_idx" ON "forms_blocks_message" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_path_idx" ON "forms_blocks_message" USING btree ("_path");
  CREATE INDEX "forms_blocks_number_order_idx" ON "forms_blocks_number" USING btree ("_order");
  CREATE INDEX "forms_blocks_number_parent_id_idx" ON "forms_blocks_number" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_path_idx" ON "forms_blocks_number" USING btree ("_path");
  CREATE INDEX "forms_blocks_select_options_order_idx" ON "forms_blocks_select_options" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_options_parent_id_idx" ON "forms_blocks_select_options" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_order_idx" ON "forms_blocks_select" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_parent_id_idx" ON "forms_blocks_select" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_path_idx" ON "forms_blocks_select" USING btree ("_path");
  CREATE INDEX "forms_blocks_state_order_idx" ON "forms_blocks_state" USING btree ("_order");
  CREATE INDEX "forms_blocks_state_parent_id_idx" ON "forms_blocks_state" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_state_path_idx" ON "forms_blocks_state" USING btree ("_path");
  CREATE INDEX "forms_blocks_text_order_idx" ON "forms_blocks_text" USING btree ("_order");
  CREATE INDEX "forms_blocks_text_parent_id_idx" ON "forms_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_path_idx" ON "forms_blocks_text" USING btree ("_path");
  CREATE INDEX "forms_blocks_textarea_order_idx" ON "forms_blocks_textarea" USING btree ("_order");
  CREATE INDEX "forms_blocks_textarea_parent_id_idx" ON "forms_blocks_textarea" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_path_idx" ON "forms_blocks_textarea" USING btree ("_path");
  CREATE INDEX "forms_blocks_upload_mime_types_order_idx" ON "forms_blocks_upload_mime_types" USING btree ("_order");
  CREATE INDEX "forms_blocks_upload_mime_types_parent_id_idx" ON "forms_blocks_upload_mime_types" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_upload_order_idx" ON "forms_blocks_upload" USING btree ("_order");
  CREATE INDEX "forms_blocks_upload_parent_id_idx" ON "forms_blocks_upload" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_upload_path_idx" ON "forms_blocks_upload" USING btree ("_path");
  CREATE INDEX "forms_emails_order_idx" ON "forms_emails" USING btree ("_order");
  CREATE INDEX "forms_emails_parent_id_idx" ON "forms_emails" USING btree ("_parent_id");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE INDEX "forms_rels_order_idx" ON "forms_rels" USING btree ("order");
  CREATE INDEX "forms_rels_parent_idx" ON "forms_rels" USING btree ("parent_id");
  CREATE INDEX "forms_rels_path_idx" ON "forms_rels" USING btree ("path");
  CREATE INDEX "forms_rels_pages_id_idx" ON "forms_rels" USING btree ("pages_id");
  CREATE INDEX "form_submissions_submission_data_order_idx" ON "form_submissions_submission_data" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_data_parent_id_idx" ON "form_submissions_submission_data" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_submission_uploads_order_idx" ON "form_submissions_submission_uploads" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_uploads_parent_id_idx" ON "form_submissions_submission_uploads" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE INDEX "form_submissions_rels_order_idx" ON "form_submissions_rels" USING btree ("order");
  CREATE INDEX "form_submissions_rels_parent_idx" ON "form_submissions_rels" USING btree ("parent_id");
  CREATE INDEX "form_submissions_rels_path_idx" ON "form_submissions_rels" USING btree ("path");
  CREATE INDEX "form_submissions_rels_documents_id_idx" ON "form_submissions_rels" USING btree ("documents_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("documents_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_authors_id_idx" ON "payload_locked_documents_rels" USING btree ("authors_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_case_studies_id_idx" ON "payload_locked_documents_rels" USING btree ("case_studies_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "navigation_header_nav_sub_items_order_idx" ON "navigation_header_nav_sub_items" USING btree ("_order");
  CREATE INDEX "navigation_header_nav_sub_items_parent_id_idx" ON "navigation_header_nav_sub_items" USING btree ("_parent_id");
  CREATE INDEX "navigation_header_nav_sub_items_icon_idx" ON "navigation_header_nav_sub_items" USING btree ("icon_id");
  CREATE INDEX "navigation_header_nav_order_idx" ON "navigation_header_nav" USING btree ("_order");
  CREATE INDEX "navigation_header_nav_parent_id_idx" ON "navigation_header_nav" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_columns_links_order_idx" ON "navigation_footer_columns_links" USING btree ("_order");
  CREATE INDEX "navigation_footer_columns_links_parent_id_idx" ON "navigation_footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "navigation_footer_columns_order_idx" ON "navigation_footer_columns" USING btree ("_order");
  CREATE INDEX "navigation_footer_columns_parent_id_idx" ON "navigation_footer_columns" USING btree ("_parent_id");
  CREATE INDEX "nav_ft_awards_order_idx" ON "nav_ft_awards" USING btree ("_order");
  CREATE INDEX "nav_ft_awards_parent_id_idx" ON "nav_ft_awards" USING btree ("_parent_id");
  CREATE INDEX "nav_ft_awards_logo_idx" ON "nav_ft_awards" USING btree ("logo_id");
  CREATE INDEX "navigation_footer_bottom_links_order_idx" ON "navigation_footer_bottom_links" USING btree ("_order");
  CREATE INDEX "navigation_footer_bottom_links_parent_id_idx" ON "navigation_footer_bottom_links" USING btree ("_parent_id");
  CREATE INDEX "navigation_header_logo_idx" ON "navigation" USING btree ("header_logo_id");
  CREATE INDEX "site_settings_social_links_order_idx" ON "site_settings_social_links" USING btree ("_order");
  CREATE INDEX "site_settings_social_links_parent_id_idx" ON "site_settings_social_links" USING btree ("_parent_id");
  CREATE INDEX "ss_llms_met_order_idx" ON "ss_llms_met" USING btree ("_order");
  CREATE INDEX "ss_llms_met_parent_id_idx" ON "ss_llms_met" USING btree ("_parent_id");
  CREATE INDEX "ss_llms_srv_order_idx" ON "ss_llms_srv" USING btree ("_order");
  CREATE INDEX "ss_llms_srv_parent_id_idx" ON "ss_llms_srv" USING btree ("_parent_id");
  CREATE INDEX "ss_llms_mig_order_idx" ON "ss_llms_mig" USING btree ("_order");
  CREATE INDEX "ss_llms_mig_parent_id_idx" ON "ss_llms_mig" USING btree ("_parent_id");
  CREATE INDEX "ss_llms_cap_order_idx" ON "ss_llms_cap" USING btree ("_order");
  CREATE INDEX "ss_llms_cap_parent_id_idx" ON "ss_llms_cap" USING btree ("_parent_id");
  CREATE INDEX "ss_llms_cs_order_idx" ON "ss_llms_cs" USING btree ("_order");
  CREATE INDEX "ss_llms_cs_parent_id_idx" ON "ss_llms_cs" USING btree ("_parent_id");
  CREATE INDEX "ss_llms_det_order_idx" ON "ss_llms_det" USING btree ("_order");
  CREATE INDEX "ss_llms_det_parent_id_idx" ON "ss_llms_det" USING btree ("_parent_id");
  CREATE INDEX "ss_llms_tech_order_idx" ON "ss_llms_tech" USING btree ("_order");
  CREATE INDEX "ss_llms_tech_parent_id_idx" ON "ss_llms_tech" USING btree ("_parent_id");
  CREATE INDEX "ss_llms_geo_order_idx" ON "ss_llms_geo" USING btree ("_order");
  CREATE INDEX "ss_llms_geo_parent_id_idx" ON "ss_llms_geo" USING btree ("_parent_id");
  CREATE INDEX "csp_arch_techs_order_idx" ON "csp_arch_techs" USING btree ("_order");
  CREATE INDEX "csp_arch_techs_parent_id_idx" ON "csp_arch_techs" USING btree ("_parent_id");
  CREATE INDEX "csp_arch_inds_order_idx" ON "csp_arch_inds" USING btree ("_order");
  CREATE INDEX "csp_arch_inds_parent_id_idx" ON "csp_arch_inds" USING btree ("_parent_id");
  CREATE INDEX "csp_b_cs_archive_order_idx" ON "csp_b_cs_archive" USING btree ("_order");
  CREATE INDEX "csp_b_cs_archive_parent_id_idx" ON "csp_b_cs_archive" USING btree ("_parent_id");
  CREATE INDEX "csp_b_cs_archive_path_idx" ON "csp_b_cs_archive" USING btree ("_path");
  CREATE INDEX "csp_sh_eb_order_idx" ON "csp_sh_eb" USING btree ("_order");
  CREATE INDEX "csp_sh_eb_parent_id_idx" ON "csp_sh_eb" USING btree ("_parent_id");
  CREATE INDEX "csp_sh_paras_order_idx" ON "csp_sh_paras" USING btree ("_order");
  CREATE INDEX "csp_sh_paras_parent_id_idx" ON "csp_sh_paras" USING btree ("_parent_id");
  CREATE INDEX "csp_sh_hl_order_idx" ON "csp_sh_hl" USING btree ("_order");
  CREATE INDEX "csp_sh_hl_parent_id_idx" ON "csp_sh_hl" USING btree ("_parent_id");
  CREATE INDEX "csp_sh_pkgs_order_idx" ON "csp_sh_pkgs" USING btree ("_order");
  CREATE INDEX "csp_sh_pkgs_parent_id_idx" ON "csp_sh_pkgs" USING btree ("_parent_id");
  CREATE INDEX "csp_sh_stats_order_idx" ON "csp_sh_stats" USING btree ("_order");
  CREATE INDEX "csp_sh_stats_parent_id_idx" ON "csp_sh_stats" USING btree ("_parent_id");
  CREATE INDEX "csp_sh_ts_s_order_idx" ON "csp_sh_ts_s" USING btree ("_order");
  CREATE INDEX "csp_sh_ts_s_parent_id_idx" ON "csp_sh_ts_s" USING btree ("_parent_id");
  CREATE INDEX "csp_sh_ts_s_image_idx" ON "csp_sh_ts_s" USING btree ("image_id");
  CREATE INDEX "csp_sh_scrls_order_idx" ON "csp_sh_scrls" USING btree ("_order");
  CREATE INDEX "csp_sh_scrls_parent_id_idx" ON "csp_sh_scrls" USING btree ("_parent_id");
  CREATE INDEX "csp_sh_scrls_image_idx" ON "csp_sh_scrls" USING btree ("image_id");
  CREATE INDEX "csp_sh_shwcs_order_idx" ON "csp_sh_shwcs" USING btree ("_order");
  CREATE INDEX "csp_sh_shwcs_parent_id_idx" ON "csp_sh_shwcs" USING btree ("_parent_id");
  CREATE INDEX "csp_sh_shwcs_image_idx" ON "csp_sh_shwcs" USING btree ("image_id");
  CREATE INDEX "csp_sh_bdgs_order_idx" ON "csp_sh_bdgs" USING btree ("_order");
  CREATE INDEX "csp_sh_bdgs_parent_id_idx" ON "csp_sh_bdgs" USING btree ("_parent_id");
  CREATE INDEX "csp_sh_bdgs_logo_idx" ON "csp_sh_bdgs" USING btree ("logo_id");
  CREATE INDEX "csp_b_service_hero_order_idx" ON "csp_b_service_hero" USING btree ("_order");
  CREATE INDEX "csp_b_service_hero_parent_id_idx" ON "csp_b_service_hero" USING btree ("_parent_id");
  CREATE INDEX "csp_b_service_hero_path_idx" ON "csp_b_service_hero" USING btree ("_path");
  CREATE INDEX "csp_b_service_hero_video_idx" ON "csp_b_service_hero" USING btree ("video_id");
  CREATE INDEX "csp_b_service_hero_video_poster_idx" ON "csp_b_service_hero" USING btree ("video_poster_id");
  CREATE INDEX "csp_b_service_hero_video_logo_video_logo_logo_idx" ON "csp_b_service_hero" USING btree ("video_logo_logo_id");
  CREATE INDEX "csp_b_service_hero_image_idx" ON "csp_b_service_hero" USING btree ("image_id");
  CREATE INDEX "csp_b_service_hero_top_badge_top_badge_image_idx" ON "csp_b_service_hero" USING btree ("top_badge_image_id");
  CREATE INDEX "csp_b_service_hero_bottom_badge_bottom_badge_image_idx" ON "csp_b_service_hero" USING btree ("bottom_badge_image_id");
  CREATE INDEX "csp_b_service_hero_bg_shape_idx" ON "csp_b_service_hero" USING btree ("bg_shape_id");
  CREATE INDEX "csp_b_service_hero_co_branding_left_logo_co_branding_lef_idx" ON "csp_b_service_hero" USING btree ("co_branding_left_logo_logo_id");
  CREATE INDEX "csp_b_service_hero_co_branding_separator_co_branding_sep_idx" ON "csp_b_service_hero" USING btree ("co_branding_separator_logo_id");
  CREATE INDEX "csp_b_service_hero_co_branding_right_logo_co_branding_ri_idx" ON "csp_b_service_hero" USING btree ("co_branding_right_logo_logo_id");
  CREATE INDEX "csp_bp_items_order_idx" ON "csp_bp_items" USING btree ("_order");
  CREATE INDEX "csp_bp_items_parent_id_idx" ON "csp_bp_items" USING btree ("_parent_id");
  CREATE INDEX "csp_bp_items_logo_idx" ON "csp_bp_items" USING btree ("logo_id");
  CREATE INDEX "csp_bp_titems_order_idx" ON "csp_bp_titems" USING btree ("_order");
  CREATE INDEX "csp_bp_titems_parent_id_idx" ON "csp_bp_titems" USING btree ("_parent_id");
  CREATE INDEX "csp_bp_tcats_order_idx" ON "csp_bp_tcats" USING btree ("_order");
  CREATE INDEX "csp_bp_tcats_parent_id_idx" ON "csp_bp_tcats" USING btree ("_parent_id");
  CREATE INDEX "csp_b_brand_partners_order_idx" ON "csp_b_brand_partners" USING btree ("_order");
  CREATE INDEX "csp_b_brand_partners_parent_id_idx" ON "csp_b_brand_partners" USING btree ("_parent_id");
  CREATE INDEX "csp_b_brand_partners_path_idx" ON "csp_b_brand_partners" USING btree ("_path");
  CREATE INDEX "csp_tc_items_order_idx" ON "csp_tc_items" USING btree ("_order");
  CREATE INDEX "csp_tc_items_parent_id_idx" ON "csp_tc_items" USING btree ("_parent_id");
  CREATE INDEX "csp_tc_items_image_idx" ON "csp_tc_items" USING btree ("image_id");
  CREATE INDEX "csp_tc_items_logo_idx" ON "csp_tc_items" USING btree ("logo_id");
  CREATE INDEX "csp_b_testimonials_carousel_order_idx" ON "csp_b_testimonials_carousel" USING btree ("_order");
  CREATE INDEX "csp_b_testimonials_carousel_parent_id_idx" ON "csp_b_testimonials_carousel" USING btree ("_parent_id");
  CREATE INDEX "csp_b_testimonials_carousel_path_idx" ON "csp_b_testimonials_carousel" USING btree ("_path");
  CREATE INDEX "csp_fa_apts_order_idx" ON "csp_fa_apts" USING btree ("_order");
  CREATE INDEX "csp_fa_apts_parent_id_idx" ON "csp_fa_apts" USING btree ("_parent_id");
  CREATE INDEX "csp_fa_list_order_idx" ON "csp_fa_list" USING btree ("_order");
  CREATE INDEX "csp_fa_list_parent_id_idx" ON "csp_fa_list" USING btree ("_parent_id");
  CREATE INDEX "csp_fa_items_order_idx" ON "csp_fa_items" USING btree ("_order");
  CREATE INDEX "csp_fa_items_parent_id_idx" ON "csp_fa_items" USING btree ("_parent_id");
  CREATE INDEX "csp_b_faq_accordion_order_idx" ON "csp_b_faq_accordion" USING btree ("_order");
  CREATE INDEX "csp_b_faq_accordion_parent_id_idx" ON "csp_b_faq_accordion" USING btree ("_parent_id");
  CREATE INDEX "csp_b_faq_accordion_path_idx" ON "csp_b_faq_accordion" USING btree ("_path");
  CREATE INDEX "csp_cb_blts_order_idx" ON "csp_cb_blts" USING btree ("_order");
  CREATE INDEX "csp_cb_blts_parent_id_idx" ON "csp_cb_blts" USING btree ("_parent_id");
  CREATE INDEX "csp_b_cta_banner_order_idx" ON "csp_b_cta_banner" USING btree ("_order");
  CREATE INDEX "csp_b_cta_banner_parent_id_idx" ON "csp_b_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "csp_b_cta_banner_path_idx" ON "csp_b_cta_banner" USING btree ("_path");
  CREATE INDEX "csp_b_cta_banner_background_image_idx" ON "csp_b_cta_banner" USING btree ("background_image_id");
  CREATE INDEX "csp_b_cta_banner_image_idx" ON "csp_b_cta_banner" USING btree ("image_id");
  CREATE INDEX "csp_seo_kw_order_idx" ON "csp_seo_kw" USING btree ("_order");
  CREATE INDEX "csp_seo_kw_parent_id_idx" ON "csp_seo_kw" USING btree ("_parent_id");
  CREATE INDEX "csp_seo_seo_meta_image_idx" ON "csp" USING btree ("seo_meta_image_id");
  CREATE INDEX "csp_detail_ui_detail_ui_app_store_badge_idx" ON "csp" USING btree ("detail_ui_app_store_badge_id");
  CREATE INDEX "csp_detail_ui_detail_ui_play_store_badge_idx" ON "csp" USING btree ("detail_ui_play_store_badge_id");
  CREATE INDEX "blp_arch_cats_order_idx" ON "blp_arch_cats" USING btree ("_order");
  CREATE INDEX "blp_arch_cats_parent_id_idx" ON "blp_arch_cats" USING btree ("_parent_id");
  CREATE INDEX "blp_b_blogs_archive_order_idx" ON "blp_b_blogs_archive" USING btree ("_order");
  CREATE INDEX "blp_b_blogs_archive_parent_id_idx" ON "blp_b_blogs_archive" USING btree ("_parent_id");
  CREATE INDEX "blp_b_blogs_archive_path_idx" ON "blp_b_blogs_archive" USING btree ("_path");
  CREATE INDEX "blp_sh_eb_order_idx" ON "blp_sh_eb" USING btree ("_order");
  CREATE INDEX "blp_sh_eb_parent_id_idx" ON "blp_sh_eb" USING btree ("_parent_id");
  CREATE INDEX "blp_sh_paras_order_idx" ON "blp_sh_paras" USING btree ("_order");
  CREATE INDEX "blp_sh_paras_parent_id_idx" ON "blp_sh_paras" USING btree ("_parent_id");
  CREATE INDEX "blp_sh_hl_order_idx" ON "blp_sh_hl" USING btree ("_order");
  CREATE INDEX "blp_sh_hl_parent_id_idx" ON "blp_sh_hl" USING btree ("_parent_id");
  CREATE INDEX "blp_sh_pkgs_order_idx" ON "blp_sh_pkgs" USING btree ("_order");
  CREATE INDEX "blp_sh_pkgs_parent_id_idx" ON "blp_sh_pkgs" USING btree ("_parent_id");
  CREATE INDEX "blp_sh_stats_order_idx" ON "blp_sh_stats" USING btree ("_order");
  CREATE INDEX "blp_sh_stats_parent_id_idx" ON "blp_sh_stats" USING btree ("_parent_id");
  CREATE INDEX "blp_sh_ts_s_order_idx" ON "blp_sh_ts_s" USING btree ("_order");
  CREATE INDEX "blp_sh_ts_s_parent_id_idx" ON "blp_sh_ts_s" USING btree ("_parent_id");
  CREATE INDEX "blp_sh_ts_s_image_idx" ON "blp_sh_ts_s" USING btree ("image_id");
  CREATE INDEX "blp_sh_scrls_order_idx" ON "blp_sh_scrls" USING btree ("_order");
  CREATE INDEX "blp_sh_scrls_parent_id_idx" ON "blp_sh_scrls" USING btree ("_parent_id");
  CREATE INDEX "blp_sh_scrls_image_idx" ON "blp_sh_scrls" USING btree ("image_id");
  CREATE INDEX "blp_sh_shwcs_order_idx" ON "blp_sh_shwcs" USING btree ("_order");
  CREATE INDEX "blp_sh_shwcs_parent_id_idx" ON "blp_sh_shwcs" USING btree ("_parent_id");
  CREATE INDEX "blp_sh_shwcs_image_idx" ON "blp_sh_shwcs" USING btree ("image_id");
  CREATE INDEX "blp_sh_bdgs_order_idx" ON "blp_sh_bdgs" USING btree ("_order");
  CREATE INDEX "blp_sh_bdgs_parent_id_idx" ON "blp_sh_bdgs" USING btree ("_parent_id");
  CREATE INDEX "blp_sh_bdgs_logo_idx" ON "blp_sh_bdgs" USING btree ("logo_id");
  CREATE INDEX "blp_b_service_hero_order_idx" ON "blp_b_service_hero" USING btree ("_order");
  CREATE INDEX "blp_b_service_hero_parent_id_idx" ON "blp_b_service_hero" USING btree ("_parent_id");
  CREATE INDEX "blp_b_service_hero_path_idx" ON "blp_b_service_hero" USING btree ("_path");
  CREATE INDEX "blp_b_service_hero_video_idx" ON "blp_b_service_hero" USING btree ("video_id");
  CREATE INDEX "blp_b_service_hero_video_poster_idx" ON "blp_b_service_hero" USING btree ("video_poster_id");
  CREATE INDEX "blp_b_service_hero_video_logo_video_logo_logo_idx" ON "blp_b_service_hero" USING btree ("video_logo_logo_id");
  CREATE INDEX "blp_b_service_hero_image_idx" ON "blp_b_service_hero" USING btree ("image_id");
  CREATE INDEX "blp_b_service_hero_top_badge_top_badge_image_idx" ON "blp_b_service_hero" USING btree ("top_badge_image_id");
  CREATE INDEX "blp_b_service_hero_bottom_badge_bottom_badge_image_idx" ON "blp_b_service_hero" USING btree ("bottom_badge_image_id");
  CREATE INDEX "blp_b_service_hero_bg_shape_idx" ON "blp_b_service_hero" USING btree ("bg_shape_id");
  CREATE INDEX "blp_b_service_hero_co_branding_left_logo_co_branding_lef_idx" ON "blp_b_service_hero" USING btree ("co_branding_left_logo_logo_id");
  CREATE INDEX "blp_b_service_hero_co_branding_separator_co_branding_sep_idx" ON "blp_b_service_hero" USING btree ("co_branding_separator_logo_id");
  CREATE INDEX "blp_b_service_hero_co_branding_right_logo_co_branding_ri_idx" ON "blp_b_service_hero" USING btree ("co_branding_right_logo_logo_id");
  CREATE INDEX "blp_bp_items_order_idx" ON "blp_bp_items" USING btree ("_order");
  CREATE INDEX "blp_bp_items_parent_id_idx" ON "blp_bp_items" USING btree ("_parent_id");
  CREATE INDEX "blp_bp_items_logo_idx" ON "blp_bp_items" USING btree ("logo_id");
  CREATE INDEX "blp_bp_titems_order_idx" ON "blp_bp_titems" USING btree ("_order");
  CREATE INDEX "blp_bp_titems_parent_id_idx" ON "blp_bp_titems" USING btree ("_parent_id");
  CREATE INDEX "blp_bp_tcats_order_idx" ON "blp_bp_tcats" USING btree ("_order");
  CREATE INDEX "blp_bp_tcats_parent_id_idx" ON "blp_bp_tcats" USING btree ("_parent_id");
  CREATE INDEX "blp_b_brand_partners_order_idx" ON "blp_b_brand_partners" USING btree ("_order");
  CREATE INDEX "blp_b_brand_partners_parent_id_idx" ON "blp_b_brand_partners" USING btree ("_parent_id");
  CREATE INDEX "blp_b_brand_partners_path_idx" ON "blp_b_brand_partners" USING btree ("_path");
  CREATE INDEX "blp_tc_items_order_idx" ON "blp_tc_items" USING btree ("_order");
  CREATE INDEX "blp_tc_items_parent_id_idx" ON "blp_tc_items" USING btree ("_parent_id");
  CREATE INDEX "blp_tc_items_image_idx" ON "blp_tc_items" USING btree ("image_id");
  CREATE INDEX "blp_tc_items_logo_idx" ON "blp_tc_items" USING btree ("logo_id");
  CREATE INDEX "blp_b_testimonials_carousel_order_idx" ON "blp_b_testimonials_carousel" USING btree ("_order");
  CREATE INDEX "blp_b_testimonials_carousel_parent_id_idx" ON "blp_b_testimonials_carousel" USING btree ("_parent_id");
  CREATE INDEX "blp_b_testimonials_carousel_path_idx" ON "blp_b_testimonials_carousel" USING btree ("_path");
  CREATE INDEX "blp_fa_apts_order_idx" ON "blp_fa_apts" USING btree ("_order");
  CREATE INDEX "blp_fa_apts_parent_id_idx" ON "blp_fa_apts" USING btree ("_parent_id");
  CREATE INDEX "blp_fa_list_order_idx" ON "blp_fa_list" USING btree ("_order");
  CREATE INDEX "blp_fa_list_parent_id_idx" ON "blp_fa_list" USING btree ("_parent_id");
  CREATE INDEX "blp_fa_items_order_idx" ON "blp_fa_items" USING btree ("_order");
  CREATE INDEX "blp_fa_items_parent_id_idx" ON "blp_fa_items" USING btree ("_parent_id");
  CREATE INDEX "blp_b_faq_accordion_order_idx" ON "blp_b_faq_accordion" USING btree ("_order");
  CREATE INDEX "blp_b_faq_accordion_parent_id_idx" ON "blp_b_faq_accordion" USING btree ("_parent_id");
  CREATE INDEX "blp_b_faq_accordion_path_idx" ON "blp_b_faq_accordion" USING btree ("_path");
  CREATE INDEX "blp_cb_blts_order_idx" ON "blp_cb_blts" USING btree ("_order");
  CREATE INDEX "blp_cb_blts_parent_id_idx" ON "blp_cb_blts" USING btree ("_parent_id");
  CREATE INDEX "blp_b_cta_banner_order_idx" ON "blp_b_cta_banner" USING btree ("_order");
  CREATE INDEX "blp_b_cta_banner_parent_id_idx" ON "blp_b_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "blp_b_cta_banner_path_idx" ON "blp_b_cta_banner" USING btree ("_path");
  CREATE INDEX "blp_b_cta_banner_background_image_idx" ON "blp_b_cta_banner" USING btree ("background_image_id");
  CREATE INDEX "blp_b_cta_banner_image_idx" ON "blp_b_cta_banner" USING btree ("image_id");
  CREATE INDEX "blp_seo_kw_order_idx" ON "blp_seo_kw" USING btree ("_order");
  CREATE INDEX "blp_seo_kw_parent_id_idx" ON "blp_seo_kw" USING btree ("_parent_id");
  CREATE INDEX "blp_seo_seo_meta_image_idx" ON "blp" USING btree ("seo_meta_image_id");
  CREATE INDEX "nfp_illustration_illustration_image_idx" ON "nfp" USING btree ("illustration_image_id");
  CREATE INDEX "nfp_contact_phone_contact_phone_icon_idx" ON "nfp" USING btree ("contact_phone_icon_id");
  CREATE INDEX "nfp_contact_email_contact_email_icon_idx" ON "nfp" USING btree ("contact_email_icon_id");`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "documents" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "authors" CASCADE;
  DROP TABLE "test_tags" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "posts_blocks_blog_heading" CASCADE;
  DROP TABLE "posts_blocks_blog_paragraph" CASCADE;
  DROP TABLE "bl_items" CASCADE;
  DROP TABLE "posts_blocks_blog_list" CASCADE;
  DROP TABLE "posts_blocks_blog_image" CASCADE;
  DROP TABLE "biwc_paras" CASCADE;
  DROP TABLE "posts_blocks_blog_image_with_content" CASCADE;
  DROP TABLE "bt_headers" CASCADE;
  DROP TABLE "btr_cells" CASCADE;
  DROP TABLE "bt_rows" CASCADE;
  DROP TABLE "posts_blocks_blog_table" CASCADE;
  DROP TABLE "posts_blocks_blog_divider" CASCADE;
  DROP TABLE "p_toc" CASCADE;
  DROP TABLE "p_faqs" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v_blocks_blog_heading" CASCADE;
  DROP TABLE "_posts_v_blocks_blog_paragraph" CASCADE;
  DROP TABLE "_bl_items_v" CASCADE;
  DROP TABLE "_posts_v_blocks_blog_list" CASCADE;
  DROP TABLE "_posts_v_blocks_blog_image" CASCADE;
  DROP TABLE "_biwc_paras_v" CASCADE;
  DROP TABLE "_posts_v_blocks_blog_image_with_content" CASCADE;
  DROP TABLE "_bt_headers_v" CASCADE;
  DROP TABLE "_btr_cells_v" CASCADE;
  DROP TABLE "_bt_rows_v" CASCADE;
  DROP TABLE "_posts_v_blocks_blog_table" CASCADE;
  DROP TABLE "_posts_v_blocks_blog_divider" CASCADE;
  DROP TABLE "_p_toc_v" CASCADE;
  DROP TABLE "_p_faqs_v" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "cs_hero_eb" CASCADE;
  DROP TABLE "cs_arch_tags" CASCADE;
  DROP TABLE "cs_km_items" CASCADE;
  DROP TABLE "cs_ch_items" CASCADE;
  DROP TABLE "cs_sol_items" CASCADE;
  DROP TABLE "cs_pa_nodes" CASCADE;
  DROP TABLE "cs_pa_rows" CASCADE;
  DROP TABLE "cs_kft_hdrs" CASCADE;
  DROP TABLE "cs_kft_cells" CASCADE;
  DROP TABLE "cs_kft_rows" CASCADE;
  DROP TABLE "cs_kf_items" CASCADE;
  DROP TABLE "cs_ps_lrows" CASCADE;
  DROP TABLE "cs_ps_ritems" CASCADE;
  DROP TABLE "cs_mr_items" CASCADE;
  DROP TABLE "cs_tp_chips" CASCADE;
  DROP TABLE "cs_tp_steps" CASCADE;
  DROP TABLE "cs_pd_items" CASCADE;
  DROP TABLE "cs_pt_paras" CASCADE;
  DROP TABLE "cs_csi_items" CASCADE;
  DROP TABLE "cs_cst_items" CASCADE;
  DROP TABLE "cs_custom_secs" CASCADE;
  DROP TABLE "case_studies" CASCADE;
  DROP TABLE "case_studies_rels" CASCADE;
  DROP TABLE "_cs_hero_eb_v" CASCADE;
  DROP TABLE "_cs_arch_tags_v" CASCADE;
  DROP TABLE "_cs_km_items_v" CASCADE;
  DROP TABLE "_cs_ch_items_v" CASCADE;
  DROP TABLE "_cs_sol_items_v" CASCADE;
  DROP TABLE "_cs_pa_nodes_v" CASCADE;
  DROP TABLE "_cs_pa_rows_v" CASCADE;
  DROP TABLE "_cs_kft_hdrs_v" CASCADE;
  DROP TABLE "_cs_kft_cells_v" CASCADE;
  DROP TABLE "_cs_kft_rows_v" CASCADE;
  DROP TABLE "_cs_kf_items_v" CASCADE;
  DROP TABLE "_cs_ps_lrows_v" CASCADE;
  DROP TABLE "_cs_ps_ritems_v" CASCADE;
  DROP TABLE "_cs_mr_items_v" CASCADE;
  DROP TABLE "_cs_tp_chips_v" CASCADE;
  DROP TABLE "_cs_tp_steps_v" CASCADE;
  DROP TABLE "_cs_pd_items_v" CASCADE;
  DROP TABLE "_cs_pt_paras_v" CASCADE;
  DROP TABLE "_cs_csi_items_v" CASCADE;
  DROP TABLE "_cs_cst_items_v" CASCADE;
  DROP TABLE "_cs_custom_secs_v" CASCADE;
  DROP TABLE "_case_studies_v" CASCADE;
  DROP TABLE "_case_studies_v_rels" CASCADE;
  DROP TABLE "sh_eb" CASCADE;
  DROP TABLE "sh_paras" CASCADE;
  DROP TABLE "sh_hl" CASCADE;
  DROP TABLE "sh_pkgs" CASCADE;
  DROP TABLE "sh_stats" CASCADE;
  DROP TABLE "sh_ts_s" CASCADE;
  DROP TABLE "sh_scrls" CASCADE;
  DROP TABLE "sh_shwcs" CASCADE;
  DROP TABLE "sh_bdgs" CASCADE;
  DROP TABLE "pages_blocks_service_hero" CASCADE;
  DROP TABLE "bp_items" CASCADE;
  DROP TABLE "bp_titems" CASCADE;
  DROP TABLE "bp_tcats" CASCADE;
  DROP TABLE "pages_blocks_brand_partners" CASCADE;
  DROP TABLE "fa_apts" CASCADE;
  DROP TABLE "fa_list" CASCADE;
  DROP TABLE "fa_items" CASCADE;
  DROP TABLE "pages_blocks_faq_accordion" CASCADE;
  DROP TABLE "cb_blts" CASCADE;
  DROP TABLE "pages_blocks_cta_banner" CASCADE;
  DROP TABLE "tc_items" CASCADE;
  DROP TABLE "pages_blocks_testimonials_carousel" CASCADE;
  DROP TABLE "sg_pills" CASCADE;
  DROP TABLE "sg_blts" CASCADE;
  DROP TABLE "sg_items" CASCADE;
  DROP TABLE "pages_blocks_services_grid" CASCADE;
  DROP TABLE "ps_items" CASCADE;
  DROP TABLE "pages_blocks_portfolio_showcase" CASCADE;
  DROP TABLE "pr_paras" CASCADE;
  DROP TABLE "pr_cntrs" CASCADE;
  DROP TABLE "pr_boxes" CASCADE;
  DROP TABLE "pages_blocks_proof_stats" CASCADE;
  DROP TABLE "pt_blts" CASCADE;
  DROP TABLE "pt_steps" CASCADE;
  DROP TABLE "pages_blocks_process_timeline" CASCADE;
  DROP TABLE "pr_pln_b" CASCADE;
  DROP TABLE "pr_plans" CASCADE;
  DROP TABLE "pages_blocks_pricing_table" CASCADE;
  DROP TABLE "tb_paras" CASCADE;
  DROP TABLE "tb_items" CASCADE;
  DROP TABLE "pages_blocks_text_box" CASCADE;
  DROP TABLE "pages_blocks_form_block" CASCADE;
  DROP TABLE "cnt_ql" CASCADE;
  DROP TABLE "pages_blocks_contact_hero" CASCADE;
  DROP TABLE "pages_blocks_contact_form" CASCADE;
  DROP TABLE "cnt_offices" CASCADE;
  DROP TABLE "pages_blocks_contact_offices" CASCADE;
  DROP TABLE "cd_soc" CASCADE;
  DROP TABLE "pages_blocks_contact_details" CASCADE;
  DROP TABLE "rq_cnts" CASCADE;
  DROP TABLE "rq_bdgs" CASCADE;
  DROP TABLE "rq_tests" CASCADE;
  DROP TABLE "rq_bopts" CASCADE;
  DROP TABLE "pages_blocks_request_quote_hero" CASCADE;
  DROP TABLE "pages_blocks_career_apply" CASCADE;
  DROP TABLE "at_miles" CASCADE;
  DROP TABLE "pages_blocks_about_timeline" CASCADE;
  DROP TABLE "af_items" CASCADE;
  DROP TABLE "pages_blocks_about_founders" CASCADE;
  DROP TABLE "lg_imgs" CASCADE;
  DROP TABLE "pages_blocks_life_gallery" CASCADE;
  DROP TABLE "owp_flts" CASCADE;
  DROP TABLE "owp_alinks" CASCADE;
  DROP TABLE "owp_projs" CASCADE;
  DROP TABLE "pages_blocks_our_work_projects" CASCADE;
  DROP TABLE "hc_pts" CASCADE;
  DROP TABLE "hc_items" CASCADE;
  DROP TABLE "pages_blocks_hours_comparison" CASCADE;
  DROP TABLE "cb_items" CASCADE;
  DROP TABLE "pages_blocks_cro_barriers" CASCADE;
  DROP TABLE "ef_items" CASCADE;
  DROP TABLE "pages_blocks_evaluation_framework" CASCADE;
  DROP TABLE "wld_cols" CASCADE;
  DROP TABLE "wld_rows" CASCADE;
  DROP TABLE "pages_blocks_white_label_delivery" CASCADE;
  DROP TABLE "ba_pts" CASCADE;
  DROP TABLE "ba_apps" CASCADE;
  DROP TABLE "ba_prfs" CASCADE;
  DROP TABLE "pages_blocks_b2b_architecture" CASCADE;
  DROP TABLE "rh_pts" CASCADE;
  DROP TABLE "rh_clnks" CASCADE;
  DROP TABLE "rh_cats" CASCADE;
  DROP TABLE "pages_blocks_resources_hub" CASCADE;
  DROP TABLE "tfb_items" CASCADE;
  DROP TABLE "pages_blocks_theme_features_banner" CASCADE;
  DROP TABLE "aed_tools" CASCADE;
  DROP TABLE "pages_blocks_ai_empowered_delivery" CASCADE;
  DROP TABLE "hspa_paras" CASCADE;
  DROP TABLE "hspa_cntrs" CASCADE;
  DROP TABLE "pages_blocks_home_shopify_plus_agency" CASCADE;
  DROP TABLE "hcs_items" CASCADE;
  DROP TABLE "pages_blocks_home_commerce_solutions" CASCADE;
  DROP TABLE "hsw_projs" CASCADE;
  DROP TABLE "pages_blocks_home_selected_work" CASCADE;
  DROP TABLE "hi_items" CASCADE;
  DROP TABLE "pages_blocks_home_insights" CASCADE;
  DROP TABLE "ct_dtls" CASCADE;
  DROP TABLE "ct_items" CASCADE;
  DROP TABLE "pages_blocks_credential_tabs" CASCADE;
  DROP TABLE "pdp_items" CASCADE;
  DROP TABLE "pages_blocks_partner_directory_proof" CASCADE;
  DROP TABLE "ca_points" CASCADE;
  DROP TABLE "pages_blocks_cro_assessment" CASCADE;
  DROP TABLE "ss_ftrs" CASCADE;
  DROP TABLE "ss_items" CASCADE;
  DROP TABLE "pages_blocks_support_scenarios" CASCADE;
  DROP TABLE "pages_blocks_about_story" CASCADE;
  DROP TABLE "av_vals" CASCADE;
  DROP TABLE "pages_blocks_about_values" CASCADE;
  DROP TABLE "lch_vals" CASCADE;
  DROP TABLE "pages_blocks_life_culture_hiring" CASCADE;
  DROP TABLE "co_locs" CASCADE;
  DROP TABLE "co_jlocs" CASCADE;
  DROP TABLE "co_jobs" CASCADE;
  DROP TABLE "pages_blocks_career_opportunities" CASCADE;
  DROP TABLE "ht_items" CASCADE;
  DROP TABLE "pages_blocks_hours_tasks" CASCADE;
  DROP TABLE "mac_hdrs" CASCADE;
  DROP TABLE "mac_rows" CASCADE;
  DROP TABLE "pages_blocks_mobile_app_comparison" CASCADE;
  DROP TABLE "ssm_tags" CASCADE;
  DROP TABLE "ssm_urls" CASCADE;
  DROP TABLE "ssm_chks" CASCADE;
  DROP TABLE "pages_blocks_seo_safe_migration" CASCADE;
  DROP TABLE "tca_pts" CASCADE;
  DROP TABLE "tca_cards" CASCADE;
  DROP TABLE "pages_blocks_theme_customization_approach" CASCADE;
  DROP TABLE "mp_sbitems" CASCADE;
  DROP TABLE "mp_sboxes" CASCADE;
  DROP TABLE "mp_catitems" CASCADE;
  DROP TABLE "mp_cats" CASCADE;
  DROP TABLE "mp_steps" CASCADE;
  DROP TABLE "pages_blocks_migration_process" CASCADE;
  DROP TABLE "icd_items" CASCADE;
  DROP TABLE "pages_blocks_industry_custom_dev" CASCADE;
  DROP TABLE "sab_items" CASCADE;
  DROP TABLE "pages_blocks_shopify_app_benefits" CASCADE;
  DROP TABLE "smd_badges" CASCADE;
  DROP TABLE "smd_cards" CASCADE;
  DROP TABLE "pages_blocks_shopify_mobile_app_dtc" CASCADE;
  DROP TABLE "sme_pts" CASCADE;
  DROP TABLE "sme_moments" CASCADE;
  DROP TABLE "pages_blocks_shopify_mobile_app_experience" CASCADE;
  DROP TABLE "maw_items" CASCADE;
  DROP TABLE "pages_blocks_mobile_app_work" CASCADE;
  DROP TABLE "ap_items" CASCADE;
  DROP TABLE "pages_blocks_architecture_patterns" CASCADE;
  DROP TABLE "pages_blocks_tech_keywords" CASCADE;
  DROP TABLE "sa_items" CASCADE;
  DROP TABLE "pages_blocks_shopify_apps_directory" CASCADE;
  DROP TABLE "rst_intro" CASCADE;
  DROP TABLE "rst_paras" CASCADE;
  DROP TABLE "rst_blts" CASCADE;
  DROP TABLE "rst_close" CASCADE;
  DROP TABLE "rst_items" CASCADE;
  DROP TABLE "pages_blocks_risks_shopify_topics" CASCADE;
  DROP TABLE "dr_items" CASCADE;
  DROP TABLE "pages_blocks_design_reasons" CASCADE;
  DROP TABLE "wls_items" CASCADE;
  DROP TABLE "pages_blocks_white_label_services" CASCADE;
  DROP TABLE "wlst_items" CASCADE;
  DROP TABLE "pages_blocks_white_label_stats" CASCADE;
  DROP TABLE "wlw_items" CASCADE;
  DROP TABLE "pages_blocks_white_label_why" CASCADE;
  DROP TABLE "sb2b_paras" CASCADE;
  DROP TABLE "sb2b_ftrs" CASCADE;
  DROP TABLE "sb2b_btns" CASCADE;
  DROP TABLE "sb2b_meta" CASCADE;
  DROP TABLE "pages_blocks_b2b_smart_b2b" CASCADE;
  DROP TABLE "vk_items" CASCADE;
  DROP TABLE "pages_blocks_verified_knowledge" CASCADE;
  DROP TABLE "cas_paras" CASCADE;
  DROP TABLE "cas_items" CASCADE;
  DROP TABLE "pages_blocks_certified_agency_support" CASCADE;
  DROP TABLE "csrv_items" CASCADE;
  DROP TABLE "pages_blocks_certified_services" CASCADE;
  DROP TABLE "cri_bmet" CASCADE;
  DROP TABLE "cri_amet" CASCADE;
  DROP TABLE "pages_blocks_cro_revenue_impact" CASCADE;
  DROP TABLE "cros_items" CASCADE;
  DROP TABLE "pages_blocks_cro_services" CASCADE;
  DROP TABLE "crop_steps" CASCADE;
  DROP TABLE "pages_blocks_cro_process" CASCADE;
  DROP TABLE "crow_paras" CASCADE;
  DROP TABLE "crow_pts" CASCADE;
  DROP TABLE "pages_blocks_cro_why" CASCADE;
  DROP TABLE "croe_ftrs" CASCADE;
  DROP TABLE "croe_items" CASCADE;
  DROP TABLE "pages_blocks_cro_engagement" CASCADE;
  DROP TABLE "tbi_cards" CASCADE;
  DROP TABLE "pages_blocks_team_behind_it" CASCADE;
  DROP TABLE "hau_cards" CASCADE;
  DROP TABLE "pages_blocks_how_agencies_use" CASCADE;
  DROP TABLE "at_km" CASCADE;
  DROP TABLE "at_dl" CASCADE;
  DROP TABLE "pages_blocks_about_team" CASCADE;
  DROP TABLE "owcs_chps" CASCADE;
  DROP TABLE "owcs_items" CASCADE;
  DROP TABLE "pages_blocks_our_work_case_studies" CASCADE;
  DROP TABLE "rb_arts" CASCADE;
  DROP TABLE "pages_blocks_resources_blog" CASCADE;
  DROP TABLE "rs_paras" CASCADE;
  DROP TABLE "rs_revs" CASCADE;
  DROP TABLE "pages_blocks_resources_story" CASCADE;
  DROP TABLE "rt_stats" CASCADE;
  DROP TABLE "pages_blocks_resources_trust" CASCADE;
  DROP TABLE "bdc_bens" CASCADE;
  DROP TABLE "pages_blocks_book_discovery_call" CASCADE;
  DROP TABLE "sm_chld" CASCADE;
  DROP TABLE "sm_links" CASCADE;
  DROP TABLE "pages_blocks_site_map" CASCADE;
  DROP TABLE "pp_pr" CASCADE;
  DROP TABLE "pp_pts" CASCADE;
  DROP TABLE "pp_its" CASCADE;
  DROP TABLE "pp_secs" CASCADE;
  DROP TABLE "pages_blocks_privacy_policy" CASCADE;
  DROP TABLE "tos_pr" CASCADE;
  DROP TABLE "tos_it" CASCADE;
  DROP TABLE "tos_cp" CASCADE;
  DROP TABLE "tos_secs" CASCADE;
  DROP TABLE "pages_blocks_terms_of_service" CASCADE;
  DROP TABLE "pages_blocks_thank_you" CASCADE;
  DROP TABLE "nl_locs" CASCADE;
  DROP TABLE "pages_blocks_national_locations" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "_sh_eb_v" CASCADE;
  DROP TABLE "_sh_paras_v" CASCADE;
  DROP TABLE "_sh_hl_v" CASCADE;
  DROP TABLE "_sh_pkgs_v" CASCADE;
  DROP TABLE "_sh_stats_v" CASCADE;
  DROP TABLE "_sh_ts_s_v" CASCADE;
  DROP TABLE "_sh_scrls_v" CASCADE;
  DROP TABLE "_sh_shwcs_v" CASCADE;
  DROP TABLE "_sh_bdgs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_service_hero" CASCADE;
  DROP TABLE "_bp_items_v" CASCADE;
  DROP TABLE "_bp_titems_v" CASCADE;
  DROP TABLE "_bp_tcats_v" CASCADE;
  DROP TABLE "_pages_v_blocks_brand_partners" CASCADE;
  DROP TABLE "_fa_apts_v" CASCADE;
  DROP TABLE "_fa_list_v" CASCADE;
  DROP TABLE "_fa_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_accordion" CASCADE;
  DROP TABLE "_cb_blts_v" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_banner" CASCADE;
  DROP TABLE "_tc_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonials_carousel" CASCADE;
  DROP TABLE "_sg_pills_v" CASCADE;
  DROP TABLE "_sg_blts_v" CASCADE;
  DROP TABLE "_sg_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_services_grid" CASCADE;
  DROP TABLE "_ps_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_portfolio_showcase" CASCADE;
  DROP TABLE "_pr_paras_v" CASCADE;
  DROP TABLE "_pr_cntrs_v" CASCADE;
  DROP TABLE "_pr_boxes_v" CASCADE;
  DROP TABLE "_pages_v_blocks_proof_stats" CASCADE;
  DROP TABLE "_pt_blts_v" CASCADE;
  DROP TABLE "_pt_steps_v" CASCADE;
  DROP TABLE "_pages_v_blocks_process_timeline" CASCADE;
  DROP TABLE "_pr_pln_b_v" CASCADE;
  DROP TABLE "_pr_plans_v" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_table" CASCADE;
  DROP TABLE "_tb_paras_v" CASCADE;
  DROP TABLE "_tb_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_text_box" CASCADE;
  DROP TABLE "_pages_v_blocks_form_block" CASCADE;
  DROP TABLE "_cnt_ql_v" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_form" CASCADE;
  DROP TABLE "_cnt_offices_v" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_offices" CASCADE;
  DROP TABLE "_cd_soc_v" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_details" CASCADE;
  DROP TABLE "_rq_cnts_v" CASCADE;
  DROP TABLE "_rq_bdgs_v" CASCADE;
  DROP TABLE "_rq_tests_v" CASCADE;
  DROP TABLE "_rq_bopts_v" CASCADE;
  DROP TABLE "_pages_v_blocks_request_quote_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_career_apply" CASCADE;
  DROP TABLE "_at_miles_v" CASCADE;
  DROP TABLE "_pages_v_blocks_about_timeline" CASCADE;
  DROP TABLE "_af_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_about_founders" CASCADE;
  DROP TABLE "_lg_imgs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_life_gallery" CASCADE;
  DROP TABLE "_owp_flts_v" CASCADE;
  DROP TABLE "_owp_alinks_v" CASCADE;
  DROP TABLE "_owp_projs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_our_work_projects" CASCADE;
  DROP TABLE "_hc_pts_v" CASCADE;
  DROP TABLE "_hc_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_hours_comparison" CASCADE;
  DROP TABLE "_cb_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_cro_barriers" CASCADE;
  DROP TABLE "_ef_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_evaluation_framework" CASCADE;
  DROP TABLE "_wld_cols_v" CASCADE;
  DROP TABLE "_wld_rows_v" CASCADE;
  DROP TABLE "_pages_v_blocks_white_label_delivery" CASCADE;
  DROP TABLE "_ba_pts_v" CASCADE;
  DROP TABLE "_ba_apps_v" CASCADE;
  DROP TABLE "_ba_prfs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_b2b_architecture" CASCADE;
  DROP TABLE "_rh_pts_v" CASCADE;
  DROP TABLE "_rh_clnks_v" CASCADE;
  DROP TABLE "_rh_cats_v" CASCADE;
  DROP TABLE "_pages_v_blocks_resources_hub" CASCADE;
  DROP TABLE "_tfb_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_theme_features_banner" CASCADE;
  DROP TABLE "_aed_tools_v" CASCADE;
  DROP TABLE "_pages_v_blocks_ai_empowered_delivery" CASCADE;
  DROP TABLE "_hspa_paras_v" CASCADE;
  DROP TABLE "_hspa_cntrs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_home_shopify_plus_agency" CASCADE;
  DROP TABLE "_hcs_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_home_commerce_solutions" CASCADE;
  DROP TABLE "_hsw_projs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_home_selected_work" CASCADE;
  DROP TABLE "_hi_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_home_insights" CASCADE;
  DROP TABLE "_ct_dtls_v" CASCADE;
  DROP TABLE "_ct_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_credential_tabs" CASCADE;
  DROP TABLE "_pdp_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_directory_proof" CASCADE;
  DROP TABLE "_ca_points_v" CASCADE;
  DROP TABLE "_pages_v_blocks_cro_assessment" CASCADE;
  DROP TABLE "_ss_ftrs_v" CASCADE;
  DROP TABLE "_ss_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_support_scenarios" CASCADE;
  DROP TABLE "_pages_v_blocks_about_story" CASCADE;
  DROP TABLE "_av_vals_v" CASCADE;
  DROP TABLE "_pages_v_blocks_about_values" CASCADE;
  DROP TABLE "_lch_vals_v" CASCADE;
  DROP TABLE "_pages_v_blocks_life_culture_hiring" CASCADE;
  DROP TABLE "_co_locs_v" CASCADE;
  DROP TABLE "_co_jlocs_v" CASCADE;
  DROP TABLE "_co_jobs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_career_opportunities" CASCADE;
  DROP TABLE "_ht_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_hours_tasks" CASCADE;
  DROP TABLE "_mac_hdrs_v" CASCADE;
  DROP TABLE "_mac_rows_v" CASCADE;
  DROP TABLE "_pages_v_blocks_mobile_app_comparison" CASCADE;
  DROP TABLE "_ssm_tags_v" CASCADE;
  DROP TABLE "_ssm_urls_v" CASCADE;
  DROP TABLE "_ssm_chks_v" CASCADE;
  DROP TABLE "_pages_v_blocks_seo_safe_migration" CASCADE;
  DROP TABLE "_tca_pts_v" CASCADE;
  DROP TABLE "_tca_cards_v" CASCADE;
  DROP TABLE "_pages_v_blocks_theme_customization_approach" CASCADE;
  DROP TABLE "_mp_sbitems_v" CASCADE;
  DROP TABLE "_mp_sboxes_v" CASCADE;
  DROP TABLE "_mp_catitems_v" CASCADE;
  DROP TABLE "_mp_cats_v" CASCADE;
  DROP TABLE "_mp_steps_v" CASCADE;
  DROP TABLE "_pages_v_blocks_migration_process" CASCADE;
  DROP TABLE "_icd_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_industry_custom_dev" CASCADE;
  DROP TABLE "_sab_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_shopify_app_benefits" CASCADE;
  DROP TABLE "_smd_badges_v" CASCADE;
  DROP TABLE "_smd_cards_v" CASCADE;
  DROP TABLE "_pages_v_blocks_shopify_mobile_app_dtc" CASCADE;
  DROP TABLE "_sme_pts_v" CASCADE;
  DROP TABLE "_sme_moments_v" CASCADE;
  DROP TABLE "_pages_v_blocks_shopify_mobile_app_experience" CASCADE;
  DROP TABLE "_maw_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_mobile_app_work" CASCADE;
  DROP TABLE "_ap_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_architecture_patterns" CASCADE;
  DROP TABLE "_pages_v_blocks_tech_keywords" CASCADE;
  DROP TABLE "_sa_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_shopify_apps_directory" CASCADE;
  DROP TABLE "_rst_intro_v" CASCADE;
  DROP TABLE "_rst_paras_v" CASCADE;
  DROP TABLE "_rst_blts_v" CASCADE;
  DROP TABLE "_rst_close_v" CASCADE;
  DROP TABLE "_rst_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_risks_shopify_topics" CASCADE;
  DROP TABLE "_dr_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_design_reasons" CASCADE;
  DROP TABLE "_wls_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_white_label_services" CASCADE;
  DROP TABLE "_wlst_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_white_label_stats" CASCADE;
  DROP TABLE "_wlw_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_white_label_why" CASCADE;
  DROP TABLE "_sb2b_paras_v" CASCADE;
  DROP TABLE "_sb2b_ftrs_v" CASCADE;
  DROP TABLE "_sb2b_btns_v" CASCADE;
  DROP TABLE "_sb2b_meta_v" CASCADE;
  DROP TABLE "_pages_v_blocks_b2b_smart_b2b" CASCADE;
  DROP TABLE "_vk_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_verified_knowledge" CASCADE;
  DROP TABLE "_cas_paras_v" CASCADE;
  DROP TABLE "_cas_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_certified_agency_support" CASCADE;
  DROP TABLE "_csrv_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_certified_services" CASCADE;
  DROP TABLE "_cri_bmet_v" CASCADE;
  DROP TABLE "_cri_amet_v" CASCADE;
  DROP TABLE "_pages_v_blocks_cro_revenue_impact" CASCADE;
  DROP TABLE "_cros_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_cro_services" CASCADE;
  DROP TABLE "_crop_steps_v" CASCADE;
  DROP TABLE "_pages_v_blocks_cro_process" CASCADE;
  DROP TABLE "_crow_paras_v" CASCADE;
  DROP TABLE "_crow_pts_v" CASCADE;
  DROP TABLE "_pages_v_blocks_cro_why" CASCADE;
  DROP TABLE "_croe_ftrs_v" CASCADE;
  DROP TABLE "_croe_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_cro_engagement" CASCADE;
  DROP TABLE "_tbi_cards_v" CASCADE;
  DROP TABLE "_pages_v_blocks_team_behind_it" CASCADE;
  DROP TABLE "_hau_cards_v" CASCADE;
  DROP TABLE "_pages_v_blocks_how_agencies_use" CASCADE;
  DROP TABLE "_at_km_v" CASCADE;
  DROP TABLE "_at_dl_v" CASCADE;
  DROP TABLE "_pages_v_blocks_about_team" CASCADE;
  DROP TABLE "_owcs_chps_v" CASCADE;
  DROP TABLE "_owcs_items_v" CASCADE;
  DROP TABLE "_pages_v_blocks_our_work_case_studies" CASCADE;
  DROP TABLE "_rb_arts_v" CASCADE;
  DROP TABLE "_pages_v_blocks_resources_blog" CASCADE;
  DROP TABLE "_rs_paras_v" CASCADE;
  DROP TABLE "_rs_revs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_resources_story" CASCADE;
  DROP TABLE "_rt_stats_v" CASCADE;
  DROP TABLE "_pages_v_blocks_resources_trust" CASCADE;
  DROP TABLE "_bdc_bens_v" CASCADE;
  DROP TABLE "_pages_v_blocks_book_discovery_call" CASCADE;
  DROP TABLE "_sm_chld_v" CASCADE;
  DROP TABLE "_sm_links_v" CASCADE;
  DROP TABLE "_pages_v_blocks_site_map" CASCADE;
  DROP TABLE "_pp_pr_v" CASCADE;
  DROP TABLE "_pp_pts_v" CASCADE;
  DROP TABLE "_pp_its_v" CASCADE;
  DROP TABLE "_pp_secs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_privacy_policy" CASCADE;
  DROP TABLE "_tos_pr_v" CASCADE;
  DROP TABLE "_tos_it_v" CASCADE;
  DROP TABLE "_tos_cp_v" CASCADE;
  DROP TABLE "_tos_secs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_terms_of_service" CASCADE;
  DROP TABLE "_pages_v_blocks_thank_you" CASCADE;
  DROP TABLE "_nl_locs_v" CASCADE;
  DROP TABLE "_pages_v_blocks_national_locations" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "forms_blocks_checkbox" CASCADE;
  DROP TABLE "forms_blocks_country" CASCADE;
  DROP TABLE "forms_blocks_email" CASCADE;
  DROP TABLE "forms_blocks_message" CASCADE;
  DROP TABLE "forms_blocks_number" CASCADE;
  DROP TABLE "forms_blocks_select_options" CASCADE;
  DROP TABLE "forms_blocks_select" CASCADE;
  DROP TABLE "forms_blocks_state" CASCADE;
  DROP TABLE "forms_blocks_text" CASCADE;
  DROP TABLE "forms_blocks_textarea" CASCADE;
  DROP TABLE "forms_blocks_upload_mime_types" CASCADE;
  DROP TABLE "forms_blocks_upload" CASCADE;
  DROP TABLE "forms_emails" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "forms_rels" CASCADE;
  DROP TABLE "form_submissions_submission_data" CASCADE;
  DROP TABLE "form_submissions_submission_uploads" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "form_submissions_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "navigation_header_nav_sub_items" CASCADE;
  DROP TABLE "navigation_header_nav" CASCADE;
  DROP TABLE "navigation_footer_columns_links" CASCADE;
  DROP TABLE "navigation_footer_columns" CASCADE;
  DROP TABLE "nav_ft_awards" CASCADE;
  DROP TABLE "navigation_footer_bottom_links" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "site_settings_social_links" CASCADE;
  DROP TABLE "ss_llms_met" CASCADE;
  DROP TABLE "ss_llms_srv" CASCADE;
  DROP TABLE "ss_llms_mig" CASCADE;
  DROP TABLE "ss_llms_cap" CASCADE;
  DROP TABLE "ss_llms_cs" CASCADE;
  DROP TABLE "ss_llms_det" CASCADE;
  DROP TABLE "ss_llms_tech" CASCADE;
  DROP TABLE "ss_llms_geo" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "csp_arch_techs" CASCADE;
  DROP TABLE "csp_arch_inds" CASCADE;
  DROP TABLE "csp_b_cs_archive" CASCADE;
  DROP TABLE "csp_sh_eb" CASCADE;
  DROP TABLE "csp_sh_paras" CASCADE;
  DROP TABLE "csp_sh_hl" CASCADE;
  DROP TABLE "csp_sh_pkgs" CASCADE;
  DROP TABLE "csp_sh_stats" CASCADE;
  DROP TABLE "csp_sh_ts_s" CASCADE;
  DROP TABLE "csp_sh_scrls" CASCADE;
  DROP TABLE "csp_sh_shwcs" CASCADE;
  DROP TABLE "csp_sh_bdgs" CASCADE;
  DROP TABLE "csp_b_service_hero" CASCADE;
  DROP TABLE "csp_bp_items" CASCADE;
  DROP TABLE "csp_bp_titems" CASCADE;
  DROP TABLE "csp_bp_tcats" CASCADE;
  DROP TABLE "csp_b_brand_partners" CASCADE;
  DROP TABLE "csp_tc_items" CASCADE;
  DROP TABLE "csp_b_testimonials_carousel" CASCADE;
  DROP TABLE "csp_fa_apts" CASCADE;
  DROP TABLE "csp_fa_list" CASCADE;
  DROP TABLE "csp_fa_items" CASCADE;
  DROP TABLE "csp_b_faq_accordion" CASCADE;
  DROP TABLE "csp_cb_blts" CASCADE;
  DROP TABLE "csp_b_cta_banner" CASCADE;
  DROP TABLE "csp_seo_kw" CASCADE;
  DROP TABLE "csp" CASCADE;
  DROP TABLE "blp_arch_cats" CASCADE;
  DROP TABLE "blp_b_blogs_archive" CASCADE;
  DROP TABLE "blp_sh_eb" CASCADE;
  DROP TABLE "blp_sh_paras" CASCADE;
  DROP TABLE "blp_sh_hl" CASCADE;
  DROP TABLE "blp_sh_pkgs" CASCADE;
  DROP TABLE "blp_sh_stats" CASCADE;
  DROP TABLE "blp_sh_ts_s" CASCADE;
  DROP TABLE "blp_sh_scrls" CASCADE;
  DROP TABLE "blp_sh_shwcs" CASCADE;
  DROP TABLE "blp_sh_bdgs" CASCADE;
  DROP TABLE "blp_b_service_hero" CASCADE;
  DROP TABLE "blp_bp_items" CASCADE;
  DROP TABLE "blp_bp_titems" CASCADE;
  DROP TABLE "blp_bp_tcats" CASCADE;
  DROP TABLE "blp_b_brand_partners" CASCADE;
  DROP TABLE "blp_tc_items" CASCADE;
  DROP TABLE "blp_b_testimonials_carousel" CASCADE;
  DROP TABLE "blp_fa_apts" CASCADE;
  DROP TABLE "blp_fa_list" CASCADE;
  DROP TABLE "blp_fa_items" CASCADE;
  DROP TABLE "blp_b_faq_accordion" CASCADE;
  DROP TABLE "blp_cb_blts" CASCADE;
  DROP TABLE "blp_b_cta_banner" CASCADE;
  DROP TABLE "blp_seo_kw" CASCADE;
  DROP TABLE "blp" CASCADE;
  DROP TABLE "nfp" CASCADE;
  DROP TYPE "public"."enum_posts_blocks_blog_heading_level";
  DROP TYPE "public"."enum_posts_blocks_blog_image_with_content_heading_level";
  DROP TYPE "public"."enum_posts_blocks_blog_divider_style";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_blocks_blog_heading_level";
  DROP TYPE "public"."enum__posts_v_blocks_blog_image_with_content_heading_level";
  DROP TYPE "public"."enum__posts_v_blocks_blog_divider_style";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_cs_pa_nodes_variant";
  DROP TYPE "public"."enum_case_studies_status";
  DROP TYPE "public"."enum__cs_pa_nodes_v_variant";
  DROP TYPE "public"."enum__case_studies_v_version_status";
  DROP TYPE "public"."enum_pages_blocks_service_hero_variant";
  DROP TYPE "public"."enum_pages_blocks_service_hero_mobile_badge_layout";
  DROP TYPE "public"."enum_pages_blocks_service_hero_hero_component";
  DROP TYPE "public"."enum_pages_blocks_service_hero_body_layout";
  DROP TYPE "public"."enum_pages_blocks_service_hero_tablet_media_visibility";
  DROP TYPE "public"."enum_pages_blocks_service_hero_background_color";
  DROP TYPE "public"."enum_pages_blocks_service_hero_container_variant";
  DROP TYPE "public"."enum_pages_blocks_service_hero_title_accent_tag";
  DROP TYPE "public"."enum_pages_blocks_service_hero_title_accent_position";
  DROP TYPE "public"."enum_pages_blocks_service_hero_secondary_cta_target";
  DROP TYPE "public"."enum_pages_blocks_service_hero_showcase_layout";
  DROP TYPE "public"."enum_pages_blocks_service_hero_image_blend";
  DROP TYPE "public"."enum_pages_blocks_service_hero_image_alignment";
  DROP TYPE "public"."enum_pages_blocks_service_hero_max_width";
  DROP TYPE "public"."enum_bp_items_row";
  DROP TYPE "public"."enum_pages_blocks_brand_partners_variant";
  DROP TYPE "public"."enum_pages_blocks_brand_partners_tools_style";
  DROP TYPE "public"."enum_pages_blocks_brand_partners_density";
  DROP TYPE "public"."enum_pages_blocks_brand_partners_mobile_spacing";
  DROP TYPE "public"."enum_fa_items_list_position";
  DROP TYPE "public"."enum_pages_blocks_faq_accordion_container_variant";
  DROP TYPE "public"."enum_pages_blocks_faq_accordion_variant";
  DROP TYPE "public"."enum_pages_blocks_faq_accordion_icon_variant";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_variant";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_description_size";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_image_position";
  DROP TYPE "public"."enum_pages_blocks_testimonials_carousel_variant";
  DROP TYPE "public"."enum_pages_blocks_services_grid_variant";
  DROP TYPE "public"."enum_pages_blocks_services_grid_card_variant";
  DROP TYPE "public"."enum_pages_blocks_services_grid_columns";
  DROP TYPE "public"."enum_pages_blocks_services_grid_header_layout";
  DROP TYPE "public"."enum_pages_blocks_services_grid_catalog_theme";
  DROP TYPE "public"."enum_pages_blocks_services_grid_icon_kind";
  DROP TYPE "public"."enum_pages_blocks_portfolio_showcase_variant";
  DROP TYPE "public"."enum_pages_blocks_portfolio_showcase_columns";
  DROP TYPE "public"."enum_pages_blocks_portfolio_showcase_header_layout";
  DROP TYPE "public"."enum_pages_blocks_portfolio_showcase_card_variant";
  DROP TYPE "public"."enum_pages_blocks_proof_stats_variant";
  DROP TYPE "public"."enum_pages_blocks_proof_stats_columns";
  DROP TYPE "public"."enum_pages_blocks_proof_stats_theme";
  DROP TYPE "public"."enum_pages_blocks_proof_stats_eyebrow_variant";
  DROP TYPE "public"."enum_pages_blocks_process_timeline_variant";
  DROP TYPE "public"."enum_pages_blocks_process_timeline_columns";
  DROP TYPE "public"."enum_pages_blocks_process_timeline_eyebrow_variant";
  DROP TYPE "public"."enum_pages_blocks_process_timeline_card_variant";
  DROP TYPE "public"."enum_pages_blocks_pricing_table_variant";
  DROP TYPE "public"."enum_pages_blocks_text_box_variant";
  DROP TYPE "public"."enum_pages_blocks_form_block_container_width";
  DROP TYPE "public"."enum_owp_projs_platform";
  DROP TYPE "public"."enum_pages_blocks_evaluation_framework_theme";
  DROP TYPE "public"."enum_pages_blocks_ai_empowered_delivery_variant";
  DROP TYPE "public"."enum_hspa_cntrs_tone";
  DROP TYPE "public"."enum_hsw_projs_media_type";
  DROP TYPE "public"."enum_pdp_items_kind";
  DROP TYPE "public"."enum_pages_blocks_life_culture_hiring_variant";
  DROP TYPE "public"."enum_co_locs_slug";
  DROP TYPE "public"."enum_pages_blocks_migration_process_title_align";
  DROP TYPE "public"."enum_pages_blocks_migration_process_variant";
  DROP TYPE "public"."enum_pages_blocks_shopify_mobile_app_experience_columns";
  DROP TYPE "public"."enum_pages_blocks_team_behind_it_secondary_cta_variant";
  DROP TYPE "public"."enum_pp_secs_level";
  DROP TYPE "public"."enum_pages_blocks_thank_you_button_placement";
  DROP TYPE "public"."enum_pages_seo_page_schema_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_variant";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_mobile_badge_layout";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_hero_component";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_body_layout";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_tablet_media_visibility";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_background_color";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_container_variant";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_title_accent_tag";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_title_accent_position";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_secondary_cta_target";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_showcase_layout";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_image_blend";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_image_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_service_hero_max_width";
  DROP TYPE "public"."enum__bp_items_v_row";
  DROP TYPE "public"."enum__pages_v_blocks_brand_partners_variant";
  DROP TYPE "public"."enum__pages_v_blocks_brand_partners_tools_style";
  DROP TYPE "public"."enum__pages_v_blocks_brand_partners_density";
  DROP TYPE "public"."enum__pages_v_blocks_brand_partners_mobile_spacing";
  DROP TYPE "public"."enum__fa_items_v_list_position";
  DROP TYPE "public"."enum__pages_v_blocks_faq_accordion_container_variant";
  DROP TYPE "public"."enum__pages_v_blocks_faq_accordion_variant";
  DROP TYPE "public"."enum__pages_v_blocks_faq_accordion_icon_variant";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_variant";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_description_size";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_image_position";
  DROP TYPE "public"."enum__pages_v_blocks_testimonials_carousel_variant";
  DROP TYPE "public"."enum__pages_v_blocks_services_grid_variant";
  DROP TYPE "public"."enum__pages_v_blocks_services_grid_card_variant";
  DROP TYPE "public"."enum__pages_v_blocks_services_grid_columns";
  DROP TYPE "public"."enum__pages_v_blocks_services_grid_header_layout";
  DROP TYPE "public"."enum__pages_v_blocks_services_grid_catalog_theme";
  DROP TYPE "public"."enum__pages_v_blocks_services_grid_icon_kind";
  DROP TYPE "public"."enum__pages_v_blocks_portfolio_showcase_variant";
  DROP TYPE "public"."enum__pages_v_blocks_portfolio_showcase_columns";
  DROP TYPE "public"."enum__pages_v_blocks_portfolio_showcase_header_layout";
  DROP TYPE "public"."enum__pages_v_blocks_portfolio_showcase_card_variant";
  DROP TYPE "public"."enum__pages_v_blocks_proof_stats_variant";
  DROP TYPE "public"."enum__pages_v_blocks_proof_stats_columns";
  DROP TYPE "public"."enum__pages_v_blocks_proof_stats_theme";
  DROP TYPE "public"."enum__pages_v_blocks_proof_stats_eyebrow_variant";
  DROP TYPE "public"."enum__pages_v_blocks_process_timeline_variant";
  DROP TYPE "public"."enum__pages_v_blocks_process_timeline_columns";
  DROP TYPE "public"."enum__pages_v_blocks_process_timeline_eyebrow_variant";
  DROP TYPE "public"."enum__pages_v_blocks_process_timeline_card_variant";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_table_variant";
  DROP TYPE "public"."enum__pages_v_blocks_text_box_variant";
  DROP TYPE "public"."enum__pages_v_blocks_form_block_container_width";
  DROP TYPE "public"."enum__owp_projs_v_platform";
  DROP TYPE "public"."enum__pages_v_blocks_evaluation_framework_theme";
  DROP TYPE "public"."enum__pages_v_blocks_ai_empowered_delivery_variant";
  DROP TYPE "public"."enum__hspa_cntrs_v_tone";
  DROP TYPE "public"."enum__hsw_projs_v_media_type";
  DROP TYPE "public"."enum__pdp_items_v_kind";
  DROP TYPE "public"."enum__pages_v_blocks_life_culture_hiring_variant";
  DROP TYPE "public"."enum__co_locs_v_slug";
  DROP TYPE "public"."enum__pages_v_blocks_migration_process_title_align";
  DROP TYPE "public"."enum__pages_v_blocks_migration_process_variant";
  DROP TYPE "public"."enum__pages_v_blocks_shopify_mobile_app_experience_columns";
  DROP TYPE "public"."enum__pages_v_blocks_team_behind_it_secondary_cta_variant";
  DROP TYPE "public"."enum__pp_secs_v_level";
  DROP TYPE "public"."enum__pages_v_blocks_thank_you_button_placement";
  DROP TYPE "public"."enum__pages_v_version_seo_page_schema_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_forms_blocks_upload_upload_collection";
  DROP TYPE "public"."enum_forms_confirmation_type";
  DROP TYPE "public"."enum_forms_redirect_type";
  DROP TYPE "public"."enum_nav_hn_cols";
  DROP TYPE "public"."enum_nav_hn_var";
  DROP TYPE "public"."enum_site_settings_social_links_platform";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_variant";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_mobile_bad_c84e28";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_hero_component";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_body_layout";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_tablet_med_366236";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_background_color";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_container_variant";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_title_accent_tag";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_title_acce_633685";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_secondary__9989bc";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t0_showcase_layout";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t1_image_blend";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t1_image_alignment";
  DROP TYPE "public"."e_csp_csp_b_service_hero_t1_max_width";
  DROP TYPE "public"."e_csp_csp_b_brand_partners_brands_row";
  DROP TYPE "public"."e_csp_csp_b_brand_partners_variant";
  DROP TYPE "public"."e_csp_csp_b_brand_partners_tools_style";
  DROP TYPE "public"."e_csp_csp_b_brand_partners_density";
  DROP TYPE "public"."e_csp_csp_b_brand_partners_mobile_spacing";
  DROP TYPE "public"."e_csp_csp_b_testimonials_carousel_variant";
  DROP TYPE "public"."e_csp_csp_b_faq_accordion_faqs_list_position";
  DROP TYPE "public"."e_csp_csp_b_faq_accordion_container_variant";
  DROP TYPE "public"."e_csp_csp_b_faq_accordion_variant";
  DROP TYPE "public"."e_csp_csp_b_faq_accordion_icon_variant";
  DROP TYPE "public"."e_csp_csp_b_cta_banner_variant";
  DROP TYPE "public"."e_csp_csp_b_cta_banner_description_size";
  DROP TYPE "public"."e_csp_csp_b_cta_banner_image_position";
  DROP TYPE "public"."e_blp_arch_cat";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_variant";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_mobile_bad_ba7d4d";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_hero_component";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_body_layout";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_tablet_med_217e33";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_background_color";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_container_variant";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_title_accent_tag";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_title_acce_e749d7";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_secondary__5168a5";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t0_showcase_layout";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t1_image_blend";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t1_image_alignment";
  DROP TYPE "public"."e_blp_blp_b_service_hero_t1_max_width";
  DROP TYPE "public"."e_blp_blp_b_brand_partners_brands_row";
  DROP TYPE "public"."e_blp_blp_b_brand_partners_variant";
  DROP TYPE "public"."e_blp_blp_b_brand_partners_tools_style";
  DROP TYPE "public"."e_blp_blp_b_brand_partners_density";
  DROP TYPE "public"."e_blp_blp_b_brand_partners_mobile_spacing";
  DROP TYPE "public"."e_blp_blp_b_testimonials_carousel_variant";
  DROP TYPE "public"."e_blp_blp_b_faq_accordion_faqs_list_position";
  DROP TYPE "public"."e_blp_blp_b_faq_accordion_container_variant";
  DROP TYPE "public"."e_blp_blp_b_faq_accordion_variant";
  DROP TYPE "public"."e_blp_blp_b_faq_accordion_icon_variant";
  DROP TYPE "public"."e_blp_blp_b_cta_banner_variant";
  DROP TYPE "public"."e_blp_blp_b_cta_banner_description_size";
  DROP TYPE "public"."e_blp_blp_b_cta_banner_image_position";`)
}
