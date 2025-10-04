import { Schema, model, Document } from 'mongoose';
import bcrypt from 'bcrypt';

// Define an enum for roles for better type safety and consistency
export enum UserRole {
  ADMIN = 'admin',
  LAWYER = 'lawyer',
  PARALEGAL = 'paralegal',
  CLIENT = 'client',
}

export interface IUser extends Document {
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  organization?: string; // Optional field
  comparePassword(password: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  role: { type: String, enum: Object.values(UserRole), required: true, default: UserRole.CLIENT },
  organization: { type: String, trim: true },
}, { timestamps: true });

// Hash password before saving
userSchema.pre<IUser>('save', async function (next) {
  if (!this.isModified('password') || !this.password) {
    return next();
  }
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    if (error instanceof Error) {
        next(error);
    } else {
        next(new Error('An unknown error occurred during password hashing.'));
    }
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
  if (!this.password) {
      return Promise.resolve(false);
  }
  return await bcrypt.compare(password, this.password);
};

const User = model<IUser>('User', userSchema);

export default User;