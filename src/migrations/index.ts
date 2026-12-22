import * as migration_20261220_223133_initial from './20261220_223133_initial';
import * as migration_20261221_132459_seed_fields from './20261221_132459_seed_fields';
import * as migration_20261221_134042_page_table_block from './20261221_134042_page_table_block';
import * as migration_20261221_202256_remove_forms from './20261221_202256_remove_forms';
import * as migration_20261221_202320_contact_cta from './20261221_202320_contact_cta';
import * as migration_20261221_205759_ui_sizes from './20261221_205759_ui_sizes';

export const migrations = [
  {
    up: migration_20261220_223133_initial.up,
    down: migration_20261220_223133_initial.down,
    name: '20261220_223133_initial',
  },
  {
    up: migration_20261221_132459_seed_fields.up,
    down: migration_20261221_132459_seed_fields.down,
    name: '20261221_132459_seed_fields',
  },
  {
    up: migration_20261221_134042_page_table_block.up,
    down: migration_20261221_134042_page_table_block.down,
    name: '20261221_134042_page_table_block',
  },
  {
    up: migration_20261221_202256_remove_forms.up,
    down: migration_20261221_202256_remove_forms.down,
    name: '20261221_202256_remove_forms',
  },
  {
    up: migration_20261221_202320_contact_cta.up,
    down: migration_20261221_202320_contact_cta.down,
    name: '20261221_202320_contact_cta',
  },
  {
    up: migration_20261221_205759_ui_sizes.up,
    down: migration_20261221_205759_ui_sizes.down,
    name: '20261221_205759_ui_sizes'
  },
];
