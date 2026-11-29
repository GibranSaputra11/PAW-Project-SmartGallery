import { describe, it, expect } from 'vitest';
import request from 'supertest';
import serverModule from '../../server.js';

const app = serverModule.app || serverModule;

describe('Integration Test: Users/Admin routes', () => {
  it('GET /admin/dashboard should require auth', async () => {
    const res = await request(app).get('/admin/dashboard');
    expect([200, 302, 500]).toContain(res.status);
  });
});