import jwt from 'jsonwebtoken';
import { IUser } from '../../models/user.model';
import { jwtConfig } from '../../config/jwt.config';
import { UnauthorizedException } from '../../exceptions/auth.exception';

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

class TokenService {
  public generateToken(user: IUser): string {
    const payload: TokenPayload = {
      id: user._id,
      email: user.email,
      role: user.role,
    };

    return jwt.sign(payload, jwtConfig.secret, {
      expiresIn: jwtConfig.expiresIn,
    });
  }

  public verifyToken(token: string): TokenPayload {
    try {
      const decoded = jwt.verify(token, jwtConfig.secret);
      return decoded as TokenPayload;
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token.');
    }
  }
}

export default new TokenService();