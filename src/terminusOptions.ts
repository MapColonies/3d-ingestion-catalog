import { HealthCheck, TerminusOptions } from '@godaddy/terminus';
import { DependencyContainer } from 'tsyringe';
import { LIVENESS_PATH, READINESS_PATH, SERVICES } from './common/constants';

export const getTerminusOptions = (container: DependencyContainer): TerminusOptions => {
  const stubHealthCheck = async (): Promise<void> => Promise.resolve();

  return {
    healthChecks: { [LIVENESS_PATH]: stubHealthCheck, [READINESS_PATH]: container.resolve<HealthCheck>(SERVICES.HEALTH_CHECK) },
    onSignal: container.resolve('onSignal'),
  };
};
