import { Connection, createConnection } from 'typeorm';
import { ConnectionManager } from '../../../src/DAL/connectionManager';

jest.mock('typeorm', () => ({
  ...jest.requireActual<object>('typeorm'),
  createConnection: jest.fn(),
}));

describe('ConnectionManager', () => {
  describe('healthCheck', () => {
    it('should resolve when the database answers', async () => {
      const query = jest.fn().mockResolvedValue([]);
      jest.mocked(createConnection).mockResolvedValue({ synchronize: jest.fn(), query } as unknown as Connection);
      const manager = new ConnectionManager();
      await manager.initializeConnection();

      await expect(manager.healthCheck()()).resolves.toBeUndefined();
      expect(query).toHaveBeenCalledWith('SELECT 1');
    });

    it('should reject when the database query fails', async () => {
      const query = jest.fn().mockRejectedValue(new Error('connection lost'));
      jest.mocked(createConnection).mockResolvedValue({ synchronize: jest.fn(), query } as unknown as Connection);
      const manager = new ConnectionManager();
      await manager.initializeConnection();

      await expect(manager.healthCheck()()).rejects.toThrow('connection lost');
    });
  });

  describe('shutdown', () => {
    it('should close the database connection', async () => {
      const close = jest.fn().mockResolvedValue(undefined);
      jest.mocked(createConnection).mockResolvedValue({ synchronize: jest.fn(), close } as unknown as Connection);
      const manager = new ConnectionManager();
      await manager.initializeConnection();

      await manager.shutdown();

      expect(close).toHaveBeenCalledTimes(1);
    });

    it('should reject when there is no connection', async () => {
      const manager = new ConnectionManager();

      await expect(manager.shutdown()).rejects.toThrow('Problem with connection to DB');
    });
  });
});
