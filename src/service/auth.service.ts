import { config } from '@/config/env.config';
import { UserModel } from '@/model/user.model';
import { AuthResult, LoginInput, RegisterInput } from '@/types/user.types';
import bcrypt from 'bcryptjs';
import { ConflictError, InternalServerError, UnauthorizedError } from 'hal-response';
import jwt from 'jsonwebtoken';

const getJwtSecret = (): string => {
  if (!config.JWT_SECRET) {
    throw new InternalServerError('Authentication is not configured');
  }

  return config.JWT_SECRET;
};

const createAuthResult = (user: { id: string; name: string; email: string }): AuthResult => ({
  token: jwt.sign({ sub: user.id }, getJwtSecret(), { expiresIn: '1d' }),
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
  },
});

export const registerUser = async (data: RegisterInput): Promise<AuthResult> => {
  const email = data.email.toLowerCase();
  const existingUser = await UserModel.exists({ email });

  if (existingUser) {
    throw new ConflictError('An account with this email already exists');
  }

  const password = await bcrypt.hash(data.password, 12);

  try {
    const user = await UserModel.create({ ...data, email, password });
    return createAuthResult(user);
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 11000) {
      throw new ConflictError('An account with this email already exists');
    }

    throw error;
  }
};

export const loginUser = async (data: LoginInput): Promise<AuthResult> => {
  const user = await UserModel.findOne({ email: data.email.toLowerCase() }).select('+password');

  if (!user || !(await bcrypt.compare(data.password, user.password))) {
    throw new UnauthorizedError('Invalid email or password');
  }

  return createAuthResult(user);
};
