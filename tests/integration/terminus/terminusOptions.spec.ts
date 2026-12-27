import { setImmediate } from 'timers/promises';
import jsLogger from '@map-colonies/js-logger';
import { trace } from '@opentelemetry/api';
import { Connection } from 'typeorm';
import { SERVICES } from '../../../src/common/constants';
import { tracing } from '../../../src/common/tracing';
import { registerExternalValues } from '../../../src/containerConfig';
import { ConnectionManager } from '../../../src/DAL/connectionManager';
import { getTerminusOptions } from '../../../src/terminusOptions';

describe('terminus options', function () {
  const logger = jsLogger({ enabled: false });

  const getOptions = async (): Promise<ReturnType<typeof getTerminusOptions>> => {
    const container = await registerExternalValues({
      override: [
        { token: SERVICES.LOGGER, provider: { useValue: logger } },
        { token: SERVICES.TRACER, provider: { useValue: trace.getTracer('testTracer') } },
      ],
      useChild: true,
    });
    return getTerminusOptions(container);
  };

  beforeEach(function () {
    jest.spyOn(ConnectionManager.prototype, 'initializeConnection').mockResolvedValue(undefined);
    jest.spyOn(ConnectionManager.prototype, 'getConnection').mockReturnValue({ getRepository: jest.fn() } as unknown as Connection);
  });

  afterEach(function () {
    jest.restoreAllMocks();
  });

  it('should register only the health check paths', async function () {
    const options = await getOptions();

    expect(Object.keys(options.healthChecks ?? {})).toEqual(['/liveness']);
  });

  it('should stop tracing and close the database connection when terminus calls onSignal', async function () {
    const stopTracing = jest.spyOn(tracing, 'stop').mockResolvedValue(undefined);
    const shutdown = jest.spyOn(ConnectionManager.prototype, 'shutdown').mockResolvedValue(undefined);
    const options = await getOptions();

    await options.onSignal?.();

    expect(stopTracing).toHaveBeenCalledTimes(1);
    expect(shutdown).toHaveBeenCalledTimes(1);
  });

  it('should wait for the database connection to close before rejecting when tracing fails to stop', async function () {
    let isDatabaseClosed = false;
    jest.spyOn(tracing, 'stop').mockRejectedValue(new Error('collector is unreachable'));
    jest.spyOn(ConnectionManager.prototype, 'shutdown').mockImplementation(async () => {
      await setImmediate();
      isDatabaseClosed = true;
    });
    const options = await getOptions();

    await expect(options.onSignal?.()).rejects.toThrow();

    expect(isDatabaseClosed).toBe(true);
  });

  it('should reject with every failure when both shutdown steps fail', async function () {
    const tracingError = new Error('collector is unreachable');
    const databaseError = new Error('connection is already closed');
    jest.spyOn(tracing, 'stop').mockRejectedValue(tracingError);
    jest.spyOn(ConnectionManager.prototype, 'shutdown').mockRejectedValue(databaseError);
    const options = await getOptions();

    await expect(options.onSignal?.()).rejects.toMatchObject({ errors: [tracingError, databaseError] });
  });

  it('should log errors reported by terminus with the service logger', async function () {
    const logError = jest.spyOn(logger, 'error');
    const err = new Error('shutdown failed');
    const options = await getOptions();

    options.logger?.('error happened during shutdown', err);

    expect(logError).toHaveBeenCalledWith({ msg: 'error happened during shutdown', err });
  });
});
