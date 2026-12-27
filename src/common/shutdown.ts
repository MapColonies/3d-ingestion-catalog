import type { Logger } from '@map-colonies/js-logger';

export async function waitForShutdown(logger: Logger, shutdowns: Promise<void>[]): Promise<void> {
  const results = await Promise.allSettled(shutdowns);

  for (const result of results) {
    if (result.status === 'rejected') {
      logger.error({ msg: 'failed to close a resource during shutdown', err: result.reason as Error });
    }
  }
}
