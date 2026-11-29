import { describe, it, expect } from 'vitest';
import * as publicController from '../../../controllers/publicController.js';

describe('Unit Test: publicController', () => {
  it('should export all controller methods', () => {
    expect(typeof publicController.getHome).toBe('function');
    expect(typeof publicController.getPackages).toBe('function');
    expect(typeof publicController.getPackageDetail).toBe('function');
    expect(typeof publicController.getGallery).toBe('function');
    expect(typeof publicController.getApiPackages).toBe('function');
    expect(typeof publicController.getApiStatus).toBe('function');
    expect(typeof publicController.postChatbot).toBe('function');
  });
});