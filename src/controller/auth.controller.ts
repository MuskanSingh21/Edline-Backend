import { config } from '@/config/env.config';
import { loginUser, registerUser } from '@/service/auth.service';
import { LoginInput, RegisterInput } from '@/types/user.types';
import { Request, Response } from 'express';
import { AsyncHandler, HalSuccess } from 'hal-response';
import { StatusCodes } from 'http-status-codes';

const response = new HalSuccess(
  config.NODE_ENV === 'development' ? { service: 'auth.controller.ts' } : {},
);

export const registerUserInstance = AsyncHandler(async (req: Request, res: Response) => {
  const result = await registerUser(req.body as RegisterInput);
  res.status(StatusCodes.CREATED).json(response.created(result, { message: 'Account created.' }));
});

export const loginUserInstance = AsyncHandler(async (req: Request, res: Response) => {
  const result = await loginUser(req.body as LoginInput);
  res.status(StatusCodes.OK).json(response.ok(result, { message: 'Login successful.' }));
});
