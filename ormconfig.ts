import { getConfig, initConfig } from './src/common/config';
import { createConnectionOptions } from './src/DAL/createConnectionOptions';

module.exports = initConfig().then(() => ({
  ...createConnectionOptions(getConfig().get('db')),
  entities: ['src/DAL/entities/*.ts'],
  migrationsTableName: 'metadata_migration_table',
  migrations: ['src/DAL/migration/*.ts'],
  cli: {
    migrationsDir: 'src/DAL/migration',
  },
}));
