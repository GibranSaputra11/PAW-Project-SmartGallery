import { describe, it, expect } from 'vitest';
import sendResponse from '../../../utils/response.js';

describe('Unit Test: sendResponse utility', () => {
  it('should return correct json response structure with default values', () => {
    const res = {
      status: (code) => ({
        json: (data) => ({ code, ...data })
      })
    };
    const result = sendResponse(res, { message: 'Success' });
    expect(result.code).toBe(200);
    expect(result.success).toBe(true);
    expect(result.message).toBe('Success');
    expect(result.data).toBeNull();
  });

  it('should return custom status code and data', () => {
    const res = {
      status: (code) => ({
        json: (data) => ({ code, ...data })
      })
    };
    const result = sendResponse(res, { code: 400, success: false, message: 'Bad request', data: { id: 1 } });
    expect(result.code).toBe(400);
    expect(result.success).toBe(false);
    expect(result.message).toBe('Bad request');
    expect(result.data).toEqual({ id: 1 });
  });
});
