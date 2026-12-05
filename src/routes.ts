import { Router } from 'express';
import { authRoutes } from '@/routes/auth.routes';
import { categoryRoutes } from '@/routes/category.routes';
import { inquiryRoutes } from '@/routes/inquiry.routes';

export const mainRoutes = (): Router => {
  const routes: Router = Router();

  routes.use('/auth', authRoutes());
  routes.use('/categories', categoryRoutes());
  routes.use('/inquiries', inquiryRoutes());

  return routes;
};
