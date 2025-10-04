import { Request, Response, NextFunction } from 'express';
import TokenService, { TokenPayload } from '../../../services/auth/token.service';
import { UnauthorizedException } from '../../../exceptions/auth.exception';
import User, { IUser } from '../../../models/user.model';

// Extend the Express Request interface to include the user property
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('No token provided.');
    }

    const token = authHeader.split(' ')[1];
    const payload: TokenPayload = TokenService.verifyToken(token);

    const user = await User.findById(payload.id);
    if (!user) {
      throw new UnauthorizedException('User not found.');
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};