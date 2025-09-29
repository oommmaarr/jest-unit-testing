const nextJest = require('next/jest');

const createJestConfig = nextJest({
  dir: './', // مكان مشروع Next.js
});

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jsdom',
};

module.exports = createJestConfig(customJestConfig);
