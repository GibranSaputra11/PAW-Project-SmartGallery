import { describe, it, expect } from 'vitest';
import { askAI } from '../../../services/ai.service.js';

describe('Unit Test: AI Service', () => {
  it('should export askAI function', () => {
    expect(typeof askAI).toBe('function');
  });
});