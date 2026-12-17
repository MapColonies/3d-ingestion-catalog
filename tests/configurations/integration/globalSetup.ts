import { upAll } from 'docker-compose';

export default async function setup(): Promise<void> {
  await upAll({ log: false });
}
