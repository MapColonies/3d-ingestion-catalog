import { describe, it, expect } from 'vitest';
import { promiseTimeout, TimeoutError } from '../../../src/common/utils/promiseTimeout';

describe('promiseTimeout', () => {
  it('should resolve with the value when the promise finishes in time', async () => {
    await expect(promiseTimeout(1000, Promise.resolve('finished'))).resolves.toBe('finished');
  });

  it('should reject with the original error when the promise fails in time', async () => {
    const queryError = new Error('query failed');

    await expect(promiseTimeout(1000, Promise.reject(queryError))).rejects.toBe(queryError);
  });

  it('should reject with a TimeoutError when the promise takes too long', async () => {
    const neverFinishes = new Promise<void>(() => undefined);

    await expect(promiseTimeout(10, neverFinishes)).rejects.toBeInstanceOf(TimeoutError);
  });
});
