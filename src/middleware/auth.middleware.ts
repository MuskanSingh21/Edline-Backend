import { config } from '@/config/env.config';
import { UserModel } from '@/model/user.model';
import { AsyncHandler, InternalServerError, UnauthorizedError } from 'hal-response';
import jwt from 'jsonwebtoken';

export const authorizeUser = AsyncHandler(async (req, res, next) => {
  const token = req.get('authorization')?.match(/^Bearer\s+(.+)$/i)?.[1];

  if (!token) {
    throw new UnauthorizedError('A bearer token is required');
  }

  if (!config.JWT_SECRET) {
    throw new InternalServerError('Authentication is not configured');
  }

  let payload: string | jwt.JwtPayload;

  try {
    payload = jwt.verify(token, config.JWT_SECRET);
  } catch {
    throw new UnauthorizedError('The token is invalid or expired');
  }

  if (typeof payload === 'string' || typeof payload.sub !== 'string') {
    throw new UnauthorizedError('The token is invalid or expired');
  }

  const userExists = await UserModel.exists({ _id: payload.sub });

  if (!userExists) {
    throw new UnauthorizedError('The token is invalid or expired');
  }

  res.locals['userId'] = payload.sub;
  next();
});
