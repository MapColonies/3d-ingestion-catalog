import { readPackageJsonSync } from '@map-colonies/read-pkg';

const packageJsonData = readPackageJsonSync();
export const SERVICE_NAME = packageJsonData.name ?? 'unknown_service';
export const SERVICE_VERSION = packageJsonData.version ?? 'unknown_version';
export const DEFAULT_SERVER_PORT = 80;
export const LIVENESS_PATH = '/liveness';
export const READINESS_PATH = '/readiness';

export const NODE_VERSION = process.versions.node;

export const DB_TIMEOUT = 5000;

/* eslint-disable @typescript-eslint/naming-convention */
export const SERVICES = {
  LOGGER: Symbol('Logger'),
  CONFIG: Symbol('Config'),
  TRACER: Symbol('Tracer'),
  METADATA_REPOSITORY: Symbol('MetadataRepository'),
  HEALTH_CHECK: Symbol('HealthCheck'),
  METRICS_REGISTRY: Symbol('MetricsRegistry'),
} satisfies Record<string, symbol>;
/* eslint-enable @typescript-eslint/naming-convention */
