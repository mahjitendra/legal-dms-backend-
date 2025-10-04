import { Request, Response, NextFunction } from 'express';
import AuthService from '../../../services/auth/auth.service';
import TokenService from '../../../services/auth/token.service';
import { CreateUserInput, LoginUserInput } from '../../../database/schemas/user.schema';

class AuthController {
  async register(req: Request<object, object, CreateUserInput>, res: Response, next: NextFunction) {
    try {
      const user = await AuthService.register(req.body);
      const token = TokenService.generateToken(user);
      res.status(201).json({ user, token });
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request<object, object, LoginUserInput>, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const user = await AuthService.login(email, password);
      const token = TokenService.generateToken(user);
      res.status(200).json({ user, token });
    } catch (error) {
      next(error);
    }
  }

  async getMe(req: Request, res: Response, next: NextFunction) {
    try {
      // The user object is attached to the request by the authMiddleware
      const user = req.user;
      res.status(200).json({ user });
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();