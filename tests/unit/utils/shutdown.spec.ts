import { describe, it, expect, vi } from 'vitest';
import { jsLogger } from '@map-colonies/js-logger';
import { waitForShutdown } from '../../../src/common/shutdown';

describe('waitForShutdown', () => {
  it('should not log an error when every resource closes', async () => {
    const logger = await jsLogger({ enabled: false });
    const errorSpy = vi.spyOn(logger, 'error');

    await waitForShutdown(logger, [Promise.resolve(), Promise.resolve()]);

    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('should wait for the other resources and log the failure when one fails to close', async () => {
    const logger = await jsLogger({ enabled: false });
    const errorSpy = vi.spyOn(logger, 'error');
    const collectorError = new Error('collector is down');
    const closeDatabase = vi.fn<() => void>();
    const databaseShutdown = new Promise<void>((resolve) => setTimeout(resolve, 20)).then(closeDatabase);

    await waitForShutdown(logger, [Promise.reject(collectorError), databaseShutdown]);

    expect(closeDatabase).toHaveBeenCalledTimes(1);
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(errorSpy).toHaveBeenCalledWith({ msg: 'failed to close a resource during shutdown', err: collectorError });
  });
});
