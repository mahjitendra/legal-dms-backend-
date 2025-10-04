module.exports = {
  transform: {
    '^.+\\.ts$': 'ts-jest',
  },
  testEnvironment: 'node',
  setupFilesAfterEnv: ['./tests/setup.ts'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
};