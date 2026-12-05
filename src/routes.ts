import { Router } from 'express';
import { inquiryRoutes } from '@/routes/inquiry.routes';

export const mainRoutes = (): Router => {
  const routes: Router = Router();

    routes.use('/inquiries', inquiryRoutes())
  
  return routes;
};
