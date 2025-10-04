import TokenService, { TokenPayload } from '../../../src/services/auth/token.service';
import { UserRole, IUser } from '../../../src/models/user.model';
import { UnauthorizedException } from '../../../src/exceptions/auth.exception';
import jwt from 'jsonwebtoken';

describe('TokenService', () => {
  const mockUser: IUser = {
    _id: 'mockUserId',
    email: 'test@example.com',
    role: UserRole.CLIENT,
  } as IUser;

  describe('generateToken', () => {
    it('should generate a valid JWT token', () => {
      const token = TokenService.generateToken(mockUser);
      expect(typeof token).toBe('string');

      const decoded = jwt.decode(token) as TokenPayload;
      expect(decoded.id).toBe(mockUser._id);
      expect(decoded.email).toBe(mockUser.email);
      expect(decoded.role).toBe(mockUser.role);
    });
  });

  describe('verifyToken', () => {
    it('should return the token payload for a valid token', () => {
      const token = TokenService.generateToken(mockUser);
      const payload = TokenService.verifyToken(token);

      expect(payload.id).toBe(mockUser._id);
      expect(payload.email).toBe(mockUser.email);
      expect(payload.role).toBe(mockUser.role);
    });

    it('should throw an UnauthorizedException for an invalid token', () => {
      const invalidToken = 'invalid.token.string';
      expect(() => TokenService.verifyToken(invalidToken)).toThrow(UnauthorizedException);
      expect(() => TokenService.verifyToken(invalidToken)).toThrow('Invalid or expired token.');
    });

    it('should throw an UnauthorizedException for an expired token', () => {
      const expiredToken = jwt.sign({ id: '123' }, 'test-secret', { expiresIn: '-1s' });
      // We need to temporarily override the config for this test
      const originalSecret = process.env.JWT_SECRET;
      process.env.JWT_SECRET = 'test-secret';

      expect(() => TokenService.verifyToken(expiredToken)).toThrow(UnauthorizedException);

      // Restore original secret
      process.env.JWT_SECRET = originalSecret;
    });
  });
});