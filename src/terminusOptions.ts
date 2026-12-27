import { TerminusOptions } from '@godaddy/terminus';
import { Logger } from '@map-colonies/js-logger';
import { DependencyContainer } from 'tsyringe';
import { LIVENESS_PATH, SERVICES } from './common/constants';

export const getTerminusOptions = (container: DependencyContainer): TerminusOptions => {
  const logger = container.resolve<Logger>(SERVICES.LOGGER);
  const stubHealthCheck = async (): Promise<void> => Promise.resolve();

  return {
    healthChecks: { [LIVENESS_PATH]: stubHealthCheck },
    onSignal: container.resolve('onSignal'),
    logger: (msg, err) => logger.error({ msg, err }),
  };
};
