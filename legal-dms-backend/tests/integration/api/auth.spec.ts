import request from 'supertest';
import app from '../../../src/app';
import { UserRole } from '../../../src/models/user.model';

describe('Auth API', () => {
  const mockUserData = {
    email: 'test@example.com',
    password: 'password123',
    firstName: 'Test',
    lastName: 'User',
    role: UserRole.CLIENT,
  };

  let token: string;

  describe('POST /api/v1/auth/register', () => {
    it('should register a new user and return a token', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send(mockUserData)
        .expect(201);

      expect(res.body).toHaveProperty('user');
      expect(res.body).toHaveProperty('token');
      expect(res.body.user.email).toBe(mockUserData.email);
      token = res.body.token; // Save token for later tests
    });

    it('should return a 400 error if the user already exists', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send(mockUserData)
        .expect(400);

      expect(res.body.message).toBe('A user with this email already exists.');
    });

    it('should return a 400 error for invalid registration data', async () => {
      const res = await request(app)
        .post('/api/v1/auth/register')
        .send({ ...mockUserData, email: 'not-an-email' })
        .expect(400);

      expect(res.body.message).toBe('Validation failed');
      expect(res.body.errors).toHaveProperty('email');
    });
  });

  describe('POST /api/v1/auth/login', () => {
    it('should log in a registered user and return a token', async () => {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: mockUserData.email, password: mockUserData.password })
        .expect(200);

      expect(res.body).toHaveProperty('user');
      expect(res.body).toHaveProperty('token');
      expect(res.body.user.email).toBe(mockUserData.email);
    });

    it('should return a 401 error for invalid credentials', async () => {
      await request(app)
        .post('/api/v1/auth/login')
        .send({ email: mockUserData.email, password: 'wrongpassword' })
        .expect(401);
    });
  });

  describe('GET /api/v1/auth/me', () => {
    it('should return the authenticated user for a valid token', async () => {
      const res = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(res.body).toHaveProperty('user');
      expect(res.body.user.email).toBe(mockUserData.email);
    });

    it('should return a 401 error for a missing token', async () => {
      await request(app).get('/api/v1/auth/me').expect(401);
    });

    it('should return a 401 error for an invalid token', async () => {
      await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', 'Bearer invalidtoken')
        .expect(401);
    });
  });
});