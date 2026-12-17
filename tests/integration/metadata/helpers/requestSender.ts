import type { Application } from 'express';
import { agent, type Response } from 'supertest';
import type { IFindRecordsPayload, IUpdatePayload, IUpdateStatus } from '../../../../src/common/interfaces';
import type { IPayload } from '../../../../src/common/types';

export class MetadataRequestSender {
  public constructor(private readonly app: Application) {}

  public async getAll(): Promise<Response> {
    return agent(this.app).get('/metadata').set('Content-Type', 'application/json');
  }

  public async find(payload: IFindRecordsPayload): Promise<Response> {
    return agent(this.app).post('/metadata/find').set('Content-Type', 'application/json').send(payload);
  }

  public async getRecord(identifier: string): Promise<Response> {
    return agent(this.app).get(`/metadata/${identifier}`).set('Content-Type', 'application/json');
  }

  public async createRecord(payload: IPayload): Promise<Response> {
    return agent(this.app).post('/metadata').set('Content-Type', 'application/json').send(payload);
  }

  public async updateRecord(identifier: string, payload: IUpdatePayload): Promise<Response> {
    return agent(this.app).patch(`/metadata/${identifier}`).set('Content-Type', 'application/json').send(payload);
  }

  public async deleteRecord(identifier: string): Promise<Response> {
    return agent(this.app).delete(`/metadata/${identifier}`).set('Content-Type', 'application/json');
  }

  public async updateStatusRecord(identifier: string, payload: IUpdateStatus): Promise<Response> {
    return agent(this.app).patch(`/metadata/status/${identifier}`).set('Content-Type', 'application/json').send(payload);
  }

  public async findLastVersion(productId: string): Promise<Response> {
    return agent(this.app).get(`/metadata/lastVersion/${productId}`).set('Content-Type', 'application/json');
  }
}
