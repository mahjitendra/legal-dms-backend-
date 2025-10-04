import AuthService from '../../../src/services/auth/auth.service';
import User, { UserRole } from '../../../src/models/user.model';
import { CreateUserInput } from '../../../src/database/schemas/user.schema';
import { ValidationException } from '../../../src/exceptions/validation.exception';
import { UnauthorizedException } from '../../../src/exceptions/auth.exception';

describe('AuthService', () => {
  const mockUserData: CreateUserInput = {
    email: 'test@example.com',
    password: 'password123',
    firstName: 'Test',
    lastName: 'User',
    role: UserRole.CLIENT,
  };

  describe('register', () => {
    it('should create and return a new user', async () => {
      const user = await AuthService.register(mockUserData);
      expect(user).toBeDefined();
      expect(user.email).toBe(mockUserData.email);
      expect(user.firstName).toBe(mockUserData.firstName);
      expect(user.lastName).toBe(mockUserData.lastName);
      expect(user.role).toBe(mockUserData.role);
    });

    it('should not return the password field', async () => {
      const user = await AuthService.register(mockUserData);
      expect(user).not.toHaveProperty('password');
    });

    it('should throw a ValidationException if the user already exists', async () => {
      await AuthService.register(mockUserData); // First registration
      await expect(AuthService.register(mockUserData)).rejects.toThrow(ValidationException);
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      // Ensure a user is registered before each login test
      await AuthService.register(mockUserData);
    });

    it('should return the user object for valid credentials', async () => {
      const user = await AuthService.login(mockUserData.email, mockUserData.password);
      expect(user).toBeDefined();
      expect(user.email).toBe(mockUserData.email);
    });

    it('should throw an UnauthorizedException for an invalid email', async () => {
      await expect(AuthService.login('wrong@example.com', mockUserData.password)).rejects.toThrow(UnauthorizedException);
    });

    it('should throw an UnauthorizedException for an invalid password', async () => {
      await expect(AuthService.login(mockUserData.email, 'wrongpassword')).rejects.toThrow(UnauthorizedException);
    });

    it('should not return the password field on successful login', async () => {
      const user = await AuthService.login(mockUserData.email, mockUserData.password);
      expect(user).not.toHaveProperty('password');
    });
  });
});