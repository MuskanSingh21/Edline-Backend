import {
  createCategoryInstance,
  deleteCategoryInstance,
  getAllCategoryInstances,
  getCategoryInstanceById,
  updateCategoryInstance,
} from '@/controller/category.controller';
import { authorizeUser } from '@/middleware/auth.middleware';
import {
  categoryIdParamsSchema,
  createCategoryBodySchema,
  updateCategoryBodySchema,
} from '@/validation/category.validation';
import { Router } from 'express';
import { yupValidator } from 'hal-response';

export const categoryRoutes = (): Router => {
  const routes: Router = Router();

  routes.use(authorizeUser);
  routes.post('/create', yupValidator({ body: createCategoryBodySchema }), createCategoryInstance);
  routes.get('/list', getAllCategoryInstances);
  routes.get(
    '/details/:id',
    yupValidator({ params: categoryIdParamsSchema }),
    getCategoryInstanceById,
  );
  routes.patch(
    '/update/:id',
    yupValidator({ params: categoryIdParamsSchema, body: updateCategoryBodySchema }),
    updateCategoryInstance,
  );
  routes.delete(
    '/delete/:id',
    yupValidator({ params: categoryIdParamsSchema }),
    deleteCategoryInstance,
  );

  return routes;
};
