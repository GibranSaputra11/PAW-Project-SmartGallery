// Global test setup - runs before all tests
import { beforeAll, afterAll } from 'vitest';

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.SESSION_SECRET = 'test_secret';
process.env.PORT = '3001';

// Setup test database (if needed)
// import { sequelize } from '../config/database.js';
// beforeAll(async () => {
//   await sequelize.authenticate();
//   await sequelize.sync({ force: true });
// });

// afterAll(async () => {
//   await sequelize.close();
// });

console.log('Test environment initialized');