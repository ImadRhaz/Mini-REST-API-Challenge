// test/api.test.ts
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/index'; // Importer notre app

describe('API Tests', () => {
  it('should not allow access without API key', async () => {
    const response = await request(app).get('/api/patients');
    expect(response.status).toBe(401);
  });

  it('should get a list of patients with a valid API key', async () => {
    const response = await request(app)
      .get('/api/patients')
      .set('x-api-key', 'super-secret-key');
      
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});