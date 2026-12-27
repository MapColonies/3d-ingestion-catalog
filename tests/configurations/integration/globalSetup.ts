import { execSync } from 'node:child_process';
import { down, upAll } from 'docker-compose';

export async function setup(): Promise<void> {
  await upAll({ log: false, commandOptions: ['--wait'] });
  execSync('npm run migration:run', { stdio: 'pipe' });
}

export async function teardown(): Promise<void> {
  await down({ log: false });
}
