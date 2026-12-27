import { down, upAll } from 'docker-compose';

export async function setup(): Promise<void> {
  await upAll({ log: false, commandOptions: ['--wait'] });
}

export async function teardown(): Promise<void> {
  await down({ log: false });
}
