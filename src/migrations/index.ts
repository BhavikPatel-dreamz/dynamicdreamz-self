import * as migration_20261207_092931_baseline from './20261207_092931_baseline';
import * as migration_20261207_093101_group3_schema_and_leads from './20261207_093101_group3_schema_and_leads';
import * as migration_20261209_043347_magento_approach_hyva_seo from './20261209_043347_magento_approach_hyva_seo';
import * as migration_20261210_051316_blog_highlight_box_and_bullet_heading from './20261210_051316_blog_highlight_box_and_bullet_heading';
import * as migration_20261210_061445_cta_banner_wlp_flex_wrap from './20261210_061445_cta_banner_wlp_flex_wrap';
import * as migration_20261211_061846_engagement_comparison_and_textbox_class from './20261211_061846_engagement_comparison_and_textbox_class';
import * as migration_20261221_080335_lp_and_city_contact_blocks from './20261221_080335_lp_and_city_contact_blocks';

export const migrations = [
  {
    up: migration_20261207_092931_baseline.up,
    down: migration_20261207_092931_baseline.down,
    name: '20261207_092931_baseline',
  },
  {
    up: migration_20261207_093101_group3_schema_and_leads.up,
    down: migration_20261207_093101_group3_schema_and_leads.down,
    name: '20261207_093101_group3_schema_and_leads',
  },
  {
    up: migration_20261209_043347_magento_approach_hyva_seo.up,
    down: migration_20261209_043347_magento_approach_hyva_seo.down,
    name: '20261209_043347_magento_approach_hyva_seo',
  },
  {
    up: migration_20261210_051316_blog_highlight_box_and_bullet_heading.up,
    down: migration_20261210_051316_blog_highlight_box_and_bullet_heading.down,
    name: '20261210_051316_blog_highlight_box_and_bullet_heading',
  },
  {
    up: migration_20261210_061445_cta_banner_wlp_flex_wrap.up,
    down: migration_20261210_061445_cta_banner_wlp_flex_wrap.down,
    name: '20261210_061445_cta_banner_wlp_flex_wrap',
  },
  {
    up: migration_20261211_061846_engagement_comparison_and_textbox_class.up,
    down: migration_20261211_061846_engagement_comparison_and_textbox_class.down,
    name: '20261211_061846_engagement_comparison_and_textbox_class',
  },
  {
    up: migration_20261221_080335_lp_and_city_contact_blocks.up,
    down: migration_20261221_080335_lp_and_city_contact_blocks.down,
    name: '20261221_080335_lp_and_city_contact_blocks'
  },
];
