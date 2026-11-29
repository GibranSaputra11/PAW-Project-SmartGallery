import { describe, it, expect } from 'vitest';
import * as chatController from '../../../controllers/chatController.js';

describe('Unit Test: chatController', () => {
  it('should export chat function', () => {
    expect(typeof chatController.chat).toBe('function');
  });
});
