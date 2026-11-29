import { describe, it, expect } from 'vitest';
import request from 'supertest';
import serverModule from '../../server.js';

const app = serverModule.app || serverModule;

describe('Integration Test: API endpoints', () => {
  it('GET /api/status should return server status', async () => {
    const res = await request(app).get('/api/status');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Server running');
    expect(res.body).toHaveProperty('timestamp');
    expect(res.body).toHaveProperty('uptime');
  });

  it('GET /api/paket should return packages list or handle DB', async () => {
    const res = await request(app).get('/api/paket');
    expect([200, 500]).toContain(res.status);
  });
});
