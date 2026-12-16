import { HealthCheck } from '@godaddy/terminus';
import jsLogger from '@map-colonies/js-logger';
import { trace } from '@opentelemetry/api';
import { Connection } from 'typeorm';
import { SERVICES } from '../../../src/common/constants';
import { tracing } from '../../../src/common/tracing';
import { registerExternalValues } from '../../../src/containerConfig';
import { ConnectionManager } from '../../../src/DAL/connectionManager';
import { getTerminusOptions } from '../../../src/terminusOptions';

describe('terminus options', function () {
  const getOptions = async (): Promise<ReturnType<typeof getTerminusOptions>> => {
    const container = await registerExternalValues({
      override: [
        { token: SERVICES.LOGGER, provider: { useValue: jsLogger({ enabled: false }) } },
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

    expect(Object.keys(options.healthChecks ?? {})).toEqual(['/liveness', '/readiness']);
  });

  it('should fail readiness when the database is not connected', async function () {
    const options = await getOptions();
    const readinessCheck = options.healthChecks?.['/readiness'] as HealthCheck;

    await expect(readinessCheck({ state: { isShuttingDown: false } })).rejects.toThrow('Problem with connection to DB');
  });

  it('should stop tracing and close the database connection when terminus calls onSignal', async function () {
    const stopTracing = jest.spyOn(tracing, 'stop').mockResolvedValue(undefined);
    const shutdown = jest.spyOn(ConnectionManager.prototype, 'shutdown').mockResolvedValue(undefined);
    const options = await getOptions();

    await options.onSignal?.();

    expect(stopTracing).toHaveBeenCalledTimes(1);
    expect(shutdown).toHaveBeenCalledTimes(1);
  });
});
