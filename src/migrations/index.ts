import * as migration_20261207_092931_baseline from './20261207_092931_baseline';
import * as migration_20261207_093101_group3_schema_and_leads from './20261207_093101_group3_schema_and_leads';
import * as migration_20261209_043347_magento_approach_hyva_seo from './20261209_043347_magento_approach_hyva_seo';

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
    name: '20261209_043347_magento_approach_hyva_seo'
  },
];
