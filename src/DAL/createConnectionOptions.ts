import { readFileSync } from 'node:fs';
import type { ConnectionOptions } from 'typeorm';
import type { DbConfig } from '../common/config';
import { Metadata } from './entities/metadata';

export const createConnectionOptions = (dbConfig: DbConfig): ConnectionOptions => {
  const { ssl, ...connectionOptions } = dbConfig;
  const options: ConnectionOptions = {
    type: 'postgres',
    entities: [Metadata],
    ...connectionOptions,
  };
  if (ssl.enabled) {
    return {
      ...options,
      password: undefined,
      ssl: {
        key: readFileSync(ssl.key),
        cert: readFileSync(ssl.cert),
        ...(ssl.ca !== undefined && ssl.ca !== '' ? { ca: readFileSync(ssl.ca) } : { rejectUnauthorized: false }),
      },
    };
  }
  return options;
};
