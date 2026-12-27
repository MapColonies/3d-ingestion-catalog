import { describe, it, expect, vi } from 'vitest';
import type { Request, Response } from 'express';
import httpStatusCodes from 'http-status-codes';
import { AppError } from '../../../src/common/appError';
import { handleError } from '../../../src/common/handleError';

describe('handleError', () => {
  it('should set the error status and continue when the error is operational', () => {
    const error = new AppError('NOT_FOUND', httpStatusCodes.NOT_FOUND, 'record not found', true);
    const status = vi.fn();
    const next = vi.fn();

    handleError(error, {} as Request, { status } as unknown as Response, next);

    expect(status).toHaveBeenCalledWith(httpStatusCodes.NOT_FOUND);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it('should set the error status and throw when the error is not operational', () => {
    const error = new AppError('DB', httpStatusCodes.INTERNAL_SERVER_ERROR, 'no connection', false);
    const status = vi.fn();
    const next = vi.fn();

    expect(() => handleError(error, {} as Request, { status } as unknown as Response, next)).toThrow(error);

    expect(status).toHaveBeenCalledWith(httpStatusCodes.INTERNAL_SERVER_ERROR);
    expect(next).not.toHaveBeenCalled();
  });
});
