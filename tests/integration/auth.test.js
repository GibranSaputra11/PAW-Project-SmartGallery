import { describe, it, expect } from 'vitest';
import request from 'supertest';
import serverModule from '../../server.js';

const app = serverModule.app || serverModule;

describe('Integration Test: Auth routes', () => {
  it('GET /admin/login should respond', async () => {
    const res = await request(app).get('/admin/login');
    expect([200, 302, 404]).toContain(res.status);
  });
});
