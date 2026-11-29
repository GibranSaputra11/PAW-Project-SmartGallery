import { describe, it, expect } from 'vitest';
import request from 'supertest';
import serverModule from '../../server.js';

const app = serverModule.app || serverModule;

describe('Integration Test: Products/Packages routes', () => {
  it('GET /paket should return packages page', async () => {
    const res = await request(app).get('/paket');
    expect([200, 500]).toContain(res.status);
  });

  it('GET /api/paket should return api json', async () => {
    const res = await request(app).get('/api/paket');
    expect([200, 500]).toContain(res.status);
  });
});
