import dotenv from 'dotenv';

dotenv.config();

export const jwtConfig = {
  secret: process.env.JWT_SECRET || 'your-default-secret-key',
  expiresIn: process.env.JWT_EXPIRES_IN || '1d',
};

if (process.env.NODE_ENV !== 'test' && jwtConfig.secret === 'your-default-secret-key') {
  console.warn('WARNING: JWT_SECRET is not set in the environment. Using a default, insecure secret.');
}