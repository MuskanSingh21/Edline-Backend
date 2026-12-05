import { loginUserInstance, registerUserInstance } from '@/controller/auth.controller';
import { loginBodySchema, registerBodySchema } from '@/validation/auth.validation';
import { rateLimit } from 'express-rate-limit';
import { Router } from 'express';
import { TooManyRequestsError, yupValidator } from 'hal-response';

const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(new TooManyRequestsError('Too many login attempts. Please try again in 15 minutes.'));
  },
});

export const authRoutes = (): Router => {
  const routes: Router = Router();

  routes.post('/register', yupValidator({ body: registerBodySchema }), registerUserInstance);
  routes.post('/login', loginRateLimit, yupValidator({ body: loginBodySchema }), loginUserInstance);

  return routes;
};
