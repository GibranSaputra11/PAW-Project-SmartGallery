import { describe, it, expect } from 'vitest';
import adminController from '../../../controllers/adminController.js';

describe('Unit Test: adminController', () => {
  it('should export admin controller methods', () => {
    expect(typeof adminController.getLogin).toBe('function');
    expect(typeof adminController.postLogin).toBe('function');
    expect(typeof adminController.logout).toBe('function');
    expect(typeof adminController.getDashboard).toBe('function');
  });
});
