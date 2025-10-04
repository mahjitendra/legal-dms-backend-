import User from '../../models/user.model';
import { CreateUserInput } from '../../database/schemas/user.schema';
import { UnauthorizedException } from '../../exceptions/auth.exception';
import { ValidationException } from '../../exceptions/validation.exception';

class AuthService {
  public async register(userData: CreateUserInput) {
    const { email, password, firstName, lastName, role, organization } = userData;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new ValidationException('A user with this email already exists.');
    }

    const user = new User({
      email,
      password,
      firstName,
      lastName,
      role,
      organization,
    });

    await user.save();

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userWithoutPassword } = user.toObject();
    return userWithoutPassword;
  }

  public async login(email: string, pass: string) {
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const isMatch = await user.comparePassword(pass);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user.toObject();
    return userWithoutPassword;
  }
}

export default new AuthService();