import { type ConfigInstance, config } from '@map-colonies/config';
import { commonBoilerplateV3, commonDbPartialV2, type commonBoilerplateV3Type, type commonDbPartialV2Type } from '@map-colonies/schemas';

type DbConfig = commonDbPartialV2Type & {
  database: string;
};

type CatalogConfigType = commonBoilerplateV3Type & {
  db: DbConfig;
};

type ConfigType = ConfigInstance<CatalogConfigType>;

const catalogConfigSchema = {
  $id: 'https://mapcolonies.com/3d/catalog/v1',
  type: 'object',
  allOf: [
    { $ref: commonBoilerplateV3.$id },
    {
      type: 'object',
      required: ['db'],
      properties: {
        db: {
          allOf: [
            { $ref: commonDbPartialV2.$id },
            {
              type: 'object',
              required: ['database'],
              properties: {
                database: { type: 'string', 'x-env-value': 'DB_NAME' },
              },
            },
          ],
        },
      },
    },
  ],
};

let configInstance: ConfigType | undefined;

async function initConfig(offlineMode?: boolean): Promise<void> {
  configInstance = (await config({
    schema: catalogConfigSchema as unknown as typeof commonBoilerplateV3,
    offlineMode,
  })) as unknown as ConfigType;
}

function getConfig(): ConfigType {
  if (!configInstance) {
    throw new Error('config not initialized');
  }
  return configInstance;
}

export { getConfig, initConfig };
export type { ConfigType, DbConfig };
