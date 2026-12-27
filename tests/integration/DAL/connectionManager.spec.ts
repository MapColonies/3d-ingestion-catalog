import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { getConfig, initConfig } from '../../../src/common/config';
import { ConnectionManager } from '../../../src/DAL/connectionManager';

describe('ConnectionManager', () => {
  const connectionManager = ConnectionManager.getInstance();

  beforeAll(async () => {
    await initConfig(true);
    await connectionManager.initializeConnection(getConfig().get('db'));
  });

  afterAll(async () => {
    await connectionManager.shutdown();
  });

  it.each([
    ['records_fts_gin_idx', 'USING gin (anytext_tsvector)'],
    ['records_wkb_geometry_idx', 'USING gist (wkb_geometry)'],
  ])('should keep the %s index after connecting to the DB', async (indexName, indexMethod) => {
    const indexes = (await connectionManager
      .getConnection()
      .query('SELECT indexdef FROM pg_indexes WHERE tablename = $1 AND indexname = $2', ['records', indexName])) as { indexdef: string }[];

    expect(indexes).toHaveLength(1);
    expect(indexes[0]?.indexdef).toContain(indexMethod);
  });
});
