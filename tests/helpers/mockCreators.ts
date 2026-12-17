import { vi } from 'vitest';

export const configMock = {
  get: vi.fn(),
  has: vi.fn(),
};

export const repositoryMock = {
  findOne: vi.fn(),
  find: vi.fn(),
  save: vi.fn(),
  delete: vi.fn(),
  createQueryBuilder: vi.fn(),
};

export const queryMock = {
  where: vi.fn(),
  andWhere: vi.fn(),
  getMany: vi.fn(),
};
